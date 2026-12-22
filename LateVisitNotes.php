<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Archive\ArchiveInvalidator;
use Piwik\Container\StaticContainer;
use Piwik\Date;

/**
 * A visit that arrives late, or a deleted visitor, makes Matomo note the day; its next archiving builds that day again for
 * every plugin. When a plugin asks to build only its own reports again for the same day, Matomo forgets the note as well,
 * and its own reports of that day stay wrong. For Feinwerk plugins (also older versions and the re-archiving this
 * connector queues) the note stays: for the websites concerned the same call runs here, without forgetting anything.
 * Matomo then handles the noted days itself, with all its segments.
 */
final class LateVisitNotes
{
    private static bool $running = false;

    /**
     * Listener of Archiving.getIdSitesToMarkArchivesAsInvalidated, which Matomo posts before it does or forgets anything.
     * The event does not tell whether days before the log deletion limit are wanted too (core:invalidate-report-data
     * --ignore-log-deletion-limit): for a website with a note they are left out then. Never throws: after a failure Matomo
     * goes on as without it.
     *
     * @param  array<int|string>  $idSites  Matomo leaves out the websites removed here
     * @param  list<Date|string>  $dates
     */
    public static function keep(mixed &$idSites, mixed $dates, mixed $period, mixed $segment, mixed $name): void
    {
        if (self::$running || $period !== 'day' || ! is_string($name) || ! str_starts_with($name, 'Feinwerk')
            || ! is_array($idSites) || ! is_array($dates) || ($segment !== null && $segment->getString() !== '')) {
            return;
        }
        try {
            $noted = self::noted(array_map('intval', $idSites), $dates);
            if ($noted === []) {
                return;
            }
            self::$running = true;
            try {
                // The segment as it came: null means all segments of the plugin, an empty one only "all visits".
                StaticContainer::get(OwnReportsInvalidator::class)->markArchivesAsInvalidated($noted, $dates, 'day', $segment, false, false, $name);
            } finally {
                self::$running = false;
            }
            $idSites = array_values(array_filter($idSites, fn ($idSite) => ! in_array((int) $idSite, $noted, true)));
        } catch (\Throwable $e) {
            MarketplaceLog::failure('keeping the days of late visits while '.$name.' is archived again', $e);
        }
    }

    /**
     * @param  list<int>  $idSites
     * @param  list<Date|string>  $dates
     * @return list<int> those of the websites that have one of these days noted
     */
    private static function noted(array $idSites, array $dates): array
    {
        $days = [];
        foreach ($dates as $date) {
            $days[($date instanceof Date ? $date : Date::factory($date))->toString()] = true;
        }
        $noted = [];
        foreach (StaticContainer::get(ArchiveInvalidator::class)->getRememberedArchivedReportsThatShouldBeInvalidated() as $day => $sites) {
            if (isset($days[(string) $day])) {
                array_push($noted, ...array_map('intval', array_values((array) $sites)));
            }
        }

        return array_values(array_intersect(array_unique($noted), $idSites));
    }
}
