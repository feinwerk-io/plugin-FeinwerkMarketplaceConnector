<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * Whether an update file is a big one: it may change Matomo's raw data tables or another table with a row per visit,
 * which can take long on a large instance. Read from the file's source, never run. The marketplace's
 * `db_changes.major_migrations` follows the same rule; where in doubt, this one says major. Pure.
 */
final class MajorUpdate
{
    /**
     * Matomo's raw data tables anywhere, or log_ right after a quote, a closing brace or %s (a plugin's table per visit:
     * 'log_spam_score_visit', "{$prefix}log_x", sprintf('%slog_x')).
     */
    private const LOG_TABLE_NAME = '/log_(?:visit|link_visit_action|conversion_item|conversion|action)\b|(?:[\'"`}]|%s)log_/i';

    /**
     * @param  list<string>  $logTables  tables the plugin registers as Matomo log tables (pluginLogTable)
     */
    public static function isMajor(?string $php, array $logTables = []): bool
    {
        if ($php === null || trim($php) === '') {
            return true;
        }
        if (preg_match(self::LOG_TABLE_NAME, $php) !== 0) {
            return true;
        }
        foreach ($logTables as $table) {
            if (is_string($table) && $table !== '' && stripos($php, $table) !== false) {
                return true;
            }
        }
        $code = self::withoutComments($php);
        if ($code === null) {
            return true;
        }
        // In doubt major: more than one class, a parent that is not Matomo's own update class, a trait in the class.
        if (preg_match_all('/\b(?:class|trait|interface|enum)\s+\w+/i', $code) !== 1 || self::foreignParent($code) || self::usesTrait($code)) {
            return true;
        }
        $definitions = preg_match_all('/function\s*&?\s*isMajorUpdate\b/i', $code);
        if ($definitions === 0) {
            return false;   // Matomo's default
        }

        // Only one definition, whose body is exactly "return false;", keeps it small.
        return $definitions !== 1
            || preg_match('/function\s+isMajorUpdate\s*\(\s*\)\s*(?::\s*\??bool\s*)?\{\s*return\s+false\s*;\s*\}/i', $code) !== 1;
    }

    /** Matomo's base class for update files, as update files name it (with its usual import aliases). */
    private const BASE_UPDATE_CLASSES = ['PiwikUpdates', 'Updates', 'Piwik\\Updates', 'MatomoUpdates', 'Matomo\\Updates'];

    /** Whether the class extends anything but Matomo's update class (the flag could be inherited). No parent: no. */
    private static function foreignParent(string $code): bool
    {
        if (preg_match('/\bclass\s+\w+\s+extends\s+\\\\?([\w\\\\]+)/i', $code, $parent) !== 1) {
            return false;
        }
        $base = false;
        foreach (self::BASE_UPDATE_CLASSES as $name) {
            $base = $base || strcasecmp($parent[1], $name) === 0;
        }
        if (! $base) {
            return true;
        }
        // A short name must be Matomo's class: imported as such, or not imported at all inside Piwik's namespaces.
        if (! str_contains($parent[1], '\\') && preg_match_all('/^\s*use\s+\\\\?([\w\\\\]+?)(?:\s+as\s+(\w+))?\s*;/mi', $code, $imports, PREG_SET_ORDER) > 0) {
            foreach ($imports as $import) {
                $parts = explode('\\', $import[1]);
                $alias = $import[2] ?? end($parts);
                if (strcasecmp($alias, $parent[1]) === 0 && strcasecmp($import[1], 'Piwik\\Updates') !== 0 && strcasecmp($import[1], 'Matomo\\Updates') !== 0) {
                    return true;
                }
            }
        }

        return false;
    }

    /** A trait `use` in the class body (a namespace import stands before the class, a closure's `use (` has a parenthesis). */
    private static function usesTrait(string $code): bool
    {
        return preg_match('/\bclass\s+\w+[^{]*\{(.*)$/si', $code, $body) === 1
            && preg_match('/(?:^|[;{}])\s*use\s+\\\\?[A-Za-z_]/', $body[1]) === 1;
    }

    /**
     * The table name of a class that extends Matomo's LogTable (its getName() returns a literal): a table with a row
     * per visit or action that the plugin registers with Matomo. Null for any other file.
     */
    public static function pluginLogTable(string $php): ?string
    {
        if (! str_contains($php, 'LogTable')) {
            return null;
        }
        $code = self::withoutComments($php);
        if ($code === null
            || preg_match('/\bextends\s+\\\\?(?:[\w\\\\]+\\\\)?LogTable\b/', $code) !== 1
            || preg_match('/function\s+getName\s*\(\s*\)\s*(?::\s*\??string\s*)?\{\s*return\s+[\'"]([A-Za-z0-9_]+)[\'"]\s*;/', $code, $name) !== 1) {
            return null;
        }

        return $name[1];
    }

    /** The source without comments; null when PHP's tokenizer is not there or fails (then the caller says major). */
    private static function withoutComments(string $php): ?string
    {
        if (! function_exists('token_get_all')) {
            return null;
        }
        try {
            $out = '';
            foreach (token_get_all($php) as $token) {
                if (is_array($token)) {
                    $out .= in_array($token[0], [T_COMMENT, T_DOC_COMMENT], true) ? ' ' : $token[1];
                } else {
                    $out .= $token;
                }
            }

            return $out;
        } catch (\Throwable $e) {
            return null;
        }
    }
}
