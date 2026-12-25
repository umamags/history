<?php
declare(strict_types=1);

require dirname(__DIR__) . '/src/DataStore.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(mixed $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode(['data' => $data], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 404): never
{
    http_response_code($status);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

$store = new DataStore();
$path = '/' . trim((string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH), '/');
// Deployed under a subfolder (/history/backend/public/api/...): route from the /api part on.
if (($apiAt = strpos($path, '/api')) !== false) {
    $path = substr($path, $apiAt);
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    fail('Method not allowed', 405);
}

switch (true) {
    case $path === '/' || $path === '/api' || $path === '/api/health':
        respond([
            'status' => 'ok',
            'service' => 'history-api',
            'endpoints' => [
                '/api/journey',
                '/api/eras',
                '/api/eras/{slug}',
                '/api/civilizations',
                '/api/civilizations?region=Asia',
                '/api/trails',
                '/api/search?q=wheel',
            ],
        ]);

    case $path === '/api/journey':
        respond([
            'eras' => $store->all('eras'),
            'civilizations' => $store->all('civilizations'),
            'trails' => $store->all('trails'),
        ]);

    case $path === '/api/eras':
        respond($store->all('eras'));

    case (bool) preg_match('#^/api/eras/([a-z0-9-]+)$#', $path, $m):
        $era = $store->findBySlug('eras', $m[1]);
        $era === null ? fail('Era not found') : respond($era);

    case $path === '/api/civilizations':
        $civs = $store->all('civilizations');
        $region = $_GET['region'] ?? null;
        if (is_string($region) && $region !== '') {
            $civs = array_values(array_filter(
                $civs,
                static fn (array $c): bool => strcasecmp((string) ($c['region'] ?? ''), $region) === 0
            ));
        }
        respond($civs);

    case $path === '/api/trails':
        respond($store->all('trails'));

    case $path === '/api/search':
        $q = strtolower(trim((string) ($_GET['q'] ?? '')));
        if ($q === '') {
            fail('Missing query parameter q', 400);
        }
        $matches = static fn (array $item): bool =>
            str_contains(strtolower((string) json_encode($item)), $q);
        respond([
            'eras' => array_values(array_filter($store->all('eras'), $matches)),
            'civilizations' => array_values(array_filter($store->all('civilizations'), $matches)),
            'trails' => array_values(array_filter($store->all('trails'), $matches)),
        ]);

    default:
        fail('Not found');
}
