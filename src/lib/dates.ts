/** Local-time YYYY-MM-DD, the format date inputs use. toISOString() would shift the day by timezone. */
export function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function daysFromNow(days: number, from = new Date()) {
  return isoDate(new Date(from.getFullYear(), from.getMonth(), from.getDate() + days));
}

export function prettyDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}
