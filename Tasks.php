<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Container\StaticContainer;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\AutoApplyPolicy;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\DbChangeDetector;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\DbChangePlan;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\ZipFiles;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MarketplaceCache;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MarketplaceApiClient;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MatomoMajor;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\PluginDetailCache;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\SwapSchedule;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\TrialState;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Http\OptionCacheStore;
use Piwik\SettingsPiwik;
use Piwik\Version;

class Tasks extends \Piwik\Plugin\Tasks
{
    public function schedule()
    {
        $this->daily('checkForUpdates', null, self::LOW_PRIORITY);
        $this->hourly('runPendingSwap', null, self::LOW_PRIORITY);
        $this->hourly('refreshAfterEndedTrial', null, self::LOW_PRIORITY);
        $this->hourly('checkInstalledVersions', null, self::LOW_PRIORITY);
    }

    /** For tests: the current time. */
    public static ?int $now = null;

    /** How long after a trial's end the list is fetched hourly; later the daily task is enough. */
    public const ENDED_TRIAL_WINDOW = 30 * 86400;

    /**
     * Hourly reload: while a trial has ended (within ENDED_TRIAL_WINDOW), fetch the
     * list every hour, so a purchase on the store website reaches the plugins without a licence check of their own
     * (they read Licensing) within an hour instead of the next day. Only when connected, not when the list is less than
     * an hour old; Licensing::sync then clears the trial and posts the licensesChanged event. Never throws.
     */
    public function refreshAfterEndedTrial(): void
    {
        try {
            $settings = StaticContainer::get(SystemSettings::class);
            $url = MarketplaceClientFactory::url();
            $token = (string) $settings->instanceToken->getValue();
            $now = self::$now ?? time();
            if ($url === '' || $token === '' || ! InternetFeatures::enabled()) {
                return;
            }
            $cache = new MarketplaceCache(MarketplaceClientFactory::make($url, $token), new OptionCacheStore());
            // Also while a trial waits for the confirmed address of a new account: it goes on within the hour then.
            if (! Licensing::trialEndedWithin(self::ENDED_TRIAL_WINDOW, $now) && ! TrialState::waits($cache->cached()->plugins, $now)) {
                return;
            }
            $fetchedAt = $cache->cached()->fetchedAt;
            if ($fetchedAt !== null && $now - $fetchedAt < 3300) {
                return;   // fetched within the hour (daily task, Refresh or a click)
            }
            $refreshed = $cache->refresh();   // never throws; a failure stays in the cache with its kind
            if ($refreshed->error === null) {
                self::outdateWindows($url, $token);
                Licensing::sync($refreshed->plugins);
            } else {
                MarketplaceLog::failure('the hourly list refresh after an ended trial', new \RuntimeException($refreshed->error));
            }
        } catch (\Throwable $e) {
            MarketplaceLog::failure('the hourly list refresh after an ended trial', $e);
        }
    }

    /** With a fresh list the plugin windows ask the store again, so that a window never knows less than its row. Never throws. */
    private static function outdateWindows(string $url, string $token): void
    {
        (new PluginDetailCache(MarketplaceClientFactory::make($url, $token), new OptionCacheStore()))->invalidateAll();
    }

    /** An update whose new version Matomo has not noticed yet (InstallWatch). Asks nothing of the store. */
    public function checkInstalledVersions(): void
    {
        InstallWatch::check();
    }

    /** Finish a Matomo major change: retry hourly for a day, then daily, until every plugin is switched. */
    public function runPendingSwap(): void
    {
        if (MatomoForWordPress::detected() || ! InternetFeatures::enabled()) {
            return;   // WordPress updates the plugins after a Matomo update there; without internet features: "Switch now"
        }
        try {
            $pending = UpgradeWatcher::pending();
            if ($pending !== null && SwapSchedule::shouldRun($pending, time())) {
                UpgradeSwapper::run();
            }
        } catch (\Throwable $e) {
            // A scheduled task must never throw.
        }
    }

