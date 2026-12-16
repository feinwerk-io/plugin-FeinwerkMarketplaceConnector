<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * Reads files out of a downloaded plugin ZIP (PHP's zip extension). Throws when the ZIP cannot be read, so callers fail
 * closed; available() lets a caller skip an optional check on a host without the extension.
 */
final class ZipFiles
{
    public static function available(): bool
    {
        return class_exists(\ZipArchive::class);
    }

    /**
     * The ZIP's files whose path matches $pattern, name => contents ('' unless $read).
     *
     * @param  string|null  $tmpDir  where the ZIP is written for reading (Matomo's tmp folder); null: the system's
     * @return array<string, string>
     */
    public static function matching(string $zipBytes, string $pattern, ?string $tmpDir = null, bool $read = true): array
    {
        if (! self::available()) {
            throw new \RuntimeException('PHP\'s zip extension is missing, so the downloaded plugin cannot be checked.');
        }
        $dir = $tmpDir !== null && is_dir($tmpDir) && is_writable($tmpDir) ? $tmpDir : sys_get_temp_dir();
        // @: tempnam warns when it falls back to another folder; a warning would fail the archiving cron
        $path = @tempnam($dir, 'fwmc_');
        if ($path === false || @file_put_contents($path, $zipBytes) === false) {
            throw new \RuntimeException('Could not inspect the downloaded plugin.');
        }

        try {
            $zip = new \ZipArchive();
            if ($zip->open($path) !== true) {
                throw new \RuntimeException('The downloaded plugin is not a readable ZIP.');
            }
            $files = [];
            for ($i = 0; $i < $zip->numFiles; $i++) {
                $name = (string) $zip->getNameIndex($i);
                if (preg_match($pattern, $name) === 1) {
                    $files[$name] = $read ? (string) $zip->getFromIndex($i) : '';
                }
            }
            $zip->close();

            return $files;
        } finally {
            @unlink($path);
        }
    }

    /**
     * The top-level names in the ZIP (folders and files), sorted: Matomo's installer copies each of them into plugins/.
     *
     * @return list<string>
     */
    public static function topLevel(string $zipBytes, ?string $tmpDir = null): array
    {
        $top = [];
        foreach (array_keys(self::matching($zipBytes, '#.#', $tmpDir, false)) as $name) {
            $top[strtok(ltrim($name, '/'), '/')] = true;
        }
        $names = array_map('strval', array_keys($top));
        sort($names);

        return $names;
    }

    /**
     * Name and version from the plugin.json of a plugin ZIP ("<Name>/plugin.json", or at the top), null when there is
     * none or it is not valid.
     *
     * @return array{name: string, version: string, require: array<string, string>}|null
     */
    public static function manifest(string $zipBytes, ?string $tmpDir = null): ?array
    {
        foreach (self::matching($zipBytes, '#^(?:[^/]+/)?plugin\.json$#', $tmpDir) as $json) {
            $data = json_decode($json, true);
            if (is_array($data) && is_string($data['name'] ?? null) && is_string($data['version'] ?? null)) {
                $require = is_array($data['require'] ?? null) ? array_filter($data['require'], 'is_string') : [];

                return ['name' => $data['name'], 'version' => $data['version'], 'require' => $require];
            }
        }

        return null;
    }
}
