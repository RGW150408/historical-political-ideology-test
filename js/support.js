/* The optional donation link. The Ko-fi page address goes between the quotes,
   for example 'https://ko-fi.com/yourname'. While it is empty, no button shows.
   A plain link on purpose: no Ko-fi script or tracker is loaded. */
export const SUPPORT_URL = 'https://ko-fi.com/epochaxis';

export function showSupportLinks(url = SUPPORT_URL) {
  const valid = /^https:\/\/ko-fi\.com\/[A-Za-z0-9_]+\/?$/.test(url);
  for (const box of document.querySelectorAll('.support')) {
    box.classList.toggle('hidden', !valid);
    if (valid) box.querySelector('a').href = url;
  }
}
