<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\ActionItems;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Dto\CachedPlugins;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Dto\PluginStatusRow;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\UpdateMapper;
use Piwik\Version;

/**
 * The connector's state as machine values, one shape for the HTTP API (API), the console's `status --json` and the
 * screen's task list. Reads the cached plugin list and this Matomo only, never a request to the store, never writes.
 */
final class StatusReport
{
    /** @return array<string, mixed> see API::getStatus() */
    public static function status(): array
    {
        $cached = self::cached();
        $rows = $cached === null ? [] : PluginOperations::rows($cached);
        $pending = UpgradeWatcher::pending();
        $size = InstanceSizeProbe::measure();

        return [
            'connected' => $cached !== null,
            'storeUrl' => MarketplaceClientFactory::url(),
            'listFetchedAt' => $cached !== null && $cached->fetchedAt !== null ? gmdate('c', $cached->fetchedAt) : null,
            'listError' => $cached?->errorKind,
            'connectorVersion' => MarketplaceClientFactory::connectorVersion(),
            'matomoVersion' => Version::VERSION,
            'internetFeatures' => InternetFeatures::enabled(),
            'matomoForWordPress' => MatomoForWordPress::detected(),
            'largeInstance' => (bool) $size['large'],
            'switchPending' => $pending !== null,
            'switchToMajor' => $pending !== null && isset($pending['to_major']) ? (int) $pending['to_major'] : null,
            'plugins' => count($rows),
            'installed' => count(array_filter($rows, fn (PluginStatusRow $row) => $row->installedVersion !== null)),
            'updatesAvailable' => count(UpdateMapper::updatesAvailable($rows)),
            'tasks' => $cached === null ? 0 : count(self::taskItems($rows, $cached->errorKind)),
        ];
    }

    /** @return list<array<string, mixed>> see API::getPlugins() */
    public static function plugins(): array
    {
        $cached = self::cached();
        if ($cached === null) {
            return [];
        }
        $held = self::heldSlugs();

        return array_map(fn (PluginStatusRow $row) => self::plugin($row, $held), PluginOperations::rows($cached));
    }

    /** @return list<array{kind: string, severity: string, slug: ?string, date: ?string, components: list<string>}> */
    public static function tasks(): array
    {
        $cached = self::cached();

        return $cached === null ? [] : self::taskItems(PluginOperations::rows($cached), $cached->errorKind);
    }

    /** @return list<array<string, mixed>> see API::getLicenses() */
    public static function licenses(): array
    {
        $licenses = [];
        foreach (self::plugins() as $plugin) {
            if ($plugin['tier'] === 'paid' || $plugin['needsLicense'] || $plugin['license'] !== null) {
                $licenses[] = [
                    'plugin' => $plugin['plugin'],
                    'name' => $plugin['name'],
                    'installed' => $plugin['installed'],
                    'needsLicense' => $plugin['needsLicense'],
                    'license' => $plugin['license'],
                    'trialEndedOn' => $plugin['trialEndedOn'],
                    'licenseClaimable' => $plugin['licenseClaimable'],
                    'trialAvailable' => $plugin['trialAvailable'],
                ];
            }
        }

        return $licenses;
    }

    /**
     * One plugin row as machine values. The keys of the console's `status --json` stay as they were; the others are
     * added.
     *
     * @param  list<string>  $held  plugins whose automatic update is held back for its database change
     * @return array<string, mixed>
     */
    public static function plugin(PluginStatusRow $row, array $held): array
    {
        $change = $row->dbChange;

        return [
            'plugin' => $row->slug,
            'name' => $row->displayName,
            'tier' => $row->tier,
            'installed' => $row->installedVersion,
            'latest' => $row->latestVersion,
            'status' => $row->status,
            'activated' => $row->installedVersion !== null && ! $row->inactive,
            'developmentCheckout' => $row->devCheckout,
            'switchPending' => $row->switching,
            'beta' => $row->beta,
            'needsLicense' => $row->needsLicense,
            'license' => $row->license,
            'trialEndedOn' => $row->trialEndedOn,
            'trial' => $row->trial,
            'licenseClaimable' => $row->licenseClaimable,
            'trialAvailable' => $row->trialAvailable,
            'databaseUpdate' => $change !== null,
            'databaseChange' => $change === null ? null : [
                'updateFiles' => $change['migrations'] ?? [],
                'newColumns' => $change['columns'] ?? [],
                'changedColumns' => $change['changed'] ?? [],
                'rawDataTables' => (bool) ($change['heavy'] ?? true),
            ],
            'heldBack' => in_array($row->slug, $held, true),
        ];
    }

    /**
     * The tasks of the Tasks tab for these rows (Core/ActionItems): Matomo for WordPress runs database updates, plugin
     * updates and the switch after a Matomo update itself, so it gets none of those.
     *
     * @param  list<PluginStatusRow>  $rows
     * @param  list<string>|null  $held  the plugins held back for a database change, when the caller has them
     * @return list<array{kind: string, severity: string, slug: ?string, date: ?string, components: list<string>}>
     */
    public static function taskItems(array $rows, ?string $errorKind, ?array $held = null): array
    {
        $items = ActionItems::from(
            $rows,
            UpgradeWatcher::SELF,
            $held ?? self::heldSlugs(),
            FeinwerkMarketplaceConnector::pendingFeinwerkComponents(),
            UpgradeWatcher::pending() !== null,
            $errorKind,
            date('Y-m-d')
        );

        return MatomoForWordPress::detected()
            ? array_values(array_filter($items, fn ($item) => ! in_array($item['kind'], ['db_update', 'switch_pending', 'db_held'], true)))
            : $items;
    }

    /** The cached list, null before the instance is connected. Never a request. */
    private static function cached(): ?CachedPlugins
    {
        return PluginOperations::connected() ? PluginOperations::cache()->cached() : null;
    }

    /** @return list<string> */
    private static function heldSlugs(): array
    {
        return array_map(fn (PluginStatusRow $row) => $row->slug, PendingUpdates::heldForDatabase());
    }
}
