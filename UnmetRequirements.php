<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Option;
use Piwik\Version;

/**
 * Automatic updates whose plugin.json needs another plugin this Matomo lacks or has at an older version (Matomo's
 * installer would refuse them). Each is remembered with the state of this Matomo it was refused in (plugin => version,
 * state), so the daily task does not download it again until something changes here: an install, an update, a plugin
 * switched on or off, a Matomo or PHP update. The update stays in the menu count, and the update notice names it
 * (PendingUpdates::rows). Never throws.
 */
final class UnmetRequirements
{
    private const OPTION = 'fwmc.autoapply.unmet';

    /** Missing requirements of a downloaded build's plugin.json (Matomo's own check), [] when all are met. */
    public static function missing(array $require): array
    {
        try {
            return (array) (new \Piwik\Plugin\Dependency())->getMissingDependencies($require);
        } catch (\Throwable $e) {
            return [];   // the installer checks again and refuses with its own message
        }
    }

    public static function remember(string $slug, string $version, string $state): void
    {
        try {
            $all = self::all();
            $all[$slug] = ['version' => $version, 'state' => $state];
            Option::set(self::OPTION, (string) json_encode($all));
        } catch (\Throwable $e) {
        }
    }

    /** Refused at this version in this same state of this Matomo: no download this time. */
    public static function stillUnmet(string $slug, string $version, string $state): bool
    {
        $entry = self::all()[$slug] ?? null;

        return is_array($entry) && ($entry['version'] ?? null) === $version && ($entry['state'] ?? null) === $state;
    }

    public static function forget(string $slug): void
    {
        try {
            $all = self::all();
            if (isset($all[$slug])) {
                unset($all[$slug]);
                $all === [] ? Option::delete(self::OPTION) : Option::set(self::OPTION, (string) json_encode($all));
            }
        } catch (\Throwable $e) {
        }
    }

    /**
     * What Matomo's requirement check reads here: Matomo's and PHP's version and every loaded plugin with its version,
     * plus the Feinwerk plugins' folders (installed but not switched on). A change of any of them is worth one more try.
     *
     * @param  array<string, string>  $installedVersions
     */
    public static function state(array $installedVersions): string
    {
        $loaded = [];
        try {
            foreach ((array) \Piwik\Plugin\Manager::getInstance()->getLoadedPlugins() as $name => $plugin) {
                $loaded[(string) $name] = is_object($plugin) && method_exists($plugin, 'getVersion') ? (string) $plugin->getVersion() : '';
            }
        } catch (\Throwable $e) {
        }
        ksort($loaded);
        ksort($installedVersions);

        return md5((string) json_encode([Version::VERSION, PHP_VERSION, $loaded, $installedVersions]));
    }

    /**
     * The plugins waiting at the version the store offers now: the update notice names them, the admin can act.
     *
     * @param  array<string, string>  $offered  plugin => latest version
     * @return list<string>
     */
    public static function waiting(array $offered): array
    {
        $slugs = [];
        foreach (self::all() as $slug => $entry) {
            if (isset($offered[$slug]) && ($entry['version'] ?? null) === $offered[$slug]) {
                $slugs[] = (string) $slug;
            }
        }

        return $slugs;
    }

    /**
     * Entries of plugins no longer here, or installed at that version or newer by other means (a click, a ZIP).
     *
     * @param  array<string, string>  $installedVersions
     */
    public static function prune(array $installedVersions): void
    {
        try {
            $all = self::all();
            $kept = array_filter($all, fn ($entry, $slug) => isset($installedVersions[$slug])
                && version_compare($installedVersions[$slug], (string) ($entry['version'] ?? ''), '<'), ARRAY_FILTER_USE_BOTH);
            if ($kept !== $all) {
                $kept === [] ? Option::delete(self::OPTION) : Option::set(self::OPTION, (string) json_encode($kept));
            }
        } catch (\Throwable $e) {
        }
    }

    /** @return array<string, array{version?: string, state?: string}> */
    private static function all(): array
    {
        try {
            $value = json_decode((string) Option::get(self::OPTION), true);

            return is_array($value) ? array_filter($value, 'is_array') : [];
        } catch (\Throwable $e) {
            return [];
        }
    }
}
