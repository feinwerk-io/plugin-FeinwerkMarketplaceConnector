import { translate } from 'CoreHome';

/** Label of a plan interval (monthly | yearly | two_years | once), '' for one unknown here. */
export default function intervalLabel(interval: string): string {
  const map: Record<string, string> = {
    monthly: 'FeinwerkMarketplaceConnector_IntervalMonthly',
    yearly: 'FeinwerkMarketplaceConnector_IntervalYearly',
    two_years: 'FeinwerkMarketplaceConnector_IntervalTwoYears',
    once: 'FeinwerkMarketplaceConnector_IntervalOnce',
  };
  return map[interval] ? translate(map[interval]) : '';
}
