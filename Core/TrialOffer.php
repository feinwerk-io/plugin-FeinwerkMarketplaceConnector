<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/** How long the free trial is that a plugin of the store's list offers this Matomo right now. */
final class TrialOffer
{
    /**
     * @param  array<mixed>  $plugin  one entry of the store's list
     * @param  bool  $demo  test instances with promotions_demo: the plugin's trial length, whether it can start here or not
     * @return int  days, 0 when no trial can start in this Matomo (bought or tested before, a test instance, a free
     *     plugin) or when the store does not say how long it lasts
     */
    public static function days(array $plugin, bool $demo = false): int
    {
        $days = $plugin['trial_days'] ?? null;
        if (! is_int($days) || $days < 1 || (! $demo && ($plugin['trial_available'] ?? null) !== true)) {
            return 0;
        }

        return $days;
    }
}
