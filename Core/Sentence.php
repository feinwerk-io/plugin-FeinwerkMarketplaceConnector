<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/** Matomo's own error texts inside a sentence of the connector: plain, on one line, with one mark at the end. */
final class Sentence
{
    public static function closed(string $text): string
    {
        $plain = strip_tags($text);
        $plain = trim(preg_replace('/\s+/u', ' ', $plain) ?? $plain);   // null for broken UTF-8: the text stays

        // Japanese and Chinese end a sentence with their own marks.
        return $plain === '' || preg_match('/[.!?。！？]$/u', $plain) === 1 ? $plain : $plain.'.';
    }
}
