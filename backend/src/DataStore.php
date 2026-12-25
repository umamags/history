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

    /**
     * Eras with any full chapter content merged in from data/chapters/<slug>.json.
     *
     * @return array<int, array<string, mixed>>
     */
    public function eras(): array
    {
        return array_map(function (array $era): array {
            $file = $this->dataDir . '/chapters/' . ($era['slug'] ?? '') . '.json';
            if (is_file($file)) {
                $chapter = json_decode((string) file_get_contents($file), true);
                if (is_array($chapter)) {
                    $era['chapter'] = $chapter;
                }
            }
            return $era;
        }, $this->all('eras'));
    }

    /** @return array<string, mixed>|null */
    public function eraBySlug(string $slug): ?array
    {
        foreach ($this->eras() as $era) {
            if (($era['slug'] ?? null) === $slug) {
                return $era;
            }
        }
        return null;
    }
}
