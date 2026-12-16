<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Settings\Plugin\SystemSetting;

/**
 * A promotion checkbox under General settings. While `promotions = 0` stands in [FeinwerkMarketplaceConnector] of
 * config.ini.php it reads as off and keeps its saved value: Matomo's settings form posts every field on save, so the
 * box shown off and locked would otherwise overwrite the admin's choice for when the config line goes.
 */
class PromotionSetting extends SystemSetting
{
    public function getValue()
    {
        return Promotions::offInConfig() ? false : parent::getValue();
    }

    public function setValue($value)
    {
        if (Promotions::offInConfig()) {
            return;
        }
        parent::setValue($value);
    }
}
