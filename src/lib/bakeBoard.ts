import { products, type Product } from '../data/catalog';

export type BakeStatus = 'out' | 'oven' | 'later';

export interface BakeRow {
  product: Product;
  minutes: number;
  time: string;
  status: BakeStatus;
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export function clockLabel(minutes: number) {
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

/** The visitor's clock drives the board: out of the oven, in it (within the hour), or still to come. */
export function bakeBoard(now: Date): BakeRow[] {
  const current = now.getHours() * 60 + now.getMinutes();
  return products
    .filter((p) => p.bakedAt)
    .map((product): BakeRow => {
      const minutes = toMinutes(product.bakedAt!);
      const status = current >= minutes ? 'out' : minutes - current <= 60 ? 'oven' : 'later';
      return { product, minutes, time: clockLabel(minutes), status };
    })
    .sort((a, b) => a.minutes - b.minutes);
}

/** The next bake today, or the first of the next bake day once today's baking is done. */
export function nextBake(now: Date) {
  const rows = bakeBoard(now);
  const next = rows.find((r) => r.status !== 'out');
  return next ? { ...next, today: true } : { ...rows[0], today: false };
}
