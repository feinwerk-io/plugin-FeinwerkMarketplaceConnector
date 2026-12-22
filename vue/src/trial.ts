import { translate } from 'CoreHome';

// A trial licence (store field license.trial): "Trial until <date>, N days left";
// '' for every other licence. The store sends the end as a date (or a full timestamp).

interface TrialLicense {
  valid_until?: string|null;
  // the end of the whole trial; valid_until is earlier until the address is confirmed
  ends_at?: string|null;
  trial?: boolean;
}

export default function trialLabel(
  license: TrialLicense|null|undefined,
  formatDate: (day: string) => string,
): string {
  const until = license && (license.ends_at || license.valid_until);
  if (!license || license.trial !== true || !until) {
    return '';
  }
  const value = String(until);
  const day = value.slice(0, 10);
  // A full timestamp counts to its time of day, a bare date (older stores) to 00:00 UTC.
  const end = Date.parse(/^\d{4}-\d{2}-\d{2}T/.test(value) ? value : `${day}T00:00:00Z`);
  if (Number.isNaN(end)) {
    return '';
  }
  const days = Math.max(0, Math.ceil((end - Date.now()) / 86400000));
  return days <= 1
    ? translate('FeinwerkMarketplaceConnector_TrialLastDay', formatDate(day))
    : translate('FeinwerkMarketplaceConnector_TrialUntil', formatDate(day), String(days));
}

// A free trial runs: "Buy a license" is offered during it too,
// never for a bought licence.
export function trialRunning(license: TrialLicense|null|undefined): boolean {
  return !!license && license.trial === true;
}

// Buying is the quiet second button while something free is at hand: a trial to start, one that
// runs, or one that goes on once the account's address is confirmed.
export function quietBuy(
  row: { trialAvailable?: boolean, license?: TrialLicense|null, trial?: { state: string }|null },
  trialPossible: boolean,
): boolean {
  return (!!row.trialAvailable && trialPossible) || trialRunning(row.license)
    || row.trial?.state === 'paused';
}
