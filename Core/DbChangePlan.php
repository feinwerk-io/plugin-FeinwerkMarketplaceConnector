<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector\Core;

/**
 * What an install or update changes in this Matomo's database, from the marketplace's `latest.db_changes` (update files
 * and log table columns of the build) and what is installed here. Shown as a warning before the click: update files run
 * in Matomo's database upgrade, new log table columns are an ALTER TABLE on the biggest tables. Both can take long.
 */
final class DbChangePlan
{
    /**
     * @param  ?string  $installed  installed version, null for a fresh install (Matomo runs no update files then)
     * @param  list<string>  $installedColumns  log table columns the installed version already has: definitions
     *                ("log_visit.x VARCHAR(20) NULL", logColumnDefinition) or bare names ("log_visit.x", nothing to
     *                compare a definition with then)
     * @return array{migrations: list<string>, columns: list<string>, changed: list<string>, note: ?string, heavy: bool}|null
     *                null when nothing changes. columns: new log table columns; changed: installed columns whose
     *                definition the build changes (the store's `log_column_definitions`; "?" on both sides cannot be
     *                compared and is not named, the unattended updates hold such an update by themselves). heavy:
     *                raw data tables change (a new or changed log table column, an update file the marketplace lists in
     *                `major_migrations`; without that list every update file counts), so on a large instance the
     *                update belongs on the console. Not heavy: only the plugin's own tables, a short step.
     */
    public static function for(?string $installed, string $latest, mixed $dbChanges, array $installedColumns, mixed $note = null): ?array
    {
        $dbChanges = is_array($dbChanges) ? $dbChanges : [];
        $installedNames = [];
        $installedDefinitions = [];
        foreach ($installedColumns as $entry) {
            if (is_string($entry) && $entry !== '') {
                $name = explode(' ', $entry, 2)[0];
                $installedNames[] = $name;
                if (str_contains($entry, ' ')) {
                    $installedDefinitions[$name][] = $entry;
                }
            }
        }

        $migrations = [];
        if ($installed !== null) {
            foreach ((array) ($dbChanges['migrations'] ?? []) as $version) {
                if (is_string($version) && version_compare($version, $installed, '>') && version_compare($version, $latest, '<=')) {
                    $migrations[] = $version;
                }
            }
        }

        $columns = [];
        foreach ((array) ($dbChanges['log_columns'] ?? []) as $column) {
            if (is_string($column) && preg_match('/^log_[a-z_]+\.[A-Za-z0-9_]+$/', $column) === 1 && ! in_array($column, $installedNames, true)) {
                $columns[] = $column;
            }
        }

        // Newer stores also send each column's definition, so a changed one is seen too (and a column whose type is no
        // literal, which `log_columns` lacks).
        $changed = [];
        foreach ((array) ($dbChanges['log_column_definitions'] ?? []) as $definition) {
            if (! is_string($definition) || preg_match('/^(log_[a-z_]+\.[A-Za-z0-9_]+) (.+)$/', $definition, $m) !== 1) {
                continue;
            }
            if (! in_array($m[1], $installedNames, true)) {
                if (! in_array($m[1], $columns, true)) {
                    $columns[] = $m[1];
                }
            } elseif (isset($installedDefinitions[$m[1]]) && ! in_array($definition, $installedDefinitions[$m[1]], true)) {
                $changed[] = $m[1];   // "?" on both sides is unknown, no claim here; unattended updates hold it (Tasks)
            }
        }
        $changed = array_values(array_unique($changed));

        $note = is_string($note) && trim($note) !== '' ? mb_substr(trim($note), 0, 1000) : null;

        if ($migrations === [] && $columns === [] && $changed === [] && $note === null) {
            return null;
        }
        usort($migrations, 'version_compare');

        $major = $dbChanges['major_migrations'] ?? null;
        // The author's note is shown as written and keeps the dialog's serious wording, but it does not decide the
        // console step: a note often stays on a plugin for many releases.
        $heavy = $columns !== [] || $changed !== [] || ($migrations !== [] && (! is_array($major) || array_intersect($migrations, $major) !== []));

        return ['migrations' => $migrations, 'columns' => $columns, 'changed' => $changed, 'note' => $note, 'heavy' => $heavy];
    }

    /** "log_visit.<column>" for a dimension class that adds a log table column (same rule as the marketplace), else null. */
    public static function logColumn(string $php): ?string
    {
        $definition = self::logColumnDefinition($php);

        return $definition === null ? null : strstr($definition, ' ', true);
    }

    /** Marks a column whose type is not written as a literal (a constant): it cannot be compared. */
    public const UNKNOWN_TYPE = '?';

    /**
     * "log_visit.<column> <version>" for such a dimension class, else null. The version is what Matomo compares to
     * decide on an ALTER of the log table, as an exact string: the column type as written, plus "1" for a visit
     * dimension that also fills log_conversion (onAnyGoalConversion). Any change of it changes the log table as much
     * as a new column. A type that is no literal (a constant) gives "<column> ?" (UNKNOWN_TYPE).
     */
    public static function logColumnDefinition(string $php): ?string
    {
        $tables = ['VisitDimension' => 'log_visit', 'ActionDimension' => 'log_link_visit_action', 'ConversionDimension' => 'log_conversion'];
        if (! preg_match('/\bextends\s+\\\\?(?:[\w\\\\]+\\\\)?(VisitDimension|ActionDimension|ConversionDimension)\b/', $php, $parent)
            || ! preg_match('/protected\s+\$columnName\s*=\s*[\'"]([A-Za-z0-9_]+)[\'"]/', $php, $name)
            || ! preg_match('/protected\s+\$columnType\s*=\s*([^;]+);/', $php, $assigned)) {
            return null;
        }
        if (preg_match('/^[\'"]([^\'"]+)[\'"]$/', trim($assigned[1]), $type) !== 1) {
            return $tables[$parent[1]].'.'.$name[1].' '.self::UNKNOWN_TYPE;
        }

        $conversion = $parent[1] === 'VisitDimension' && preg_match('/\bfunction\s+onAnyGoalConversion\s*\(/', $php) === 1;

        return $tables[$parent[1]].'.'.$name[1].' '.$type[1].($conversion ? '1' : '');
    }
}
