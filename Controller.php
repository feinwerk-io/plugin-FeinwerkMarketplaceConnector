<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Container\StaticContainer;
use Piwik\Date;
use Piwik\Nonce;
use Piwik\Notification;
use Piwik\Notification\Manager as NotificationManager;
use Piwik\Option;
use Piwik\Piwik;
use Piwik\Version;
use Piwik\Plugin\Manager;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\ConnectFlow;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\ConnectSource;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Landing;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MatomoMajor;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Dto\CachedPlugins;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Dto\PluginStatusRow;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceAuthException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceFeatureMissingException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\FeedbackVote;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceLicenseException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceRefusedException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceTrialRefusedException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceUnreachableException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MarketplaceEndpoint;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\PluginName;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\PurchaseLink;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\TrialState;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MarketplaceCache;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\PluginDetailCache;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\MarketplaceApiClient;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\UpdateMapper;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Http\HttpTransportMatomo;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Http\OptionCacheStore;
use Piwik\Updater;

class Controller extends \Piwik\Plugin\ControllerAdmin
{
    /** The result notice of an action (install, update, licence); the second asks to connect a customer account. */
    private const RESULT_NOTICE = 'FeinwerkMarketplaceConnector_result';
    /** When the screen last asked the store whether the account's address is confirmed (state()). */
    private const CONFIRM_ASKED = 'fwmc.confirm_asked';

    private const RESULT_NOTICE_CONNECT = 'FeinwerkMarketplaceConnector_resultConnect';

    /** "Update several at once": its own nonce (every step verifies it, the finish spends it) and its results. */
    private const BATCH_NONCE = 'FeinwerkMarketplaceConnector.batch';

    private const BATCH_OPTION = 'fwmc.batch';

    /** CorePluginsAdmin\Controller::ACTIVATE_NONCE, the same from Matomo 5.0 to 6.0.0-b6. */
    public const MATOMO_ACTIVATE_NONCE = 'CorePluginsAdmin.activatePlugin';

    /** The Manage tab; action forms send their tab as fwmc_tab to come back to it. */
    private const TAB_MANAGE = 'verwaltung';

    /**
     * Since 5.1.0 the screen is its own admin section ("Feinwerk Plugins" with sub entries that keep the
     * intentions apart): tab => action of its menu entry. index stays the Discover tab, so old links keep working.
     */
    public const TABS = ['aufgaben' => 'tasks', 'entdecken' => 'index', 'verwaltung' => 'manage', 'lizenzen' => 'licenses'];

    public function tasks(): string
    {
        return $this->screen('aufgaben');
    }

    public function manage(): string
    {
        return $this->screen(self::TAB_MANAGE);
    }

    public function licenses(): string
    {
        return $this->screen('lizenzen');
    }

    public function index(): string
    {
        // Links from before 5.1.0 (and the notices) open the Manage tab with fwmc_tab=verwaltung.
        return $this->screen(\Piwik\Common::getRequestVar('fwmc_tab', '', 'string') === self::TAB_MANAGE ? self::TAB_MANAGE : 'entdecken');
    }

    private function screen(string $tab): string
    {
        Piwik::checkUserHasSuperUserAccess();
        $dbHeld = array_map(fn ($row) => $row->slug, PendingUpdates::heldForDatabase());

        $settings = $this->settings();
        $rows = [];

        $lastUpdated = null;
        $linesBySlug = [];
        $major = null;
        $browseFetchedAt = null;
        $refreshError = null;
        $refreshErrorKind = null;
        $licensingAvailable = false;
        $openSlug = '';
        $starter = null;
        $wordpress = MatomoForWordPress::detected();

        $connected = $settings['url'] !== '' && $settings['token'] !== '';
        if ($connected) {
            // Cache-first: renders from the persisted last-good response. The only
            // network call is the first-run fetch, with a short timeout, and it
            // never throws — a dead/slow upstream cannot error or stall this page.
            // With Matomo's internet features off not even that: the list comes with Refresh.
            $cache = $this->marketplaceCache($settings);
            $cached = InternetFeatures::enabled() ? $cache->ensurePopulated() : $cache->cached();
            $installed = InstalledMarketplacePlugins::versions($cached->plugins);
            $rows = (new UpdateMapper($this->adminLang()))->map(
                $cached->plugins,
                $installed,
                InstalledMarketplacePlugins::devCheckouts($cached->plugins),
                UpgradeWatcher::switching(array_keys($installed)),
                InstalledMarketplacePlugins::allLogColumnDefinitions($cached->plugins),
                InstalledMarketplacePlugins::inactive(array_keys($installed))
            );
            $lastUpdated = $cached->fetchedAt ? gmdate('Y-m-d H:i', $cached->fetchedAt) : null;   // the screen shows it in local time
            $refreshError = $cached->error;
            $refreshErrorKind = $cached->errorKind;
            // Feature detection: only a store that sends license_claimable knows the two new endpoints.
            $licensingAvailable = UpdateMapper::storeOffersLicensing($cached->plugins);
            // Right after Connect: the store's first-step suggestion (StarterCard), in place of the recommendation. Not in
            // Matomo for WordPress: nothing can be installed from here there.
            $starter = MatomoForWordPress::detected() ? null : StarterCard::current($cached->starter, $rows, $this->adminLang());
            // Back from a claim or a purchase: open the window of that plugin, if it is listed.
            $wanted = \Piwik\Common::getRequestVar('fwmc_open', '', 'string');
            foreach ($cached->plugins as $plugin) {
                if ($wanted !== '' && is_array($plugin) && ($plugin['slug'] ?? null) === $wanted) {
                    $openSlug = $wanted;
                }
            }
        } elseif (($public = PublicCatalog::cached($this->adminLang())) !== null) {
            // Not connected, but the admin asked to see the Feinwerk plugins (browse without an account, 5.3.0): the
            // public list the click loaded, read only. Which of them have a build for this Matomo comes from `lines`.
            $installed = InstalledMarketplacePlugins::versions($public['data']);
            $major = MatomoMajor::of(Version::VERSION);
            $rows = (new UpdateMapper($this->adminLang()))->map(
                array_map(fn ($plugin) => is_array($plugin) ? ['trial_days' => PublicCatalog::trialDays($plugin, $major)] + $plugin : [], $public['data']),
                $installed,
                InstalledMarketplacePlugins::devCheckouts($public['data']),
                [],
                [],
                InstalledMarketplacePlugins::inactive(array_keys($installed))
            );
            $wanted = \Piwik\Common::getRequestVar('fwmc_open', '', 'string');
            foreach ($public['data'] as $plugin) {
                if (is_array($plugin) && is_string($plugin['slug'] ?? null) && is_array($plugin['lines'] ?? null)) {
                    $linesBySlug[$plugin['slug']] = array_map('intval', $plugin['lines']);
                }
                // Back from a cancelled connection: the plugin the admin wanted opens again.
                if ($wanted !== '' && is_array($plugin) && ($plugin['slug'] ?? null) === $wanted && ! $wordpress) {
                    $openSlug = $wanted;
                }
            }
            $browseFetchedAt = gmdate('Y-m-d H:i', $public['fetchedAt']);
        }

        $here = http_build_query(['idSite' => self::website(), 'period' => 'day', 'date' => 'yesterday']);
        $wordpressLists = $this->wordpressLists($wordpress && $connected ? PendingUpdates::cachedPlugins() : []);

        return $this->renderTemplate('index', [
            // The user's language for piwik.language and <html lang>: without it
            // Intl formats in the browser's language and the plan names stay English.
            'language' => self::userLanguage(),
            // Vue consumes plain objects, not PluginStatusRow instances. availableHere: the store has a build of it for
            // this Matomo (browse without an account; connected, the list already answers for this Matomo).
            'rows' => array_map(fn ($r) => array_merge(get_object_vars($r), [
                'availableHere' => $major === null || ! isset($linesBySlug[$r->slug]) || in_array($major, $linesBySlug[$r->slug], true),
                // The store writes what pauses in German and English only: every other language gets the general sentence.
                'trialPauses' => in_array(self::userLanguage(), ['de', 'en'], true) ? $r->trialPauses : null,
                // "Open plugin" in the window of an installed plugin that is switched on.
                'openUrl' => $r->installedVersion !== null && ! $r->inactive && ! $wordpress ? Landing::url($r->landing, $r->slug, $here) : null,
                // A trial installs the plugin: in Matomo for WordPress only where WordPress installs it (WordPress mode).
                'trialAvailable' => $r->trialAvailable && (! $wordpress || in_array($r->slug, $wordpressLists['available'], true)),
            ]), $rows),
            // Matomo for WordPress: install and update there, not here (MatomoForWordPress).
            'wordpress' => ['detected' => $wordpress, 'marketplaceUrl' => MatomoForWordPress::marketplaceUrl()] + $wordpressLists,
            // Browse without an account: loaded by the admin's click on the screen of a Matomo that is not connected.
            'browse' => [
                'loaded' => $browseFetchedAt !== null,
                'fetchedAt' => $browseFetchedAt,
                'url' => 'index.php?module=FeinwerkMarketplaceConnector&action=browse',
            ],
            'lastUpdated' => $lastUpdated,
            // [General] enable_internet_features = 0: the screen says why nothing happens by itself
            'internetOff' => ! InternetFeatures::enabled(),
            'refreshError' => $refreshError,
            'refreshErrorKind' => $refreshErrorKind,
            // 1h TTL: the default 600s only refreshes on page render — composing a
            // bug report longer than that would invalidate the nonce mid-flow.
            'nonce' => Nonce::getNonce('FeinwerkMarketplaceConnector.action', 3600),
            'connected' => $connected,
            // For the database-update warning before an install (InstallForm).
            'instance' => $connected ? self::instanceInfo() : null,
            'licensingAvailable' => $licensingAvailable,
            // "Activate" for an installed plugin Matomo has not switched on: Matomo's own action (password check included).
            'activateUrl' => $wordpress ? '' : self::activateUrl(),
            'offlineDocsUrl' => MarketplaceEndpoint::offlineDocsUrl(MarketplaceClientFactory::url(), $this->adminLang()),
            'openSlug' => $openSlug,
            'windowNotice' => $openSlug !== '' ? $this->takeResultNotice() : null,
            'initialTab' => $tab,
            // What the page shows, for the check when it gets the focus again (ScreenState).
            'screenState' => $connected ? ScreenState::fingerprint() : '',
            // The "Aufgaben" tab (Core/ActionItems) and what its buttons need.
            // the same list as the API's getTasks (StatusReport)
            'actionItems' => $connected ? self::withNames(StatusReport::taskItems($rows, $refreshErrorKind, $dbHeld)) : [],
            'switchNowUrl' => 'index.php?module=FeinwerkMarketplaceConnector&action=switchNow&nonce='
                .urlencode(Nonce::getNonce('FeinwerkMarketplaceConnector.action', 3600)),
            'consoleCommand' => ConsoleCommand::of('core:update'),
            'batchNonce' => Nonce::getNonce(self::BATCH_NONCE, 3600),
            // The recommendation banner on the Discover tab (null when switched off or nothing to show); the first-step card
            // takes its place right after Connect (one banner per page).
            'promo' => $connected && $starter === null ? Recommendation::current() : null,
            'starter' => $starter,
            'accountUrl' => rtrim(MarketplaceClientFactory::url(), '/').'/account',
            'selfSlug' => $this->pluginName,
            'dbHeld' => $dbHeld,
            // The feedback question under the tabs and the support link next to it (Feinwerk feedback kit).
            'feedback' => [
                'enabled' => Feedback::enabled(),
                'supportUrl' => FeedbackVote::supportUrl($this->adminLang()),
                'version' => self::ownVersion(),
            ],
        ]);
    }

