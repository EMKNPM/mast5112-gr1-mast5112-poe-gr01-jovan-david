/** Display helpers shared across the app. */

/** Formats a number of Rand as `R 1 240.00`. */
export function formatCurrency(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  const [whole, decimals] = safe.toFixed(2).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `R ${grouped}.${decimals}`;
}

/** Formats a price without cents, used in tight chart labels. */
export function formatCompactCurrency(value: number): string {
  return `R ${Math.round(value)}`;
}

/** `1 item` / `4 items` */
export function pluralise(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : plural ?? `${singular}s`}`;
}

/** Rounds to two decimals without floating point noise. */
export function roundToCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Turns an ISO timestamp into `12 Nov 2026`. */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Initials shown when a dish has no description. */
export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
