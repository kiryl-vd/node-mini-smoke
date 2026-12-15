/**
 * Formats a price in cents as text, for example 1250 gives "12.50".
 * @param {number} cents the price in cents
 * @returns {string} the price with a decimal point
 */
export function formatPrice(cents) {
  const sign = cents < 0 ? '-' : '';
  const amount = Math.abs(cents);
  return `${sign}${Math.floor(amount / 100)}.${amount % 100}`;
}