    /**
     * The pending database components as people read them: a plugin with spaces ("Feinwerk Search Report"), a log table
     * column as Matomo names it (log_visit.channel_grouping).
     *
     * @param  list<array<string, mixed>>  $items
     * @return list<array<string, mixed>>
     */
    private static function withNames(array $items): array
    {
        foreach ($items as &$item) {
            $item['components'] = array_map(
                fn ($c) => preg_match('/^Feinwerk[A-Z]/', (string) $c) === 1 ? PluginName::spaced((string) $c) : (string) $c,
                (array) ($item['components'] ?? [])
            );
        }

        return $items;
    }

    /** The connector's own version (plugin.json), for the feedback vote. */
    private static function ownVersion(): string
    {
        $json = json_decode((string) @file_get_contents(__DIR__.'/plugin.json'), true);

        return is_array($json) ? (string) ($json['version'] ?? '') : '';
    }

    /**
     * A vote of the feedback question (JSON, form-encoded POST like reportBug). Nonce verified WITHOUT discard: the page
     * shares one nonce with its forms. Answers {"sent": bool} and never shows a store error; the Matomo server sends
     * the vote, never the browser (store privacy policy, section 7d).
     */
    public function sendFeedback(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');

        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string', $_POST);
        if (! Nonce::verifyNonce('FeinwerkMarketplaceConnector.action', $nonce) || ! Feedback::enabled()) {
            return (string) json_encode(['sent' => false]);
        }
        try {
            $payload = FeedbackVote::payload(
                trim(\Piwik\Common::getRequestVar('topic', '', 'string', $_POST)),
                trim(\Piwik\Common::getRequestVar('vote', '', 'string', $_POST)),
                self::ownVersion(),
                \Piwik\Version::VERSION,
                (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
                (string) StaticContainer::get(\Piwik\Translation\Translator::class)->getCurrentLanguage()
            );
        } catch (\InvalidArgumentException $e) {
            return (string) json_encode(['sent' => false]);
        }
        if (! Feedback::allowed(Piwik::getCurrentUserLogin(), (string) $payload['topic'])) {
            return (string) json_encode(['sent' => false]);
        }

        return (string) json_encode(['sent' => Feedback::send($payload)]);
    }

    /**
     * "Switch recommendations off" in the banner: super user, the banner's nonce (verified, kept: nothing is
     * installed), JSON {"off": bool}. The setting under General settings switches them on again.
     */
    public function switchOffRecommendations(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');

        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string', $_POST);
        if (! Nonce::verifyNonce(Recommendation::NONCE, $nonce)) {
            return (string) json_encode(['off' => false]);
        }

        return (string) json_encode(['off' => Recommendation::switchOff()]);
    }

    /**
     * × on the first-step card (StarterCard): super user, the card's nonce (verified, kept: nothing is installed), JSON
     * {"closed": bool}. The card does not come back.
     */
    public function closeStarter(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');

        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string', $_POST);
        if (! Nonce::verifyNonce(StarterCard::NONCE, $nonce)) {
            return (string) json_encode(['closed' => false]);
        }

        return (string) json_encode(['closed' => StarterCard::close()]);
    }

    /** The screen's current state for an open page (ScreenState): JSON {"state": fingerprint}. Read only. */
    public function state(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');
        \Piwik\Common::sendHeader('Cache-Control: no-store');

        // Back on the page while a trial waits for the confirmed address of the customer account: ask the store, at most
        // once a minute, so the task goes as soon as it is done.
        $settings = $this->settings();
        if ($settings['token'] !== '' && InternetFeatures::enabled()) {
            $list = $this->marketplaceCache($settings)->cached();
            // The last attempt counts too: a store that does not answer leaves the list's date as it was.
            if (time() - (int) $list->fetchedAt >= 60 && TrialState::waits($list->plugins, time())
                && time() - (int) Option::get(self::CONFIRM_ASKED) >= 60) {
                Option::set(self::CONFIRM_ASKED, (string) time());
                $this->refreshLists($settings); // never throws
            }
        }

        return (string) json_encode(['state' => ScreenState::fingerprint()]);
    }

    /**
     * "Show Feinwerk plugins" on the screen of a Matomo that is not connected (5.3.0): loads the store's public list. The
     * click is the consent; the request has no instance token and no instance headers, only the language. An invalid
     * nonce returns to the screen quietly, like Refresh.
     */
    public function browse(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string', $_POST);
        if (Nonce::verifyNonce('FeinwerkMarketplaceConnector.action', $nonce) && ! PublicCatalog::load($this->adminLang())) {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_BrowseFailed'), Notification::CONTEXT_WARNING);
        }
        $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index');

        return '';
    }

    public function refresh(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        // CSRF-protected, but degrades gracefully: an invalid/expired nonce simply
        // skips the (idempotent) refresh and redirects back, instead of throwing
        // Matomo's security-error page. A forged request can never trigger the refresh.
        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string');
        if (Nonce::verifyNonce('FeinwerkMarketplaceConnector.action', $nonce)) {
            Nonce::discardNonce('FeinwerkMarketplaceConnector.action');

            if (PluginOperations::connected()) {
                PluginOperations::refresh(); // never throws: list, plugin windows, readiness, update report
            }
        }

        $this->backToScreen();

        return '';
    }

    public function detail(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $slug = \Piwik\Common::getRequestVar('slug', '', 'string');
        $settings = $this->settings();

        if ($settings['token'] === '' && $settings['url'] !== '' && ($public = PublicCatalog::detail($slug, $this->adminLang())) !== null) {
            // Not connected: the public details of a plugin of the list the admin asked for.
            $result = ['data' => $public, 'fetchedAt' => time(), 'stale' => false, 'error' => null, 'errorKind' => null];
        } elseif ($slug === '' || $settings['url'] === '' || $settings['token'] === '') {
            $result = ['data' => null, 'fetchedAt' => null, 'stale' => false, 'error' => 'Connector is not configured.', 'errorKind' => null];
        } else {
            $cache = new PluginDetailCache(
                $this->client($settings),
                new OptionCacheStore()
            );
            $result = $cache->get($slug);
            if ($this->isNewsToTheList($settings, $slug, $result)) {
                $this->refreshLists($settings); // never throws
            }
        }

        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');

        return (string) json_encode($result);
    }

    /**
     * The window's fresh answer says something about the licence or the free trial that the older stored list does not know
     * yet, for example because the customer confirmed the account's e-mail address in between. The rows, the tasks and
     * startTrial() read the list, so it has to catch up.
     *
     * @param  array{url: string, token: string}  $settings
     * @param  array{data: ?array, fetchedAt: ?int, stale: bool, error: ?string, errorKind: ?string}  $detail
     */
    private function isNewsToTheList(array $settings, string $slug, array $detail): bool
    {
        $says = fn (array $plugin): array => [($plugin['trial_available'] ?? false) === true, $plugin['license'] ?? null];
        $list = $this->marketplaceCache($settings)->cached();
        if (! is_array($detail['data']) || $detail['stale'] || $list->fetchedAt === null || $list->fetchedAt >= (int) $detail['fetchedAt']) {
            return false;
        }
        foreach ($list->plugins as $plugin) {
            if (is_array($plugin) && ($plugin['slug'] ?? null) === $slug) {
                return $says($plugin) !== $says($detail['data']);
            }
        }

        return false;
    }

    /**
     * CSP-safe image proxy: Matomo's admin CSP allows img-src 'self' only, so
     * marketplace artwork/screenshots are streamed through this action and
     * cached on disk. STRICTLY limited to the configured marketplace host —
     * this must never become an open proxy (SSRF).
     */
    public function image(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $src = \Piwik\Common::getRequestVar('src', '', 'string');
        $settings = $this->settings();
        $base = rtrim($settings['url'], '/');

        // Only images from the configured marketplace host, nothing else, and only once the instance is connected: no
        // request to the store before an admin has agreed to it (Matomo Marketplace rule, NoContactBeforeConnectTest).
        $consented = $settings['token'] !== '' || PublicCatalog::cached() !== null;   // connected, or the browse click
        if ($base === '' || ! $consented || strpos($src, $base.'/') !== 0) {
            http_response_code(404);
            return '';
        }

        $cacheDir = StaticContainer::get('path.tmp').'/cache/fwmc-images';
        if (!is_dir($cacheDir)) {
            @mkdir($cacheDir, 0755, true);
        }
        $cacheFile = $cacheDir.'/'.md5($src);
        $metaFile = $cacheFile.'.mime';

        // Matomo's internet features off: a picture is loaded by the browser, no click, so only a copy already here.
        if (! InternetFeatures::enabled() && ! file_exists($cacheFile)) {
            http_response_code(404);
            return '';
        }
        if (InternetFeatures::enabled() && (!file_exists($cacheFile) || (time() - (int) filemtime($cacheFile)) > 86400)) {
            try {
                $response = (new HttpTransportMatomo())->get($src, []);
                if ($response->status !== 200 || $response->body === '') {
                    throw new \RuntimeException('not fetchable');
                }
                $mime = $this->imageMime($response->body, $src);
                if ($mime === null) {
                    throw new \RuntimeException('not an image');
                }
                file_put_contents($cacheFile, $response->body);
                file_put_contents($metaFile, $mime);
            } catch (\Throwable $e) {
                if (!file_exists($cacheFile)) { // no stale copy either
                    http_response_code(404);
                    return '';
                }
                // stale copy exists — serve it
            }
        }

        \Piwik\Common::sendHeader('Content-Type: '.((string) @file_get_contents($metaFile) ?: 'application/octet-stream'));
        \Piwik\Common::sendHeader('Cache-Control: private, max-age=86400');
        // Opening the proxy URL directly (not as an <img>) must not execute script:
        // no inline/external JS, no MIME-sniffing into something executable.
        \Piwik\Common::sendHeader("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'");
        \Piwik\Common::sendHeader('X-Content-Type-Options: nosniff');

        return (string) file_get_contents($cacheFile);
    }

    /** Detect a safe image mime (svg by extension+sniff, raster via getimagesize). */
    private function imageMime(string $bytes, string $src): ?string
    {
        if (str_ends_with(parse_url($src, PHP_URL_PATH) ?? '', '.svg')) {
            // Serve as SVG only when it looks like one; svgz/scripts stay out.
            return (stripos(substr($bytes, 0, 300), '<svg') !== false) ? 'image/svg+xml' : null;
        }
        $info = @getimagesizefromstring($bytes);
        $allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

        return ($info !== false && in_array($info['mime'], $allowed, true)) ? $info['mime'] : null;
    }

    public function reportBug(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        return $this->jsonResult(function () {
            $this->requireVerifiedNonce();

            $slug = \Piwik\Common::getRequestVar('slug', '', 'string');
            // getRequestVar html-escapes free text (e.g. `<` becomes `&lt;`); undo that
            // before it's stored, or the bug report reads back garbled.
            $title = trim(\Piwik\Common::unsanitizeInputValue(\Piwik\Common::getRequestVar('title', '', 'string')));
            $description = trim(\Piwik\Common::unsanitizeInputValue(\Piwik\Common::getRequestVar('description', '', 'string')));

            if ($slug === '' || $title === '' || $description === '') {
                throw new \InvalidArgumentException('Title and description are required.');
            }

            $settings = $this->settings();
            $version = PluginOperations::installedVersionOf($slug);
            $data = $this->client($settings)->reportBug($slug, [
                'title' => mb_substr($title, 0, 120),
                'description' => mb_substr($description, 0, 5000),
                'plugin_version' => $version !== null ? mb_substr($version, 0, 32) : null,
                'matomo_version' => \Piwik\Version::VERSION,
                // Distro PHP builds (e.g. Debian sury) append suffixes that can exceed
                // the server's max:32 validation on this field — truncate defensively.
                'php_version' => mb_substr(PHP_VERSION, 0, 32),
            ]);

            return ['ok' => true, 'id' => (int) ($data['id'] ?? 0)];
        });
    }

    public function reportBugScreenshot(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        return $this->jsonResult(function () {
            $this->requireVerifiedNonce();

            $id = (int) \Piwik\Common::getRequestVar('id', 0, 'int');
            $imageBase64 = \Piwik\Common::getRequestVar('image_base64', '', 'string');
            $mime = \Piwik\Common::getRequestVar('mime', '', 'string');

            if ($id <= 0 || $imageBase64 === '') {
                throw new \InvalidArgumentException('Missing screenshot data.');
            }

            $settings = $this->settings();
            $data = $this->client($settings)->attachScreenshot($id, [
                'image_base64' => $imageBase64,
                'mime' => $mime,
            ]);

            return ['ok' => true, 'count' => (int) ($data['count'] ?? 0)];
        });
    }

    /** Shared JSON envelope: exceptions become {ok:false, error} — never a fatal. */
    private function jsonResult(callable $fn): string
    {
        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');

        try {
            $result = $fn();
        } catch (\Throwable $e) {
            $result = ['ok' => false, 'error' => $e->getMessage()];
        }

        return (string) json_encode($result);
    }

    /**
     * The check of install, update and "Switch now", which install code: the nonce is spent once it passes, as with
     * Nonce::checkNonce. A failed check refuses the action just the same, but leaves the admin on the screen with Matomo's
     * reason and the advice to reload, instead of Matomo's error page (an expired page, a proxy that drops the referrer).
     */
    private function passedSecurityCheck(): bool
    {
        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string');
        $error = Nonce::verifyNonceWithErrorMessage('FeinwerkMarketplaceConnector.action', $nonce);
        if ($error === '') {
            Nonce::discardNonce('FeinwerkMarketplaceConnector.action');

            return true;
        }

        if ($nonce !== '') {
            Nonce::discardNonce('FeinwerkMarketplaceConnector.action');   // like checkNonce: a failed attempt spends it
        }
        // Matomo's own sentence already says what failed and to reload; the connector only adds that nothing happened.
        $reason = trim((string) preg_replace('/\s+/', ' ', strip_tags($error)));
        if ($reason !== '' && ! preg_match('/[.!?]$/u', $reason)) {
            $reason .= '.';
        }
        $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_SecurityCheckFailed', [$reason]), Notification::CONTEXT_WARNING);

        return false;
    }

    /** Multi-request flow: verify WITHOUT discarding. */
    private function requireVerifiedNonce(): void
    {
        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string');
        // The error-message variant tells us WHICH check failed (token expiry vs
        // referrer vs origin) — this instance sits behind a proxy where origin
        // heuristics have failed before, so a precise message beats a generic one.
        $error = Nonce::verifyNonceWithErrorMessage('FeinwerkMarketplaceConnector.action', $nonce);
        if ($error !== '') {
            throw new \RuntimeException(
                'Security check failed: '.rtrim(trim(strip_tags($error)), '.').'. Reload the page and try again.'
            );
        }
    }

    /**
     * Matomo's own activation (CorePluginsAdmin activate, a GET link with its nonce, back to this page afterwards); the
     * screen appends &pluginName=. Empty when [General] enable_plugins_admin = 0, where Matomo refuses it.
     */
    private static function activateUrl(): string
    {
        try {
            if (! (bool) (\Piwik\Config::getInstance()->General['enable_plugins_admin'] ?? true)) {
                return '';
            }
        } catch (\Throwable $e) {
            // Matomo's default allows it.
        }

        return 'index.php?module=CorePluginsAdmin&action=activate&redirectTo=referrer&nonce='
            .urlencode(Nonce::getNonce(self::MATOMO_ACTIVATE_NONCE, 3600));
    }


    public function install(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        if (! $this->passedSecurityCheck()) {
            $this->backToScreen();
            return '';
        }

        $slug = \Piwik\Common::getRequestVar('slug', '', 'string');
        $version = \Piwik\Common::getRequestVar('version', '', 'string');
        // activate=0: on a large instance a plugin that adds log table columns is activated on the console, where the
        // ALTER TABLE cannot run into the web server's time limit (InstallForm).
        $activate = \Piwik\Common::getRequestVar('activate', '1', 'string') !== '0';

        $this->runInstall($slug, $version, $activate);

        // From the first-step card: the plugin's own first page (store `starter.landing`, read from the cached list, never
        // from the form), once the plugin is installed and switched on.
        if (\Piwik\Common::getRequestVar('fwmc_then', '', 'string', $_POST) === 'starter') {
            $landing = $this->marketplaceCache($this->settings())->cached()->starter;
            $landing = is_array($landing) && ($landing['plugin'] ?? null) === $slug ? ($landing['landing'] ?? null) : null;
            if (is_array($landing) && PluginOperations::installedVersionOf($slug) !== null
                && \Piwik\Plugin\Manager::getInstance()->isPluginActivated($slug)) {
                $this->redirectToIndex($landing['module'], $landing['action']);

                return '';
            }
        }

        $this->backToScreen();
        return '';
    }

    public function update(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        if (! $this->passedSecurityCheck()) {
            $this->backToScreen();
            return '';
        }

        $slug = \Piwik\Common::getRequestVar('slug', '', 'string');
        $version = \Piwik\Common::getRequestVar('version', '', 'string');

        $this->runInstall($slug, $version, null);

        $this->backToScreen();
        return '';
    }

    /**
     * Connect button: remember a fresh state and PKCE verifier, then send the admin to the store's /connect page
     * (see Core/ConnectFlow). An invalid nonce just returns to the screen, like Refresh.
     */
    public function connect(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string');
        if (! Nonce::verifyNonce('FeinwerkMarketplaceConnector.action', $nonce)) {
            $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index');

            return '';
        }

        $pending = ConnectFlow::begin(time());
        // From a plugin's window on a Matomo that is not connected yet: after the return its window opens again, with
        // "Try it free" the trial starts first (connectReturn). Kept in the stored state, bound to it; nothing from the
        // return address is trusted.
        $intent = \Piwik\Common::getRequestVar('intent', '', 'string', $_POST);
        $plugin = \Piwik\Common::getRequestVar('plugin', '', 'string', $_POST);
        if (in_array($intent, ['trial', 'open'], true) && $this->isSlug($plugin)) {
            $pending['then'] = ['intent' => $intent, 'plugin' => $plugin];
        }
        ConnectState::put($pending);

        $base = \Piwik\Url::getCurrentUrlWithoutFileName();
        $returnUrl = $base.'index.php?module=FeinwerkMarketplaceConnector&action=connectReturn';
        $siteUrl = \Piwik\SettingsPiwik::getPiwikUrl() ?: $base;

        $source = ConnectSource::of(__DIR__, InstalledMarketplacePlugins::isDevCheckout($this->pluginName));
        \Piwik\Url::redirectToUrl(ConnectFlow::authorizeUrl(MarketplaceClientFactory::url(), $pending, $returnUrl, $siteUrl, $this->adminLang(), $source, $pending['then'] ?? null, MatomoMajor::of(Version::VERSION)));

        return '';
    }

    /**
     * The store sends the admin back here with a one-time code (or error=access_denied). The state must be the one
     * this Matomo started; the code plus the verifier buys the instance token, which is stored like a typed-in one.
     */
    public function connectReturn(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $state = \Piwik\Common::getRequestVar('state', '', 'string');
        $code = \Piwik\Common::getRequestVar('code', '', 'string');
        $now = time();
        $pending = ConnectState::takeIf(
            fn (?array $stored): bool => ConnectFlow::accepts($stored, $state, $now),
            fn (?array $stored): bool => ConnectFlow::stale($stored, $now)
        );
        $then = is_array($pending['then'] ?? null) ? $pending['then'] : [];
        $thenSlug = $this->isSlug((string) ($then['plugin'] ?? '')) ? (string) $then['plugin'] : '';
        // The plugin the admin wanted, also after a cancelled or failed connection.
        $open = $thenSlug !== '' ? ['fwmc_open' => $thenSlug] : [];

        if ($pending === null) {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_ConnectExpired'), Notification::CONTEXT_WARNING);
        } elseif ($code === '') {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_ConnectCancelled'), Notification::CONTEXT_INFO);
        } else {
            try {
                $result = MarketplaceClientFactory::make(MarketplaceClientFactory::url(), '')
                    ->exchangeConnectCode($code, $pending['verifier']);

                $systemSettings = StaticContainer::get(SystemSettings::class);
                $systemSettings->instanceToken->setValue($result['token']);
                $systemSettings->save();

                $settings = $this->settings();
                $this->marketplaceCache($settings)->refresh(); // never throws
                (new PluginDetailCache($this->client($settings), new OptionCacheStore()))->invalidateAll(); // never throws

                $done = Piwik::translate('FeinwerkMarketplaceConnector_ConnectDone', $result['label'] ?? '?');
                if (($then['intent'] ?? null) === 'trial' && $thenSlug !== ''
                    && (! MatomoForWordPress::detected() || WordPressMode::isAvailable($thenSlug))) {
                    // The trial starts now; its window opens with the install button: an install keeps its nonce
                    // (it installs code), and this return has none. In WordPress only when WordPress could install it.
                    $slug = $thenSlug;
                    $refusal = MatomoForWordPress::detected() ? WordPressMode::refusal($slug) : null;
                    [$sentence, $context] = $refusal !== null ? [$refusal, Notification::CONTEXT_WARNING] : $this->beginTrial($settings, $slug, true);
                    $this->notify($done.' '.$sentence, $context === Notification::CONTEXT_SUCCESS ? Notification::CONTEXT_SUCCESS : Notification::CONTEXT_WARNING);
                } else {
                    if ($thenSlug === '') {
                        StarterCard::begin(); // the first-step card on Discover (store `starter`)
                    }
                    $this->notify($done, Notification::CONTEXT_SUCCESS);
                }
            } catch (\Throwable $e) {
                $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_ConnectFailed', $e->getMessage()), Notification::CONTEXT_ERROR);
            }
        }

        $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index', null, null, null, $open);

        return '';
    }

    /**
     * "Try it free": starts the free trial of a paid plugin the store offers one for, then
     * installs and activates it in the same click. It installs code, so the page nonce is spent like an install's.
     * One notice says both. Only for a connected Matomo and a plugin the cached list offers a trial for.
     */
    public function startTrial(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        if (! $this->passedSecurityCheck()) {
            $this->backToScreen();

            return '';
        }

        $slug = \Piwik\Common::getRequestVar('slug', '', 'string', $_POST);
        $settings = $this->settings();
        // In Matomo for WordPress only for the plugins that install through WordPress (WordPress mode).
        $possible = $this->isSlug($slug) && $settings['token'] !== '' && (! MatomoForWordPress::detected() || WordPressMode::isAvailable($slug));
        $row = $possible ? $this->listedRow($slug, $this->marketplaceCache($settings)->cached()) : null;
        if ($row !== null && ! $row->trialAvailable) {
            // The button came from a newer or an older answer than the stored list: ask once more, then say why not.
            $list = $this->refreshLists($settings);
            $row = $this->listedRow($slug, $list);
            if ($row === null || ! $row->trialAvailable) {
                [$message, $notice] = match ($list->errorKind) {
                    CachedPlugins::ERROR_AUTH => [Piwik::translate('FeinwerkMarketplaceConnector_AuthErrorNote'), self::RESULT_NOTICE_CONNECT],
                    CachedPlugins::ERROR_OFFLINE => [Piwik::translate('FeinwerkMarketplaceConnector_Offline'), self::RESULT_NOTICE],
                    default => [Piwik::translate('FeinwerkMarketplaceConnector_TrialRefused', [$this->displayName($slug)]), self::RESULT_NOTICE],
                };
                $this->notify($message, Notification::CONTEXT_WARNING, $notice);
                $this->backToScreen($slug);

                return '';
            }
        }
        if ($row === null) {
            $this->backToScreen();

            return '';
        }

        // WordPress mode: what would stop WordPress's installer is said before the one-time trial is spent.
        $refusal = MatomoForWordPress::detected() && $row->installedVersion === null ? WordPressMode::refusal($slug) : null;
        if ($refusal !== null) {
            $this->notify($refusal, Notification::CONTEXT_WARNING);
            $this->backToScreen($slug);

            return '';
        }
        // Two builds are installed only by their own click: the trial starts, the window offers the install. A beta, which
        // is labelled there, and a build with a database change: its install button shows what changes first and leaves
        // the activation to the console on a large instance (InstallForm).
        $ownClick = $row->beta || $row->dbChange !== null;
        [$sentence, $context, $notice] = $this->beginTrial($settings, $slug, $ownClick && $row->installedVersion === null);
        if ($context !== Notification::CONTEXT_SUCCESS || $row->installedVersion !== null || $row->latestVersion === null || $ownClick) {
            $this->notify($sentence, $context, $notice);
            $this->backToScreen($slug);

            return '';
        }

        $result = $this->installOne($slug, $row->latestVersion, true);
        $this->noteWordPressInstall($result);
        switch ($result['kind']) {
            case 'activate':
                $this->notify($sentence, Notification::CONTEXT_SUCCESS);
                $this->notifyActivateOnConsole($result['installed']);
                break;
            case 'db':
                $this->notify($sentence, Notification::CONTEXT_SUCCESS);
                $this->notifyDbUpdateRequired($result['installed']);
                break;
            default:
                $this->notify($sentence.' '.$result['message'], $result['kind'] === 'done' ? Notification::CONTEXT_SUCCESS : Notification::CONTEXT_WARNING);
        }
        $this->backToScreen($slug);

        return '';
    }

    /** The plugin's row of the screen from that list; null when the list does not name it. */
    private function listedRow(string $slug, CachedPlugins $list): ?PluginStatusRow
    {
        foreach (PluginOperations::rows($list, $this->adminLang()) as $row) {
            if ($row->slug === $slug) {
                return $row;
            }
        }

        return null;
    }

    /**
     * Asks the store for the trial and refreshes the list. Returns the sentence for the admin, its notice context and
     * the notice's id (the one with the Connect button when the store rejects the instance token).
     *
     * @param  array{url: string, token: string}  $settings
     * @return array{0: string, 1: string, 2: string}
     */
    private function beginTrial(array $settings, string $slug, bool $installNext): array
    {
        $name = $this->displayName($slug);
        try {
            $trial = $this->client($settings)->startTrial($slug, $this->adminLang());
            $this->refreshLists($settings);
            $day = fn (string $time): string => Date::factory(substr($time, 0, 10))->getLocalized(Date::DATE_FORMAT_SHORT);
            // The window opens with this notice and says itself until when a new account's address has to be confirmed.
            $sentence = Piwik::translate($installNext ? 'FeinwerkMarketplaceConnector_TrialStartedInstallNow' : 'FeinwerkMarketplaceConnector_TrialStarted', [$name, $day($trial['ends_at'])]);

            return [$sentence, Notification::CONTEXT_SUCCESS, self::RESULT_NOTICE];
        } catch (MarketplaceTrialRefusedException $e) {
            $sentence = Piwik::translate('FeinwerkMarketplaceConnector_TrialRefused', [$name]);

            return [$e->storeMessage !== '' ? $sentence.' '.$e->storeMessage : $sentence, Notification::CONTEXT_WARNING, self::RESULT_NOTICE];
        } catch (MarketplaceUnreachableException $e) {
            return [Piwik::translate('FeinwerkMarketplaceConnector_Offline'), Notification::CONTEXT_WARNING, self::RESULT_NOTICE];
        } catch (MarketplaceAuthException $e) {
            return [Piwik::translate('FeinwerkMarketplaceConnector_AuthErrorNote'), Notification::CONTEXT_WARNING, self::RESULT_NOTICE_CONNECT];
        } catch (\Throwable $e) {
            return [Piwik::translate('FeinwerkMarketplaceConnector_LicensingFailed', [$name, $e->getMessage()]), Notification::CONTEXT_ERROR, self::RESULT_NOTICE];
        }
    }

    /**
     * "Use an existing license": the store assigns a free seat of the account's license to this instance. Degrades to
     * the screen like connect(): an invalid nonce or slug just returns without a request.
     */
    public function claimLicense(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $slug = $this->licensingSlug();
        if ($slug === null) {
            $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index');

            return '';
        }

        try {
            $settings = $this->settings();
            $result = $this->client($settings)->claimLicense($slug)['result'];
            $this->refreshLists($settings);

            if ($result === 'assigned') {
                $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_ClaimDone', [$this->displayName($slug)]), Notification::CONTEXT_SUCCESS);
            } elseif ($result === 'covered_as_test') {
                $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_ClaimCoveredAsTest', [$this->displayName($slug)]), Notification::CONTEXT_INFO);
            } else {
                $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_ClaimAlreadyLicensed', [$this->displayName($slug)]), Notification::CONTEXT_INFO);
            }
        } catch (\Throwable $e) {
            $this->notifyLicensingRefusal($e, $slug);
        }

        $this->backToScreen($slug);

        return '';
    }

    /**
     * "Buy a license": the store makes a one-time buy page for this plugin and instance; the browser goes there only
     * when the address is a buy page of the store this connector talks to.
     */
    public function buy(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $slug = $this->licensingSlug();
        if ($slug === null) {
            $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index');

            return '';
        }

        try {
            $returnUrl = \Piwik\Url::getCurrentUrlWithoutFileName().'index.php?'
                .http_build_query(['module' => 'FeinwerkMarketplaceConnector', 'action' => 'buyReturn', 'slug' => $slug]);
            // A plan card of the window sends its plan: straight to that plan's checkout. Anything but a
            // positive id of at most ten digits is dropped, and the store shows its plan choice.
            $planInput = \Piwik\Common::getRequestVar('plan', '', 'string');
            $plan = preg_match('/^[1-9][0-9]{0,9}$/', $planInput) === 1 && (int) $planInput <= 2147483647 ? (int) $planInput : null;
            $client = $this->client($this->settings());
            try {
                $url = $client->createPurchaseIntent($slug, $returnUrl, $this->adminLang(), $plan);
            } catch (MarketplaceRefusedException $e) {
                // A plan the store sells no more (a window open for long): its plan choice instead.
                if ($plan === null || $e->refusal !== 'invalid_plan') {
                    throw $e;
                }
                $plan = null;
                $url = $client->createPurchaseIntent($slug, $returnUrl, $this->adminLang());
            }

            if (PurchaseLink::isOnStore($url, MarketplaceClientFactory::url(), $plan)) {
                \Piwik\Url::redirectToUrl($url);

                return '';
            }

            $this->notify(
                Piwik::translate('FeinwerkMarketplaceConnector_LicensingFailed', [$this->displayName($slug), 'the store answered with an unexpected address']),
                Notification::CONTEXT_ERROR
            );
        } catch (\Throwable $e) {
            $this->notifyLicensingRefusal($e, $slug);
        }

        $this->backToScreen($slug);

        return '';
    }

    /**
     * The store sends the admin back here after the purchase. No nonce: it only refreshes the list and shows a notice
     * (idempotent), and the store cannot know a Matomo nonce.
     */
    public function buyReturn(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $slug = \Piwik\Common::getRequestVar('slug', '', 'string');
        if (! $this->isSlug($slug)) {
            $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index');

            return '';
        }
        if (! PluginOperations::connected()) {   // nothing goes to the store before the instance is connected
            $this->backToScreen($slug);

            return '';
        }

        $ready = false;
        foreach ($this->refreshLists($this->settings())->plugins as $plugin) {
            if (is_array($plugin) && ($plugin['slug'] ?? null) === $slug) {
                $ready = empty($plugin['needs_license']) || ! empty($plugin['license']);
            }
        }

        $this->notify(
            Piwik::translate($ready ? 'FeinwerkMarketplaceConnector_BuyReturnReady' : 'FeinwerkMarketplaceConnector_BuyReturnPending', [$this->displayName($slug)]),
            $ready ? Notification::CONTEXT_SUCCESS : Notification::CONTEXT_INFO
        );
        $this->backToScreen($slug);

        return '';
    }

    /** The slug of a claim or buy request, or null when the nonce is invalid or the slug malformed (nothing is sent then). */
    private function licensingSlug(): ?string
    {
        $nonce = \Piwik\Common::getRequestVar('nonce', '', 'string');
        $slug = \Piwik\Common::getRequestVar('slug', '', 'string');

        return Nonce::verifyNonce('FeinwerkMarketplaceConnector.action', $nonce) && $this->isSlug($slug) ? $slug : null;
    }

    private function isSlug(string $slug): bool
    {
        return preg_match('/^[A-Za-z][A-Za-z0-9_]{0,99}$/', $slug) === 1;
    }

    /**
     * Back to the screen as the admin left it: the forms (InstallForm, LicenseActions, Refresh) send the tab as fwmc_tab
     * and, from a plugin window, its plugin as fwmc_return_open. $open opens that plugin's window in any case (license
     * claimed, back from the store). index() opens only a listed plugin. Read from the POST body only: the action URLs
     * are built with linkTo() from the current address, which after a return carries fwmc_tab itself.
     */
    private function backToScreen(?string $open = null): void
    {
        $parameters = [];
        $returnOpen = \Piwik\Common::getRequestVar('fwmc_return_open', '', 'string', $_POST);
        $open ??= $this->isSlug($returnOpen) ? $returnOpen : null;
        if ($open !== null) {
            $parameters['fwmc_open'] = $open;
        }
        // Back to the menu entry of the tab the form was sent from (5.1.0: one action per tab).
        $action = self::TABS[\Piwik\Common::getRequestVar('fwmc_tab', '', 'string', $_POST)] ?? 'index';

        if ($this->throughWordPress) {
            // Matomo for WordPress installs the new plugin's tables on a wp-admin page only (WordPressMode::backUrl).
            $target = \Piwik\Url::getCurrentUrlWithoutQueryString().'?'.http_build_query(['module' => 'FeinwerkMarketplaceConnector', 'action' => $action,
                'idSite' => max(1, (int) \Piwik\Common::getRequestVar('idSite', 1, 'int')), 'period' => 'day', 'date' => 'yesterday'] + $parameters);
            \Piwik\Url::redirectToUrl(WordPressMode::backUrl($target));

            return;
        }

        $this->redirectToIndex('FeinwerkMarketplaceConnector', $action, null, null, null, $parameters);
    }

    /** Re-reads the plugin list and, when the store answered, drops the outdated plugin window answers. Never throws. */
    private function refreshLists(array $settings): CachedPlugins
    {
        $refreshed = $this->marketplaceCache($settings)->refresh();
        if ($refreshed->error === null) {
            (new PluginDetailCache($this->client($settings), new OptionCacheStore()))->invalidateAll();
            Licensing::sync($refreshed->plugins); // trial ends, and the event for the paid plugins
        }

        return $refreshed;
    }

    /** The one place that turns a refused or failed claim/buy into a notice. */
    private function notifyLicensingRefusal(\Throwable $e, string $slug): void
    {
        $name = $this->displayName($slug);

        if ($e instanceof MarketplaceRefusedException) {
            $known = [
                'no_free_seat' => ['FeinwerkMarketplaceConnector_ClaimNoFreeSeat', Notification::CONTEXT_WARNING],
                'no_license' => ['FeinwerkMarketplaceConnector_ClaimNoLicense', Notification::CONTEXT_WARNING],
                'not_for_sale' => ['FeinwerkMarketplaceConnector_BuyNotForSale', Notification::CONTEXT_WARNING],
                'no_account' => ['FeinwerkMarketplaceConnector_BuyNoAccount', Notification::CONTEXT_WARNING],
            ][$e->refusal] ?? null;
            if ($known !== null) {
                // BuyNoAccount names no plugin, so it is translated without arguments; it offers the Connect button.
                $this->notify(Piwik::translate($known[0], $e->refusal === 'no_account' ? [] : [$name]), $known[1],
                    $e->refusal === 'no_account' ? self::RESULT_NOTICE_CONNECT : self::RESULT_NOTICE);

                return;
            }
        } elseif ($e instanceof MarketplaceFeatureMissingException) {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_LicensingUnavailable'), Notification::CONTEXT_INFO);

            return;
        } elseif ($e instanceof MarketplaceUnreachableException) {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_Offline'), Notification::CONTEXT_WARNING);

            return;
        } elseif ($e instanceof MarketplaceAuthException) {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_AuthErrorNote'), Notification::CONTEXT_WARNING, self::RESULT_NOTICE_CONNECT);

            return;
        }

        $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_LicensingFailed', [$name, $e->getMessage()]), Notification::CONTEXT_ERROR);
    }

    /** The website of this page, else the one Matomo opens for the user (a link from a mail names none). Never throws. */
    private static function website(): int
    {
        $idSite = (int) \Piwik\Common::getRequestVar('idSite', 0, 'int');
        if ($idSite > 0) {
            return $idSite;
        }
        try {
            return max(1, (int) (new \Piwik\Plugins\UsersManager\UserPreferences())->getDefaultWebsiteId());
        } catch (\Throwable $e) {
            return 1;
        }
    }

    /** The current user's Matomo language code ("de", "fr", "en" ...); "en" when it cannot be read. Never throws. */
    public static function userLanguage(): string
    {
        try {
            return (string) StaticContainer::get(\Piwik\Translation\Translator::class)->getCurrentLanguage();
        } catch (\Throwable $e) {
            return 'en';
        }
    }

    /** "de" for German admins, else "en": the language of the store pages this Matomo links to. */
    private function adminLang(): string
    {
        return str_starts_with((string) \Piwik\Plugins\LanguagesManager\LanguagesManager::getLanguageCodeForCurrentUser(), 'de') ? 'de' : 'en';
    }

    public function switchNow(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        if ($this->passedSecurityCheck() && ! MatomoForWordPress::detected()) {
            UpgradeSwapper::run();
        }

        $this->redirectToIndex('FeinwerkMarketplaceConnector', 'index');
        return '';
    }

    /**
     * Shown instead of Matomo's browser run of the database update on a large instance
     * (FeinwerkMarketplaceConnector::keepUpdatesOutOfTheBrowser): the console command and "Check again". Reached only
     * through that handler, also without login (Matomo's update page needs none): then only the command and the hint.
     */
    public function consoleUpdate(): string
    {
        if (FeinwerkMarketplaceConnector::$stoppedUpdate === null) {
            \Piwik\Url::redirectToUrl('index.php');

            return '';
        }

        $page = ConsoleUpdatePage::variables();
        try {
            $view = new \Piwik\View('@FeinwerkMarketplaceConnector/consoleUpdate');
            foreach ($page as $name => $value) {
                $view->$name = $value;
            }
            $view->browserRunUrl = ConsoleUpdatePage::BROWSER_RUN_URL;
            // What Matomo's own update layout reads (logo, favicon).
            $this->addCustomLogoInfo($view);
            $logo = new \Piwik\Plugins\CoreAdminHome\CustomLogo();
            $view->logoHeader = $logo->getHeaderLogoUrl();
            $view->logoLarge = $logo->getLogoUrl();
            $view->logoSVG = $logo->getSVGLogoUrl();
            $view->hasSVGLogo = $logo->hasSVGLogo();

            return $view->render();
        } catch (\Throwable $e) {
            return ConsoleUpdatePage::plain($page);
        }
    }

    /** $activate: true activates, false leaves it for the console, null keeps it on or off as it was (an update). */
    private function runInstall(string $slug, string $version, ?bool $activate = true): void
    {
        $result = $this->installOne($slug, $version, $activate);
        $this->noteWordPressInstall($result);
        switch ($result['kind']) {
            case 'activate':
                $this->notifyActivateOnConsole($result['installed']);
                break;
            case 'db':
                $this->notifyDbUpdateRequired($result['installed']);
                break;
            default:
                $contexts = ['done' => Notification::CONTEXT_SUCCESS, 'dev' => Notification::CONTEXT_WARNING, 'wordpress' => Notification::CONTEXT_WARNING];
                $this->notify($result['message'], $contexts[$result['kind']] ?? Notification::CONTEXT_ERROR);
        }
    }

    /**
     * Which plugins install through WordPress here (`available`), which never run there (`never`: Auth SAML, the login
     * belongs to WordPress) and which have no way into WordPress yet (`notYet`: paid ones, and free ones the store's
     * `matomo_marketplace` says are not listed there): the labels on the screen (before, they all said "Install
     * in WordPress").
     *
     * @param  list<array<mixed>>  $plugins
     * @return array{available: list<string>, never: list<string>, notYet: list<string>}
     */
    private function wordpressLists(array $plugins): array
    {
        $available = WordPressMode::availableSlugs($plugins);
        $never = [];
        $notYet = [];
        foreach ($plugins as $plugin) {
            $slug = is_array($plugin) && is_string($plugin['slug'] ?? null) ? $plugin['slug'] : null;
            if ($slug === null || in_array($slug, $available, true)) {
                continue;
            }
            if ($slug === 'FeinwerkAuthSaml') {
                $never[] = $slug;
            } elseif (is_bool($plugin['matomo_marketplace'] ?? null) && ($plugin['tier'] ?? 'free') === 'free') {
                // Store field `matomo_marketplace`: a free plugin listed there comes from Matomo Marketplace for WordPress.
                if (! $plugin['matomo_marketplace']) {
                    $notYet[] = $slug;
                }
            } elseif (($plugin['tier'] ?? 'free') !== 'free') {
                $notYet[] = $slug;   // paid: never on the Matomo Marketplace; also the fallback for stores without the field
            }
        }

        return ['available' => $available, 'never' => $never, 'notYet' => $notYet];
    }

    /** Set after an install through WordPress: the way back leads through wp-admin (backToScreen). */
    private bool $throughWordPress = false;

    /** @param array{kind: string} $result */
    private function noteWordPressInstall(array $result): void
    {
        $this->throughWordPress = $this->throughWordPress || ($result['kind'] === 'done' && MatomoForWordPress::detected());
    }

    /** Downloads and installs one plugin, the shared core of a click and a batch step (PluginOperations). Never throws. */
    private function installOne(string $slug, string $version, ?bool $activate): array
    {
        return (new PluginOperations())->installOne($slug, $version, $activate);
    }

    /**
     * One plugin of "update several at once" (Manage and Aufgaben tabs): the browser sends them one
     * after the other, so no single request has to outlast several downloads and installs (the Bad Gateway lesson), and a
     * failed one does not stop the rest. JSON {ok, message, stop}; the results are kept in option
     * fwmc.batch for batchFinish(). Its own nonce, verified WITHOUT discard for every step and spent by batchFinish().
     * Once an update leaves a database update pending, Matomo sends every further request to its update page, so the
     * step answers stop: the rest ("rest", the slugs still to come) waits for the database update. The summary notice is
     * raised after every step, because the finish request may land on Matomo's update page as well.
     */
    public function batchUpdate(): string
    {
        Piwik::checkUserHasSuperUserAccess();
        \Piwik\Common::sendHeader('Content-Type: application/json; charset=utf-8');

        $post = fn (string $name) => trim(\Piwik\Common::getRequestVar($name, '', 'string', $_POST));
        if (! Nonce::verifyNonce(self::BATCH_NONCE, $post('nonce'))) {
            // The browser stops at once and asks to reload (an expired page used to fail silently).
            return (string) json_encode(['ok' => false, 'expired' => true, 'message' => Piwik::translate('FeinwerkMarketplaceConnector_BatchExpired')]);
        }
        $slug = $post('slug');
        $version = $post('version');
        // Already at that version (the page showed an older state): done, not "cannot be updated this way".
        $current = $this->isSlug($slug) && $slug !== $this->pluginName ? $this->alreadyInstalled($slug, $version) : null;
        if ($current === null && ! $this->batchCandidate($slug, $version)) {
            return (string) json_encode(['ok' => false, 'message' => Piwik::translate('FeinwerkMarketplaceConnector_BatchInvalid')]);
        }

        $batch = $post('first') === '1' ? self::emptyBatch() : self::batchState();
        $before = $this->pendingComponents();
        $result = $current ?? $this->installOne($slug, $version, null);   // an update leaves the plugin switched on or off as it was
        $added = array_diff($this->pendingComponents(), $before);
        // Only while Matomo runs updates in the browser does CoreUpdater::dispatch send every further request to its update
        // page; with enable_auto_update = 0 it returns early and the batch goes on.
        $stop = $added !== [] && \Piwik\SettingsPiwik::isAutoUpdateEnabled();
        $batch['results'][$slug] = ['kind' => $result['kind'], 'installed' => $result['installed'], 'version' => $version, 'message' => $result['message']];
        if ($stop) {
            $batch['held'] = array_values(array_unique(array_merge($batch['held'], $this->slugList($post('rest')))));
        }
        \Piwik\Option::set(self::BATCH_OPTION, (string) json_encode($batch));
        $this->notifyBatch($batch);

        return (string) json_encode(['ok' => in_array($result['kind'], ['done', 'db', 'activate'], true), 'message' => $result['message'], 'stop' => $stop]);
    }

    /**
     * The end of "update several at once": one summary notice, then back to the tab it was started from. The browser
     * adds what the server cannot know: a step without an answer and the plugins it did not start after it.
     */
    public function batchFinish(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $post = fn (string $name) => trim(\Piwik\Common::getRequestVar($name, '', 'string', $_POST));
        if (Nonce::verifyNonce(self::BATCH_NONCE, $post('nonce'))) {
            Nonce::discardNonce(self::BATCH_NONCE);
            $batch = self::batchState();
            $batch['held'] = array_values(array_unique(array_merge($batch['held'], $this->slugList($post('held')))));
            $batch['noAnswer'] = $this->slugList($post('no_answer'));
            $batch['notStarted'] = $this->slugList($post('not_started'));
            $this->notifyBatch($batch);
            \Piwik\Option::delete(self::BATCH_OPTION);
        } else {
            $this->notify(Piwik::translate('FeinwerkMarketplaceConnector_BatchExpired'), Notification::CONTEXT_WARNING);
        }
        $this->backToScreen();

        return '';
    }

    private function alreadyInstalled(string $slug, string $version): ?array
    {
        return PluginOperations::alreadyInstalled($slug, $version);
    }

    /**
     * Only what the admin could also update with a click: an installed plugin whose update is offered at exactly this
     * version, not a development checkout, not switching, licensed, not the connector itself (checked here,
     * not only in the browser).
     */
    private function batchCandidate(string $slug, string $version): bool
    {
        if (! $this->isSlug($slug) || $slug === $this->pluginName || $version === '' || MatomoForWordPress::detected()) {
            return false;
        }
        foreach (PendingUpdates::rows() as $row) {
            if ($row->slug === $slug) {
                // A beta only by its own click, never with several at once.
                return $row->latestVersion === $version && ! $row->beta && ! ($row->needsLicense && $row->license === null);
            }
        }

        return false;
    }

    /** @return list<string> the components Matomo has a database update pending for; empty on any error */
    private function pendingComponents(): array
    {
        return PluginOperations::pendingComponents();
    }

    /** @return list<string> the plugin names of a comma list (anything else is dropped) */
    private function slugList(string $list): array
    {
        return array_values(array_unique(array_filter(explode(',', $list), fn ($s) => $this->isSlug($s))));
    }

    /** @return array{results: array<string, array<string, string>>, held: list<string>, noAnswer: list<string>, notStarted: list<string>} */
    private static function emptyBatch(): array
    {
        return ['results' => [], 'held' => [], 'noAnswer' => [], 'notStarted' => []];
    }

    /** @return array{results: array<string, array<string, string>>, held: list<string>, noAnswer: list<string>, notStarted: list<string>} */
    private static function batchState(): array
    {
        $batch = json_decode((string) \Piwik\Option::get(self::BATCH_OPTION), true);

        return is_array($batch) ? array_merge(self::emptyBatch(), array_intersect_key($batch, self::emptyBatch())) : self::emptyBatch();
    }

    /** @param  array{results: array<string, array<string, string>>, held: list<string>, noAnswer: list<string>, notStarted: list<string>}  $batch */
    private function notifyBatch(array $batch): void
    {
        $done = [];
        $failed = [];
        $dbPlugin = null;
        foreach ((array) $batch['results'] as $slug => $result) {
            if (in_array($result['kind'] ?? '', ['done', 'db', 'activate'], true)) {
                $done[] = $this->displayName((string) $slug).' '.(string) ($result['version'] ?? '');
                if (($result['kind'] ?? '') === 'db') {
                    $dbPlugin = (string) ($result['installed'] ?? $slug);
                }
                if (($result['kind'] ?? '') === 'activate') {
                    $this->notifyActivateOnConsole((string) ($result['installed'] ?? $slug));
                }
            } else {
                $failed[] = (string) ($result['message'] ?? $slug);
            }
        }
        $names = fn (array $slugs) => implode(', ', array_map(fn ($s) => $this->displayName((string) $s), $slugs));
        $parts = [];
        if ($done !== []) {
            $parts[] = Piwik::translate('FeinwerkMarketplaceConnector_BatchDone', [implode(', ', $done)]);
        }
        if ($failed !== []) {
            $parts[] = Piwik::translate('FeinwerkMarketplaceConnector_BatchFailed', [implode(' ', $failed)]);
        }
        if ($batch['noAnswer'] !== []) {
            $parts[] = Piwik::translate('FeinwerkMarketplaceConnector_BatchNoAnswer', [$names($batch['noAnswer'])]);
        }
        if ($batch['held'] !== []) {
            $parts[] = Piwik::translate('FeinwerkMarketplaceConnector_BatchHeld', [$names($batch['held'])]);
        }
        if ($batch['notStarted'] !== []) {
            $parts[] = Piwik::translate('FeinwerkMarketplaceConnector_BatchNotStarted', [$names($batch['notStarted'])]);
        }
        $allWell = $failed === [] && $batch['noAnswer'] === [] && $batch['held'] === [] && $batch['notStarted'] === [];
        if ($parts !== []) {
            $this->notify(implode(' ', $parts), $allWell ? Notification::CONTEXT_SUCCESS : Notification::CONTEXT_WARNING);
        }
        if ($dbPlugin !== null) {
            $this->notifyDbUpdateRequired($dbPlugin);
        }
    }

    private function displayName(string $slug): string
    {
        return PluginOperations::displayName($slug);
    }

    /** Whether a pending Feinwerk update changes raw data tables; in doubt yes. */
    private static function heavyUpdatePending(): bool
    {
        try {
            return FeinwerkMarketplaceConnector::heavyComponents(PluginOperations::componentUpdates()) !== [];
        } catch (\Throwable $e) {
            return true;
        }
    }

    /**
     * Persistent (must be dismissed) so it survives the CoreUpdater detour and
     * hands the user a way back to this screen wherever they land.
     */
    private function notifyDbUpdateRequired(string $installed): void
    {
        $safe = htmlspecialchars($this->displayName($installed), ENT_QUOTES, 'UTF-8');
        $backUrl = 'index.php?module=FeinwerkMarketplaceConnector&action=index';
        $command = '<code>'.htmlspecialchars(ConsoleCommand::of('core:update'), ENT_QUOTES, 'UTF-8').'</code>';
        // No updates in the browser, or a large instance with a change of raw data tables pending: the database update
        // belongs on the console. A small update of a plugin's own tables runs in the browser, as the dialog said.
        $console = ! \Piwik\SettingsPiwik::isAutoUpdateEnabled() || (InstanceSizeProbe::measure()['large'] && self::heavyUpdatePending());

        $notification = new Notification(
            Piwik::translate($console ? 'FeinwerkMarketplaceConnector_DbUpdateConsole' : 'FeinwerkMarketplaceConnector_DbUpdateBrowser', [$safe, $command])
            .' <a href="'.$backUrl.'">'.htmlspecialchars(Piwik::translate('FeinwerkMarketplaceConnector_OpenScreen'), ENT_QUOTES, 'UTF-8').'</a>'
        );
        $notification->context = Notification::CONTEXT_WARNING;
        $notification->type = Notification::TYPE_PERSISTENT;
        $notification->raw = true;
        NotificationManager::notify(FeinwerkMarketplaceConnector::NOTICE_DB_UPDATE, $notification);
    }

    /** Size of this Matomo and its console command for the warning before an install (InstallForm). */
    private static function instanceInfo(): array
    {
        $info = InstanceSizeProbe::measure() + [
            'console' => ConsoleCommand::of(''),
            'visitsLabel' => null,
        ];
        try {
            // In the admin's language; the page itself carries no locale the browser could use.
            if ($info['visits'] !== null) {
                $info['visitsLabel'] = \Piwik\NumberFormatter::getInstance()->formatNumber($info['visits']);
            }
        } catch (\Throwable $e) {
        }

        return $info;
    }

    /** Installed without activation (large instance, new log table columns): activate it on the console. */
    private function notifyActivateOnConsole(string $installed): void
    {
        $notification = new Notification(Piwik::translate('FeinwerkMarketplaceConnector_ActivateOnConsole', [
            htmlspecialchars($this->displayName($installed), ENT_QUOTES, 'UTF-8'),
            '<code>'.htmlspecialchars(ConsoleCommand::of('plugin:activate '.$installed), ENT_QUOTES, 'UTF-8').'</code>',
        ]));
        $notification->context = Notification::CONTEXT_WARNING;
        $notification->type = Notification::TYPE_PERSISTENT;
        $notification->raw = true;
        // One notice per plugin: FeinwerkMarketplaceConnector::clearDoneConsoleNotices() reads the plugin from the id.
        NotificationManager::notify(FeinwerkMarketplaceConnector::NOTICE_ACTIVATE.'_'.$installed, $notification);
    }

    private function notify(string $message, string $context, string $id = self::RESULT_NOTICE): void
    {
        $notification = new Notification($message);
        $notification->context = $context;
        $notification->type = Notification::TYPE_TRANSIENT;
        NotificationManager::notify($id, $notification);
    }

    /**
     * The result of the last action, for the plugin window the screen reopens. Since 5.9.0 the window waits until Matomo
     * placed the page's notices, so they stayed behind it and a refused purchase looked like nothing happened.
     * Taken out of Matomo's queue, so it shows
     * once, inside the window: {context, message (plain text), connect (offer the Connect button)}. Null without one.
     *
     * @return array{context: string, message: string, connect: bool}|null
     */
    private function takeResultNotice(): ?array
    {
        try {
            $all = NotificationManager::getAllNotificationsToDisplay();
            foreach ([self::RESULT_NOTICE => false, self::RESULT_NOTICE_CONNECT => true] as $id => $connect) {
                $notification = $all[$id] ?? null;
                if ($notification instanceof Notification) {
                    NotificationManager::cancel($id);
                    $message = (string) $notification->message;

                    return ['context' => (string) $notification->context, 'message' => $notification->raw ? strip_tags($message) : $message, 'connect' => $connect];
                }
            }
        } catch (\Throwable $e) {
        }

        return null;
    }

    /** @return array{url: string, token: string} */
    private function settings(): array
    {
        $settings = StaticContainer::get(SystemSettings::class);

        return [
            'url' => MarketplaceClientFactory::url(),
            'token' => (string) $settings->instanceToken->getValue(),
        ];
    }

    /** @param array{url: string, token: string} $settings */
    private function client(array $settings): MarketplaceApiClient
    {
        return MarketplaceClientFactory::make($settings['url'], $settings['token']);
    }

    /** @param array{url: string, token: string} $settings */
    private function marketplaceCache(array $settings): MarketplaceCache
    {
        return new MarketplaceCache($this->client($settings), new OptionCacheStore());
    }
}
