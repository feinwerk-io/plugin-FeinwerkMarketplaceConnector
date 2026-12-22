<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Piwik;

/**
 * Reads the state of the Feinwerk Connector: the connection to the Feinwerk store, the Feinwerk plugins with their
 * versions and licences, and the tasks of the Feinwerk Plugins screen. Super users only. Every method answers from the
 * plugin list the connector last fetched and from this Matomo; none contacts the store, installs or changes anything
 * (installs, updates and purchases stay on the screen and the console commands).
 */
class API extends \Piwik\Plugin\API
{
    /**
     * Returns the state of the Feinwerk Connector on this Matomo: whether it is connected to the Feinwerk store, when
     * it last fetched the plugin list, and counts of plugins, available updates and open tasks. Use it first to see
     * whether the other methods have anything to say.
     *
     * @return array{connected: bool, storeUrl: string, listFetchedAt: ?string, listError: ?string, connectorVersion: ?string, matomoVersion: string, internetFeatures: bool, matomoForWordPress: bool, largeInstance: bool, switchPending: bool, switchToMajor: ?int, plugins: int, installed: int, updatesAvailable: int, tasks: int}
     *     connected: an instance token is stored; storeUrl: the Feinwerk store's address; listFetchedAt: when the plugin
     *     list was last fetched (ISO 8601, UTC), null when never; listError: why the last refresh failed (auth: the
     *     store rejected the token, offline: no answer, failed: another error), null after a successful one;
     *     connectorVersion: this connector's version; matomoVersion: Matomo's version; internetFeatures: Matomo's
     *     [General] enable_internet_features (false: nothing automatic goes to the store); matomoForWordPress: this
     *     Matomo runs in Matomo for WordPress; largeInstance: database updates belong on the console here;
     *     switchPending: after a Matomo major update the connector is still switching the plugins to their builds;
     *     switchToMajor: the Matomo major it switches to, null without a switch; plugins: Feinwerk plugins in the list;
     *     installed: of those, installed here; updatesAvailable: updates an admin can install now; tasks: entries of
     *     getTasks(). Before connecting the counts are 0.
     */
    public function getStatus(): array
    {
        Piwik::checkUserHasSuperUserAccess();

        return StatusReport::status();
    }

    /**
     * Returns every Feinwerk plugin of the fetched list with its installed and latest version, status, licence and
     * database change, in the store's order. Use it to see what is installed and what can be updated. An empty list
     * before the instance is connected. API requests cut lists at 100 rows unless they pass filter_limit (-1: all)
     * and filter_offset.
     *
     * @return list<array{plugin: string, name: string, tier: string, installed: ?string, latest: ?string, status: string, activated: bool, developmentCheckout: bool, switchPending: bool, beta: bool, needsLicense: bool, license: ?array, trialEndedOn: ?string, trial: ?array, licenseClaimable: bool, trialAvailable: bool, databaseUpdate: bool, databaseChange: ?array, heldBack: bool}>
     *     plugin: technical name; name: display name; tier: free or paid; installed: installed version, null when not
     *     installed; latest: the newest version for this Matomo, null when there is none; status: installed,
     *     update_available or not_installed; activated: installed and switched on; developmentCheckout: a git checkout
     *     or symlink here, never updated by the connector; switchPending: the switch after a Matomo major update
     *     installs this plugin's build; beta: the latest version is a beta; needsLicense: the plugin needs a licence
     *     this Matomo does not have; license: the store's licence as sent (status, valid_until as YYYY-MM-DD or ISO
     *     8601, trial), null without an active licence; trialEndedOn: the day a free trial ended (YYYY-MM-DD), else
     *     null; trial: the free trial of the plugin here, null without one (state: running, paused until the
     *     e-mail address of the customer account is confirmed, or ended; ends: the last day of the whole trial;
     *     confirmBy: the day the address has to be confirmed by, else null; days as YYYY-MM-DD); licenseClaimable: a
     *     free seat of the customer's licence can be assigned; trialAvailable: a free trial can be started;
     *     databaseUpdate: installing the latest version changes the database; databaseChange: what
     *     changes, null for nothing (updateFiles: versions of the update files Matomo runs; newColumns and
     *     changedColumns: columns of Matomo's raw data tables, "log_visit.column"; rawDataTables: Matomo's raw data
     *     tables change, false when only the plugin's own tables do); heldBack: the automatic update waits for a click
     *     because of a database change.
     */
    public function getPlugins(): array
    {
        Piwik::checkUserHasSuperUserAccess();

        return StatusReport::plugins();
    }

    /**
     * Returns the open tasks of the Feinwerk Plugins screen (its Tasks tab and the menu count): warnings first, then
     * updates, then hints. Use it to find out what needs an administrator. An empty list when nothing does or before
     * the instance is connected. API requests cut lists at 100 rows unless they pass filter_limit (-1: all) and
     * filter_offset.
     *
     * @return list<array{kind: string, severity: string, slug: ?string, date: ?string, components: list<string>}>
     *     kind: connection_auth (the store rejects the token), connection_offline (the store did not answer),
     *     db_update (Matomo has a database update of Feinwerk plugins pending, components names them), switch_pending
     *     (the switch after a Matomo major update is not finished), license_missing (an installed plugin has no
     *     licence), trial_ended (the free trial of an installed plugin is over), trial_paused (a free
     *     trial, also of a plugin that is not installed, waits until the e-mail address of the Feinwerk account is
     *     confirmed), trial_confirm (the address has to be confirmed by
     *     date, else the trial pauses), db_held (an automatic update waits for a click because of a database change), self_update (a new
     *     connector version), update (a plugin update), trial_ending (a free trial ends within 7 days),
     *     license_expiring (a licence ends within 30 days), license_claimable (a licence seat can be assigned);
     *     severity: warning or info; slug: the plugin concerned, else null; date: the end day of a trial or licence,
     *     for trial_confirm the last day to confirm (YYYY-MM-DD), else null; components: Matomo's pending components for db_update, else empty.
     */
    public function getTasks(): array
    {
        Piwik::checkUserHasSuperUserAccess();

        return StatusReport::tasks();
    }

    /**
     * Returns the paid Feinwerk plugins of the list with their licence on this Matomo, like the Licenses tab. Use it to
     * see which licences are active, which end and where one is missing. An empty list before the instance is
     * connected. API requests cut lists at 100 rows unless they pass filter_limit (-1: all) and filter_offset.
     *
     * @return list<array{plugin: string, name: string, installed: ?string, needsLicense: bool, license: ?array, trialEndedOn: ?string, licenseClaimable: bool, trialAvailable: bool}>
     *     plugin: technical name; name: display name; installed: installed version, null when not installed;
     *     needsLicense: the plugin needs a licence this Matomo does not have; license: the store's licence as sent
     *     (status, valid_until as YYYY-MM-DD or ISO 8601, trial), null without an active licence; trialEndedOn: the day
     *     a free trial ended (YYYY-MM-DD), else null; licenseClaimable: a free seat of the customer's licence can be
     *     assigned; trialAvailable: a free trial can be started.
     */
    public function getLicenses(): array
    {
        Piwik::checkUserHasSuperUserAccess();

        return StatusReport::licenses();
    }
}
