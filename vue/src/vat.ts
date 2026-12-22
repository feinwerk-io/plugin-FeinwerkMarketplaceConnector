import { translate } from 'CoreHome';
import amount from './amount';
import intervalLabel from './intervals';

// The store's prices are German gross; with its VAT rate it also sends the net amount.
// Without a rate (an older store) the texts stay as before.

interface Price {
  amount_eur?: unknown;
  amount_net_eur?: unknown;
  interval?: unknown;
  vat_rate?: unknown;
}

function numeric(value: unknown): boolean {
  return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
}

export function vatRate(price: unknown): number|null {
  const rate = Number((price as { vat_rate?: unknown }|null)?.vat_rate);
  return Number.isFinite(rate) && rate > 0 && rate < 100 ? rate : null;
}

// "19 %" in the user's Matomo language, through Matomo's global NumberFormatter (5.0 to 6).
export function percent(rate: number): string {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatter = (window as any).NumberFormatter;
    if (formatter && typeof formatter.formatPercent === 'function') {
      const formatted = formatter.formatPercent(rate);
      if (typeof formatted === 'string' && formatted !== '') {
        // no line break inside "19 %"
        return formatted.replace(/ /g, '\u00a0');
      }
    }
  } catch (e) {
    // fall back to the plain rate
  }
  return `${rate}\u00a0%`;
}

// "from 590,00 € / year plus VAT" with the store's VAT rate and net amount, as the store shows it
// (net large, gross small); a rate without a net amount: the gross "incl.
// VAT"; no rate (an older store): the plain amount. '' for a period unknown here: a price for the
// wrong period would be a false offer.
export function priceFromText(price: Price|null|undefined): string {
  const interval = price ? intervalLabel(String(price.interval || '')) : '';
  if (!price || !interval) {
    return '';
  }
  const vat = vatRate(price) !== null;
  const net = vat && numeric(price.amount_net_eur);
  let key = 'PriceFrom';
  if (net) {
    key = 'PriceFromNet';
  } else if (vat) {
    key = 'PriceFromVat';
  }
  return translate(
    `FeinwerkMarketplaceConnector_${key}`,
    amount(net ? price.amount_net_eur : price.amount_eur),
    interval,
  );
}
