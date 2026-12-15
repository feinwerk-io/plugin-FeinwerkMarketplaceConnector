/** Rewrite a marketplace image URL through the CSP-safe connector proxy. */
export default function proxied(url: string|null|undefined): string|undefined {
  if (!url) return undefined;
  return `index.php?module=FeinwerkMarketplaceConnector&action=image&src=${encodeURIComponent(url)}`;
}
