<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

/**
 * Matomo's own switch `[General] enable_internet_features`. When it is 0 nothing automatic goes to the Feinwerk store
 * (scheduled tasks, the list fetched on opening the screen, pictures); a click of the admin still does. Matomo's HTTP
 * client does not check it itself.
 */
final class InternetFeatures
{
    /** On when the switch cannot be read. Never throws. */
    public static function enabled(): bool
    {
        try {
            return (bool) \Piwik\SettingsPiwik::isInternetEnabled();
        } catch (\Throwable $e) {
            return true;
        }
    }
}
