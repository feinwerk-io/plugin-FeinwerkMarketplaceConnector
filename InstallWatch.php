<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Filesystem;
use Piwik\Option;
use Piwik\Plugin\Manager;

/**
 * Remembers each plugin the connector put in place until Matomo's database names its version too. Matomo offers its
 * database update only when it notices the new version, and it takes the version from a cache; a request that started
 * before the update can write the old one back there, and the update then stays unnoticed. In that case the cache is
 * cleared: not on every page, and at most MAX_CLEARS times per plugin and version (another late request, or a cron user who
 * may not delete the web server's files, can spoil one). Option fwmc.install_watch: {slug: {version, at, cleared?, times?}}.
 * Never throws. When the connector updates itself, the running version calls remember() in the new files: keep its signature.
 */
final class InstallWatch
{
    public const OPTION = 'fwmc.install_watch';

    /** An inactive plugin's version reaches the database only when it is switched on: forgotten after this time. */
    public const KEEP = 7 * 86400;

    public const CLEAR_AGAIN = 600;

    public const MAX_CLEARS = 3;

    /** Right after $slug was installed or updated. */
    public static function remember(string $slug): void
    {
        try {
            $version = InstalledMarketplacePlugins::versionOf($slug);
            if ($version !== null) {
                self::store([$slug => ['version' => $version, 'at' => time()]] + self::all());
            }
        } catch (\Throwable $e) {
        }
    }

    /** On a super user's admin pages and hourly. Without an update to watch this reads one option. */
    public static function check(?int $now = null): void
    {
        try {
            $list = self::all();
            if ($list === []) {
                return;
            }
            $stored = Option::getLike('version_%');
            $manager = Manager::getInstance();
            $loaded = $manager->getLoadedPlugins();
            $now ??= time();
            $kept = [];
            $clear = false;
            foreach ($list as $slug => $entry) {
                $slug = (string) $slug;
                $version = is_array($entry) ? (string) ($entry['version'] ?? '') : '';
                if ($version === '' || $now - (int) ($entry['at'] ?? 0) > self::KEEP || InstalledMarketplacePlugins::versionOf($slug) !== $version) {
                    continue;   // replaced by other files, removed or too old
                }
                $noticed = ! $manager->isPluginActivated($slug) || ! isset($loaded[$slug]) || $loaded[$slug]->getVersion() === $version;
                if ($noticed && ($stored['version_'.$slug] ?? null) === $version) {
                    continue;   // done
                }
                $times = (int) ($entry['times'] ?? 0);
                if (! $noticed && $times < self::MAX_CLEARS && $now - (int) ($entry['cleared'] ?? 0) >= self::CLEAR_AGAIN) {
                    $entry['cleared'] = $now;
                    $entry['times'] = $times + 1;
                    $clear = true;
                }
                $kept[$slug] = $entry;
            }
            if ($kept !== $list) {
                self::store($kept);   // before clearing: a failure there must not repeat on every page
            }
            if ($clear) {
                Filesystem::deleteAllCacheOnUpdate();
            }
        } catch (\Throwable $e) {
        }
    }

    /** @return array<string, mixed> */
    private static function all(): array
    {
        $json = Option::get(self::OPTION);
        if ($json === false || $json === '') {
            return [];
        }
        $list = json_decode((string) $json, true);

        return is_array($list) ? $list : ['' => null];   // unreadable: an entry check() drops
    }

    /** @param array<string, mixed> $list */
    private static function store(array $list): void
    {
        if ($list === []) {
            Option::delete(self::OPTION);

            return;
        }
        Option::set(self::OPTION, (string) json_encode($list));
    }
}
