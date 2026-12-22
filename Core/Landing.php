<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * "Open plugin": the store names a plugin's first useful screen (`landing`), either an action of the plugin itself or a
 * report page by Matomo's category and subcategory. The address is always built here, from plain ids only.
 */
final class Landing
{
    /** @return string|null a relative Matomo address; null for anything but the two forms */
    public static function url(mixed $landing, string $slug, string $query): ?string
    {
        if (! is_array($landing)) {
            return null;
        }
        $id = fn (string $key): ?string => is_string($landing[$key] ?? null) && preg_match('/^[A-Za-z][A-Za-z0-9_]{1,99}$/', $landing[$key]) === 1 ? $landing[$key] : null;
        if ($id('module') === $slug && $id('action') !== null) {
            return 'index.php?module='.$slug.'&action='.$id('action').'&'.$query;
        }
        if ($id('category') !== null && $id('subcategory') !== null) {
            return 'index.php?module=CoreHome&action=index&'.$query.'#?'.$query.'&category='.$id('category').'&subcategory='.$id('subcategory');
        }

        return null;
    }
}
