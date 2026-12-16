<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * Where this install came from, for the campaign of the connect link: the package from the Feinwerk store comes
 * without the FAQ page that Matomo's Marketplace shows, the build from Matomo's Marketplace keeps it. A development
 * checkout counts as neither. Only the connect link carries it, when the admin clicks Connect.
 */
final class ConnectSource
{
    public const MATOMO_MARKETPLACE = 'matomo-marketplace';

    public const STORE = 'feinwerk-store';

    public static function of(string $pluginDir, bool $devCheckout): ?string
    {
        if ($devCheckout) {
            return null;
        }

        return is_file(rtrim($pluginDir, '/').'/docs/faq.md') ? self::MATOMO_MARKETPLACE : self::STORE;
    }
}
