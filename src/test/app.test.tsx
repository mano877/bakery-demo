import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { existsSync } from 'node:fs';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';
import { basketReducer, noticeNeeded, parseBasket } from '../context/basket';
import { categories, filterProducts, products } from '../data/catalog';
import { bakeBoard, nextBake } from '../lib/bakeBoard';
import { emptyForm, validate } from '../lib/enquiry';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('catalogue', () => {
  it('has unique slugs, real images and stocked categories', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const p of products) {
      expect(existsSync(`public/images/${p.image}.webp`), p.image).toBe(true);
      expect(existsSync(`public/images/${p.image}-sm.webp`), p.image).toBe(true);
    }
    for (const c of categories) expect(filterProducts({ category: c.slug }).length).toBeGreaterThan(2);
  });

  it('filters and sorts without changing the source list', () => {
    const order = products.map((p) => p.slug);
    expect(filterProducts({ vegan: true }).every((p) => p.vegan)).toBe(true);
    expect(filterProducts({ noNuts: true }).map((p) => p.slug)).not.toContain('walnut-malt-loaf');
    const prices = filterProducts({ sort: 'price-asc' }).map((p) => p.options[0].price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(products.map((p) => p.slug)).toEqual(order);
  });
});

describe('bake board', () => {
  it('follows the clock', () => {
    const rows = bakeBoard(new Date(2026, 5, 9, 7, 20));
    const status = (slug: string) => rows.find((r) => r.product.slug === slug)!.status;
    expect(status('country-sourdough')).toBe('out');
    expect(status('pain-au-chocolat')).toBe('oven');
    expect(status('apple-lattice-pie')).toBe('later');
  });
  it('rolls over to the next bake day after the last bake', () => {
    expect(nextBake(new Date(2026, 5, 9, 20, 0))).toMatchObject({ today: false, time: '6:30 am' });
  });
});

describe('basket', () => {
  it('merges matching lines, caps quantity and removes at zero', () => {
    const line = { slug: 'butter-croissant', option: 0, qty: 20 };
    let state = basketReducer([], { type: 'add', line });
    state = basketReducer(state, { type: 'add', line });
    expect(state).toEqual([{ ...line, qty: 24 }]);
    expect(basketReducer(state, { type: 'setQty', slug: line.slug, option: 0, qty: 0 })).toEqual([]);
  });
  it('ignores damaged or outdated saved baskets', () => {
    expect(parseBasket('{nope')).toEqual([]);
    expect(parseBasket('[null,{"slug":"gone","option":0,"qty":1},{"slug":"butter-croissant","option":9,"qty":1}]')).toEqual([]);
  });
  it('uses the longest notice in the basket', () => {
    expect(noticeNeeded([])).toBe(1);
    expect(noticeNeeded([{ slug: 'butter-croissant', option: 0, qty: 1 }, { slug: 'orchard-wedding-cake', option: 0, qty: 1 }])).toBe(28);
  });
});

describe('enquiry rules', () => {
  const now = new Date(2026, 5, 10, 12); // a Wednesday
  const form = { ...emptyForm, name: 'Ana', email: 'ana@example.com', slot: 'x' };
  const check = (date: string, notice = 3) => validate('order', { ...form, date }, { basketEmpty: false, notice, now }).date;
  it('enforces notice and Monday closing', () => {
    expect(check('2026-06-12')).toMatch(/earliest date is Saturday, June 13/);
    expect(check('2026-06-13')).toBeUndefined();
    expect(check('2026-06-15')).toMatch(/closed on Mondays/);
  });
});

describe('app', () => {
  it('shows the homepage', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1, name: /worth getting up for/i })).toBeInTheDocument();
  });

  it('filters the menu by category and recovers from an empty search', async () => {
    const user = userEvent.setup();
    renderAt('/menu');
    await user.click(screen.getByRole('button', { name: 'Cakes' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cakes');
    expect(screen.queryByRole('link', { name: 'Butter Croissant' })).not.toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'zzz');
    await user.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByRole('link', { name: 'Butter Croissant' })).toBeInTheDocument();
  });

  it('takes an order from product page to demo confirmation', async () => {
    const user = userEvent.setup();
    renderAt('/menu/butter-croissant');
    await user.click(screen.getByRole('radio', { name: /box of 6/i }));
    await user.click(screen.getByRole('button', { name: /add to order, \$24/i }));
    const sheet = screen.getByRole('dialog', { name: /your order/i });
    expect(within(sheet).getByText('Box of 6')).toBeInTheDocument();
    await user.click(within(sheet).getByRole('link', { name: /choose a collection time/i }));

    await user.click(screen.getByRole('button', { name: /request this order/i }));
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveFocus();
  });

  it('confirms a question without sending it', async () => {
    const user = userEvent.setup();
    renderAt('/contact');
    await user.type(screen.getByLabelText('Name'), 'Ana Reyes');
    await user.type(screen.getByLabelText('Email'), 'ana@example.com');
    await user.type(screen.getByLabelText('Your question'), 'Do you bake on holidays?');
    await user.click(screen.getByRole('button', { name: /send question/i }));
    expect(screen.getByText(/has not been sent/i)).toBeInTheDocument();
  });

  it('handles unknown products', () => {
    renderAt('/menu/nope');
    expect(screen.getByRole('heading', { name: /sold out, or never baked/i })).toBeInTheDocument();
  });
});
