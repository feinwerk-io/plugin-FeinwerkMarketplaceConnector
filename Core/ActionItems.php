<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Dto\PluginStatusRow;

/**
 * The "Aufgaben" list of the Feinwerk Plugins screen: everything the admin can or should act on, from
 * what the connector already knows (cached plugin list, held updates, a pending switch or database update). Warnings
 * first, then updates, then hints. The screen renders each kind with its own text and button.
 */
final class ActionItems
{
    /** A license that ends within this many days is announced. */
    public const EXPIRY_DAYS = 30;

    /** A trial warns only in its last days (store field license.trial): a 30-day trial would warn from day one. */
    public const TRIAL_DAYS = 7;

    public const WARNING = 'warning';
    public const INFO = 'info';

    /**
     * @param  list<PluginStatusRow>  $rows
     * @param  list<string>  $dbHeld  auto-updates held back because they change the database
     * @param  list<string>  $pendingDbComponents  Feinwerk components whose database update Matomo has not run yet
     * @param  string|null  $connectionError  the cached refresh error kind (auth, offline, failed)
     * @param  string  $today  Y-m-d
     * @return list<array{kind: string, severity: string, slug: ?string, date: ?string, components: list<string>}>
     */
    public static function from(
        array $rows,
        string $selfSlug,
        array $dbHeld,
        array $pendingDbComponents,
        bool $switchPending,
        ?string $connectionError,
        string $today
    ): array {
        $warnings = [];
        $updates = [];
        $hints = [];

        if (in_array($connectionError, ['auth', 'offline'], true)) {
            $warnings[] = self::item('connection_'.$connectionError, self::WARNING);
        }
        if ($pendingDbComponents !== []) {
            $warnings[] = self::item('db_update', self::WARNING, null, null, array_values($pendingDbComponents));
        }
        if ($switchPending) {
            $warnings[] = self::item('switch_pending', self::WARNING);
        }

        foreach ($rows as $row) {
            $installed = $row->installedVersion !== null;
            // Without a licence the store refuses the download: the licence item stands for it, no update button.
            $updatable = $row->status === PluginStatusRow::STATUS_UPDATE_AVAILABLE && ! $row->devCheckout && ! $row->switching
                && ! ($row->needsLicense && $row->license === null);

            $trialState = $row->trial['state'] ?? null;
            $confirmBy = $row->license !== null ? ($row->trial['confirmBy'] ?? null) : null;
            if ($installed && $row->needsLicense && ! $row->devCheckout) {
                // After a trial the task says what happened instead of "no valid license".
                $warnings[] = match ($trialState) {
                    TrialState::PAUSED => self::item('trial_paused', self::WARNING, $row->slug, $row->trial['ends']),
                    TrialState::ENDED => self::item('trial_ended', self::WARNING, $row->slug, $row->trial['ends']),
                    default => self::item('license_missing', self::WARNING, $row->slug),
                };
            } elseif (! $installed && $trialState === TrialState::PAUSED && ! $row->licenseClaimable) {
                // Started but not installed: the task must not go away at the moment the trial pauses. Only a hint, as
                // nothing stopped working here; with a bought license to assign, that is the way instead.
                $hints[] = self::item('trial_paused', self::INFO, $row->slug, $row->trial['ends']);
            } elseif ($confirmBy !== null && $confirmBy >= $today) {
                $warnings[] = self::item('trial_confirm', self::WARNING, $row->slug, $confirmBy);
            }
            if ($updatable && in_array($row->slug, $dbHeld, true)) {
                $warnings[] = self::item('db_held', self::WARNING, $row->slug);
            } elseif ($updatable && $row->slug === $selfSlug) {
                array_unshift($updates, self::item('self_update', self::INFO, $row->slug));
            } elseif ($updatable) {
                $updates[] = self::item('update', self::INFO, $row->slug);
            }

            $trial = is_array($row->license) && ($row->license['trial'] ?? false) === true;
            $until = is_array($row->license) && is_string($row->license['valid_until'] ?? null) ? substr($row->license['valid_until'], 0, 10) : null;
            if ($confirmBy === null && $until !== null && preg_match('/^\d{4}-\d{2}-\d{2}$/', $until) === 1 && $until >= $today
                && $until <= date('Y-m-d', strtotime($today.' +'.($trial ? self::TRIAL_DAYS : self::EXPIRY_DAYS).' days'))) {
                $hints[] = self::item($trial ? 'trial_ending' : 'license_expiring', self::INFO, $row->slug, $until);
            }
            if (! $installed && $row->licenseClaimable && $row->needsLicense) {
                $hints[] = self::item('license_claimable', self::INFO, $row->slug);
            }
        }

        return array_merge($warnings, $updates, $hints);
    }

    /** @return array{kind: string, severity: string, slug: ?string, date: ?string, components: list<string>} */
    private static function item(string $kind, string $severity, ?string $slug = null, ?string $date = null, array $components = []): array
    {
        return ['kind' => $kind, 'severity' => $severity, 'slug' => $slug, 'date' => $date, 'components' => $components];
    }
}
