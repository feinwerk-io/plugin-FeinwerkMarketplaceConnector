<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * A free trial as every part of the screen shows it, read from the licence the store lists: `running`; `paused`, because
 * the e-mail address of the customer account was not confirmed in time (it runs on once it is); or `ended`. A store that
 * does not send `ends_at` and `confirm_by` knows only running and ended trials.
 */
final class TrialState
{
    public const RUNNING = 'running';
    public const PAUSED = 'paused';
    public const ENDED = 'ended';

    /**
     * Whether a trial of the list waits for the customer to confirm the account's address: that happens in the mailbox, so
     * the connector asks the store more often than once a day until it has.
     *
     * @param  list<mixed>  $plugins  the store's list
     */
    public static function waits(array $plugins, int $now): bool
    {
        foreach ($plugins as $plugin) {
            $trial = is_array($plugin) ? self::of($plugin['license'] ?? null, $now) : null;
            // Past its real end nothing can go on any more, also when the list is old because the store refuses this Matomo.
            if ($trial !== null && $trial['confirmBy'] !== null && $trial['ends'] >= gmdate('Y-m-d', $now)) {
                return true;
            }
        }

        return false;
    }

    /**
     * @return array{state: string, ends: string, confirmBy: ?string}|null  ends: the last day of the whole trial;
     *     confirmBy: the day the address has to be confirmed by, null once it is (or when the trial is over). Null: no trial.
     */
    public static function of(mixed $license, int $now): ?array
    {
        if (! is_array($license) || ($license['trial'] ?? null) !== true) {
            return null;
        }
        $ends = $license['ends_at'] ?? null;
        $end = TrialClock::endsAt($ends);
        if ($end === null) {
            $ends = $license['valid_until'] ?? null;
            $end = TrialClock::endsAt($ends);
        }
        if ($end === null) {
            return null;
        }
        $confirmBy = $license['confirm_by'] ?? null;
        $confirmBy = TrialClock::endsAt($confirmBy) !== null ? substr($confirmBy, 0, 10) : null;
        if (($license['status'] ?? 'active') === 'active') {
            return ['state' => self::RUNNING, 'ends' => substr($ends, 0, 10), 'confirmBy' => $confirmBy];
        }
        $paused = $confirmBy !== null && $end > $now;   // over is over, confirmed or not

        if (! $paused && $end > $now && TrialClock::endsAt($license['valid_until'] ?? null) !== null) {
            $ends = $license['valid_until'];   // over before its full time and nothing resumes it: that day, not one to come
        }

        return ['state' => $paused ? self::PAUSED : self::ENDED, 'ends' => substr($ends, 0, 10), 'confirmBy' => $paused ? $confirmBy : null];
    }
}