    public function checkForUpdates(): void
    {
        try {
            $settings = StaticContainer::get(SystemSettings::class);
            $url = MarketplaceClientFactory::url();
            $token = (string) $settings->instanceToken->getValue();

            if ($url === '' || $token === '') {
                WordPressMode::forget();   // no contact before connect: nothing of ours stays in WordPress's update list

                return;
            }

            UpgradeWatcher::observe();
            // Matomo's internet features are off: no automatic check, update or readiness question; Refresh still works.
            if (! InternetFeatures::enabled()) {
                return;
            }

            $client = MarketplaceClientFactory::make($url, $token);

            // Warm the persistent cache so the admin screen stays instant and current.
            $refreshed = (new MarketplaceCache($client, new OptionCacheStore()))->refresh();
            $available = $refreshed->plugins;
            if ($refreshed->error === null) {
                self::outdateWindows($url, $token);
            }
            // Trial ends the paid plugins ask about (Licensing): remembered while the list still shows them.
            Licensing::sync($available);
            // Matomo for WordPress: the updates of the plugins installed in WordPress go into WordPress's own list.
            if (MatomoForWordPress::detected()) {
                WordPressMode::refreshUpdates($client);
            }
            // After the list refresh: readiness asks about the Feinwerk plugins of the list just fetched.
            ReadinessCache::refresh($client);
            $installed = [];
            foreach (InstalledMarketplacePlugins::versions($available) as $slug => $version) {
                $installed[] = ['slug' => $slug, 'version' => $version];
            }
            HeldDbUpdates::prune(array_column($installed, 'version', 'slug'));
            UnmetRequirements::prune(array_column($installed, 'version', 'slug'));
            ActivateLater::prune(array_column($installed, 'slug'));

            $env = [
                'matomo_version' => Version::VERSION,
                'php_version' => PHP_VERSION,
                'site_url' => SettingsPiwik::getPiwikUrl(),
            ];
            if (($users = $this->countUsers()) !== null) {
                $env['user_count'] = $users;
            }
            // Store contract: `installed` names every plugin of the list just fetched that is here (switched
            // off, development checkouts and the connector included), so the store may forget the others. Not from a
            // cached list: it may be older than the store's answer.
            if ($refreshed->error === null) {
                $env['installed_complete'] = true;
            }

            $updates = $client->checkUpdates($env, $installed);

            if (empty($updates)) {
                return;
            }

            // Pending (non-auto-applied) updates are surfaced to admins by the menu badge and the
            // admin notice (FeinwerkMarketplaceConnector::onTriggerAdminNotifications), both read
            // from the cache refreshed above — a notification raised here would never be seen.
            $autoApply = AutoApplyPolicy::effective(
                $settings->autoApplyPlugins->getValue(),
                'FeinwerkMarketplaceConnector',
                InstalledMarketplacePlugins::devCheckouts($available)
            );
            $pending = UpgradeWatcher::pending();
            if ($pending !== null) {
                // The swap owns the plugins it is still switching; every other plugin keeps updating.
                $currentMajor = MatomoMajor::of(Version::VERSION);
                if ($currentMajor === null) {
                    return;
                }
                $swapSlugs = UpgradeWatcher::skippedByAutoUpdate(array_keys(array_column($installed, 'version', 'slug')));
                // Unknown which plugins the swap owns: no automatic update this time (fail closed).
                $autoApply = $swapSlugs === null ? [] : array_values(array_diff($autoApply, $swapSlugs));
            }
            // Matomo for WordPress: WordPress updates the plugins there, never the connector (MatomoForWordPress).
            if (! MatomoForWordPress::detected()) {
                $this->applyAutoUpdates($client, $updates, $autoApply, array_column($installed, 'version', 'slug'));
            }
        } catch (\Throwable $e) {
            // Any failure (unreachable, auth, rejected request): logged, never thrown. A scheduled task must never throw.
            MarketplaceLog::failure('the daily update check', $e);
        }
    }

