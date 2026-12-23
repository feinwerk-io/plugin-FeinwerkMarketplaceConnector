/**
 * Copies a text to the clipboard. False when the browser refuses; the caller then shows the text to
 * copy by hand. navigator.clipboard exists only on https, so Matomo on http takes the older way.
 */
export default async function copyText(text: string): Promise<boolean> {
  if (window.isSecureContext && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // not allowed here: the older way
    }
  }
  const focused = document.activeElement as HTMLElement|null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.setAttribute('aria-hidden', 'true');
  field.style.cssText = 'position:fixed;top:0;left:-9999px;';
  document.body.appendChild(field);
  let copied = false;
  try {
    field.select();
    copied = document.execCommand('copy');
  } catch (e) {
    copied = false;
  }
  field.remove();
  if (focused) {
    focused.focus({ preventScroll: true });
  }
  return copied;
}
