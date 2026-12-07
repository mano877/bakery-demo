import { Search } from 'lucide-react';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { categories, filterProducts, sortOptions } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { useShowActive } from '../hooks/useShowActive';

export function MenuPage() {
  const [params, setParams] = useSearchParams();
  const active = categories.find((c) => c.slug === params.get('category'));
  const vegan = params.get('vegan') === '1';
  const noNuts = params.get('nuts') === '0';
  const query = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'featured';
  usePageTitle(active?.label ?? 'Menu');

  const chips = useShowActive<HTMLDivElement>(active?.slug ?? null);

  const results = useMemo(
    () => filterProducts({ category: active?.slug, vegan, noNuts, query, sort }),
    [active, vegan, noNuts, query, sort],
  );

  // Filters live in the URL so a filtered menu can be shared or bookmarked.
  const set = (key: string, value: string | null) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  const chip = (on: boolean) =>
    `min-h-11 shrink-0 rounded-full px-5 font-semibold whitespace-nowrap transition-colors duration-300 ${on ? 'bg-crust text-flour' : 'bg-dough hover:bg-honey'}`;

  return (
    <div className="wrap pt-8 pb-24 lg:pt-14">
      <h1 className="text-5xl sm:text-6xl lg:text-7xl">{active?.label ?? 'The menu'}</h1>
      <p className="mt-4 max-w-xl text-lg text-cocoa">
        {active ? `${active.blurb}.` : 'Everything we bake.'} Order by 4 pm for tomorrow. Cakes need a little longer.
      </p>

      <div ref={chips} className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Category">
        <button type="button" aria-pressed={!active} onClick={() => set('category', null)} className={chip(!active)}>
          Everything
        </button>
        {categories.map((c) => (
          <button key={c.slug} type="button" aria-pressed={active === c} onClick={() => set('category', c.slug)} className={chip(active === c)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-crust/15 pt-5">
        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search the menu</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-cocoa" />
          <input type="search" value={query} onChange={(e) => set('q', e.target.value)} placeholder="Search the menu" className="field pl-12" />
        </label>
        <label className="flex min-h-11 items-center gap-2.5">
          <input type="checkbox" checked={vegan} onChange={(e) => set('vegan', e.target.checked ? '1' : null)} className="h-5 w-5 accent-terracotta" />
          Vegan
        </label>
        <label className="flex min-h-11 items-center gap-2.5">
          <input type="checkbox" checked={noNuts} onChange={(e) => set('nuts', e.target.checked ? '0' : null)} className="h-5 w-5 accent-terracotta" />
          No nuts in recipe
        </label>
        <label className="flex items-center gap-3 sm:ml-auto">
          <span className="text-cocoa">Sort</span>
          <select value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? null : e.target.value)} className="field w-auto">
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-5 text-cocoa" role="status">
        {results.length} {results.length === 1 ? 'bake' : 'bakes'}
      </p>

      {results.length > 0 ? (
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {results.map((p, i) => (
            <li key={p.slug} className="animate-page">
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <h2 className="text-3xl">Nothing matches that mix</h2>
          <p className="mt-3 text-cocoa">Try a different word, or clear the filters and browse it all.</p>
          <button type="button" onClick={() => setParams({}, { replace: true })} className="btn btn-main mt-6">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