    /**
     * @param  list<array<mixed>>  $updates
     * @param  list<string>  $autoApply
     * @param  array<string,string>  $installedVersions
     * @return list<string> slugs successfully applied
     */
    private function applyAutoUpdates(MarketplaceApiClient $client, array $updates, array $autoApply, array $installedVersions): array
    {
        $applied = [];
        $held = HeldDbUpdates::all();
        $state = UnmetRequirements::state($installedVersions);

        foreach ($updates as $update) {
            $slug = (string) ($update['slug'] ?? '');
            if ($slug === '' || ! in_array($slug, $autoApply, true)) {
                continue;
            }
            // A beta is installed only by a click (Matomo 6 betas), never by the daily auto-update.
            // Without a licence (an ended trial, a lapsed licence) the store refuses the download: no daily refusal.
            if (($update['channel'] ?? null) === 'beta' || ! empty($update['needs_license'])) {
                continue;
            }

            $version = (string) ($update['latest'] ?? '');
            // Held already at this version: no download again (each one counts at the store as an install).
            if ($version === '' || ($held[$slug] ?? null) === $version) {
                continue;
            }
            // Refused for a missing plugin requirement before, and nothing changed here since: no download again.
            if (UnmetRequirements::stillUnmet($slug, $version, $state)) {
                continue;
            }

            try {
                $artifact = $client->download($slug, $version);

                // Database changes never run unattended (update files, new log table columns or a changed column type):
                // hold the update back and warn the admins (menu badge + notice) until someone installs it and Matomo runs
                // the migration.
                $tmp = self::tmpDir();
                $definitions = DbChangeDetector::columnDefinitions($artifact->bytes, $tmp);
                $changedColumns = array_diff($definitions, InstalledMarketplacePlugins::logColumnDefinitions($slug));
                // A type that cannot be read (a constant) may have changed: held as well (fail closed).
                $unknown = array_filter($definitions, fn (string $d) => str_ends_with($d, ' '.DbChangePlan::UNKNOWN_TYPE));
                if (DbChangeDetector::migrations($artifact->bytes, $installedVersions[$slug] ?? '0.0.0', $version, $tmp) !== []
                    || $changedColumns !== [] || $unknown !== []) {
                    HeldDbUpdates::hold($slug, $version);

                    continue;
                }

                // Another plugin it needs is missing or too old: Matomo's installer would refuse it. It waits until
                // something changes here (UnmetRequirements::state), without a download every day.
                $manifest = ZipFiles::available() ? ZipFiles::manifest($artifact->bytes, $tmp) : null;
                $missing = UnmetRequirements::missing((array) ($manifest['require'] ?? []));
                if ($missing !== []) {
                    UnmetRequirements::remember($slug, $version, $state);
                    MarketplaceLog::failure('the automatic update of '.$slug, new \RuntimeException('it needs '.implode(', ', array_map(
                        fn ($m) => ($m['requirement'] ?? '?').' '.($m['requiredVersion'] ?? ''), $missing)).', which this Matomo does not have yet'));

                    continue;
                }

                // An update keeps the plugin switched on or off as it was, like a click (an off plugin used to be switched on).
                (new PluginInstallerBridge())->install($artifact, \Piwik\Plugin\Manager::getInstance()->isPluginActivated($slug), $slug, $version);
                UnmetRequirements::forget($slug);
                HeldDbUpdates::release($slug);
                ActivateLater::afterInstall($slug);   // the swap gave up on it although it was active
                $applied[] = $slug;
            } catch (\Throwable $e) {
                // Skip this one; it stays listed as an available update in the menu badge and notice.
                MarketplaceLog::failure('the automatic update of '.$slug, $e);
            }
        }

        return $applied;
    }

    /** Matomo's own tmp folder (writable there, also where open_basedir keeps the system's out), or null. */
    private static function tmpDir(): ?string
    {
        try {
            $dir = StaticContainer::get('path.tmp');

            return is_string($dir) && $dir !== '' ? $dir : null;
        } catch (\Throwable $e) {
            return null;
        }
    }

    /** Number of Matomo users, for seat checks on the marketplace. Never breaks the check. */
    private function countUsers(): ?int
    {
        try {
            return count((new \Piwik\Plugins\UsersManager\Model())->getUsersLogin());
        } catch (\Throwable $e) {
            return null;
        }
    }
}
