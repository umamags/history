<?php
declare(strict_types=1);

final class DataStore
{
    private string $dataDir;

    public function __construct(?string $dataDir = null)
    {
        $this->dataDir = $dataDir ?? dirname(__DIR__) . '/data';
    }

    /** @return array<int, array<string, mixed>> */
    public function all(string $collection): array
    {
        $file = $this->dataDir . '/' . $collection . '.json';
        if (!is_file($file)) {
            return [];
        }
        $decoded = json_decode((string) file_get_contents($file), true);
        return is_array($decoded) ? $decoded : [];
    }

    /** @return array<string, mixed>|null */
    public function findBySlug(string $collection, string $slug): ?array
    {
        foreach ($this->all($collection) as $item) {
            if (($item['slug'] ?? null) === $slug) {
                return $item;
            }
        }
        return null;
    }
}
