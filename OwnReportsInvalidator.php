<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Archive\ArchiveInvalidator;

/**
 * Matomo's invalidator for building only one plugin's reports again: it never drops the days Matomo has noted to build
 * again for every plugin, also not one that is noted while it works (LateVisitNotes). Only for calls that name a plugin: after
 * building whole days again the notes have to go.
 */
class OwnReportsInvalidator extends ArchiveInvalidator
{
    /**
     * No types and any further parameters: compatible with Matomo's method also when that gets some.
     *
     * @param  int|string  $idSite
     * @param  \Piwik\Date  $date
     * @param  mixed  ...$more
     * @return bool  whether a note was dropped
     */
    public function forgetRememberedArchivedReportsToInvalidate($idSite, $date, ...$more): bool
    {
        return false;
    }
}
