<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Option;

/**
 * The connection this Matomo started with the connect button (state, PKCE verifier, start time; see Core/ConnectFlow).
 * One at a time: a new start replaces it, the return consumes it. Never throws.
 */
final class ConnectState
{
    private const OPTION = 'fwmc.connect';

    /** @param array{state: string, verifier: string, created_at: int} $pending */
    public static function put(array $pending): void
    {
        try {
            Option::set(self::OPTION, json_encode($pending));
        } catch (\Throwable $e) {
            // The return then finds nothing and asks to start again.
        }
    }

    /**
     * The pending connection when $accepts takes it, removed then, so a state works once. Any other visit (a wrong or
     * missing state, a stray or cross-site link) leaves a pending connection in place unless $stale says it is no
     * longer usable; then it goes.
     *
     * @param  callable(?array): bool  $accepts
     * @param  callable(?array): bool  $stale
     */
    public static function takeIf(callable $accepts, callable $stale): ?array
    {
        try {
            $value = json_decode((string) Option::get(self::OPTION), true);
            $value = is_array($value) ? $value : null;
            if ($accepts($value)) {
                Option::delete(self::OPTION);

                return $value;
            }
            if ($value !== null && $stale($value)) {
                Option::delete(self::OPTION);
            }
        } catch (\Throwable $e) {
        }

        return null;
    }
}
