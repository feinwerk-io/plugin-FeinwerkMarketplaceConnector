<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * Finds the database changes a plugin update would bring, by reading the downloaded ZIP: Matomo runs a plugin's
 * `Updates/<version>.php` for every version above the installed one up to the new one, and changes a log table when a
 * dimension adds a column or changes its type. Updates that bring either are never applied automatically.
 */
final class DbChangeDetector
{
    /**
     * The plugin's own folders only ("<Plugin>/Updates/", "<Plugin>/Columns/" and below), as Matomo reads them and as the
     * connector reads the installed plugin: a library's folder of the same name under vendor/ is neither.
     */
    private const OWN = '#^[^/]+/';

    /**
     * @param  string|null  $tmpDir  where the ZIP is written for reading (Matomo's tmp folder); null: the system's
     * @return list<string> versions of the update files between the two versions, sorted;
     *                      empty if the update has no migrations
     */
    public static function migrations(string $zipBytes, string $installedVersion, string $newVersion, ?string $tmpDir = null): array
    {
        $versions = [];
        foreach (array_keys(ZipFiles::matching($zipBytes, self::OWN.'Updates/[^/]+\.php$#', $tmpDir, false)) as $name) {
            $version = basename($name, '.php');
            if (version_compare($version, $installedVersion, '>') && version_compare($version, $newVersion, '<=')) {
                $versions[] = $version;
            }
        }
        usort($versions, 'version_compare');

        return array_values(array_unique($versions));
    }

    /**
     * The log table columns the build's dimensions define, each with its type ("log_visit.<column> <TYPE>", see
     * DbChangePlan::logColumnDefinition).
     *
     * @return list<string>
     */
    public static function columnDefinitions(string $zipBytes, ?string $tmpDir = null): array
    {
        $columns = [];
        foreach (ZipFiles::matching($zipBytes, self::OWN.'Columns/.+\.php$#', $tmpDir) as $php) {
            $column = DbChangePlan::logColumnDefinition($php);
            if ($column !== null) {
                $columns[] = $column;
            }
        }
        sort($columns);

        return array_values(array_unique($columns));
    }
}
