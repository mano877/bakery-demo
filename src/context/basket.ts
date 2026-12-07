import { findProduct, type Product } from '../data/catalog';

export const MAX_QTY = 24;

export interface Line {
  slug: string;
  /** Index into the product's options. */
  option: number;
  qty: number;
}

export type BasketAction =
  | { type: 'add'; line: Line }
  | { type: 'setQty'; slug: string; option: number; qty: number }
  | { type: 'clear' };

type Key = Pick<Line, 'slug' | 'option'>;
const same = (a: Key, b: Key) => a.slug === b.slug && a.option === b.option;

export function basketReducer(lines: Line[], action: BasketAction): Line[] {
  switch (action.type) {
    case 'add': {
      const existing = lines.find((l) => same(l, action.line));
      if (!existing) return [...lines, { ...action.line, qty: Math.min(MAX_QTY, action.line.qty) }];
      return lines.map((l) => (l === existing ? { ...l, qty: Math.min(MAX_QTY, l.qty + action.line.qty) } : l));
    }
    case 'setQty':
      return lines.map((l) => (same(l, action) ? { ...l, qty: Math.min(MAX_QTY, action.qty) } : l)).filter((l) => l.qty > 0);
    case 'clear':
      return [];
  }
}

/** Saved baskets can outlive the menu, so drop anything that no longer makes sense. */
export function parseBasket(raw: string | null): Line[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(
      (l): l is Line => !!findProduct(l?.slug)?.options[l.option] && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY,
    );
  } catch {
    return [];
  }
}

export interface DetailedLine extends Line {
  product: Product;
  optionName: string;
  total: number;
}

export function detail(lines: Line[]): DetailedLine[] {
  return lines.map((l) => {
    const product = findProduct(l.slug)!;
    const option = product.options[l.option];
    return { ...l, product, optionName: option.name, total: option.price * l.qty };
  });
}

/** The longest notice any item in the basket needs. Everything needs at least a day. */
export const noticeNeeded = (lines: Line[]) => Math.max(1, ...lines.map((l) => findProduct(l.slug)?.notice ?? 1));
