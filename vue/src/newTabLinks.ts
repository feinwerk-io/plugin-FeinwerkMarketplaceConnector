import { translate } from 'CoreHome';

/**
 * Links in the store's descriptions lead out of Matomo: each opens a new tab and says so, with the
 * same markup as NewTab. The descriptions arrive as HTML, so this works on the finished elements.
 */
export default function newTabLinks(root: HTMLElement|null|undefined) {
  if (!root) {
    return;
  }
  root.querySelectorAll<HTMLAnchorElement>('a[href^="http"]:not([target])').forEach((link) => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    const hint = document.createElement('span');
    hint.className = 'fwmc-newtab';
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '\u2197';
    const words = document.createElement('span');
    words.className = 'fwmc-sr';
    words.textContent = translate('FeinwerkMarketplaceConnector_OpensNewTab');
    hint.append(arrow, words);
    // no-break space: the arrow never stands alone on the next line
    link.append('\u00a0', hint);
  });
}
