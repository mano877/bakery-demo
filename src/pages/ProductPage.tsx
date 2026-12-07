import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { QtyStepper } from '../components/QtyStepper';
import { useBasket } from '../context/BasketContext';
import { categoryLabel, findProduct, products, type Product } from '../data/catalog';
import { useNow } from '../hooks/useNow';
import { usePageTitle } from '../hooks/usePageTitle';
import { bakeBoard } from '../lib/bakeBoard';
import { money } from '../lib/format';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const product = findProduct(useParams().slug);
  // Keyed so the chosen size and quantity reset between products.
  return product ? <ProductView key={product.slug} product={product} /> : <NotFoundPage />;
}

function ProductView({ product }: { product: Product }) {
  usePageTitle(product.name);
  const { dispatch, setOpen } = useBasket();
  const [option, setOption] = useState(0);
  const [qty, setQty] = useState(1);
  const bake = bakeBoard(useNow()).find((r) => r.product === product);
  const related = [...products.filter((p) => p.category === product.category), ...products.filter((p) => p.favourite)]
    .filter((p, i, all) => p !== product && all.indexOf(p) === i)
    .slice(0, 4);

  const add = () => {
    dispatch({ type: 'add', line: { slug: product.slug, option, qty } });
    setOpen(true);
  };

  const facts = [
    { label: 'Contains', value: product.contains.join(', ') },
    { label: 'Keeps', value: product.keeps },
    { label: 'Notice', value: product.notice ? `${product.notice} days` : 'Order by 4 pm the day before' },
    ...(bake ? [{ label: 'Out of the oven', value: `${bake.time} on bake days` }] : []),
  ];

  return (
    <>
      <div className="wrap pt-4 pb-20 lg:pt-8 lg:pb-28">
        <nav aria-label="Breadcrumb" className="flex gap-2 py-2 text-cocoa">
          <Link to="/menu" className="tap hover:text-terracotta">
            Menu
          </Link>
          <span aria-hidden>/</span>
          <Link to={`/menu?category=${product.category}`} className="tap hover:text-terracotta">
            {categoryLabel(product.category)}
          </Link>
        </nav>

        <div className="mt-3 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="arch aspect-[4/5] max-h-[80svh] w-full bg-dough lg:sticky lg:top-24 lg:self-start">
            <Photo name={product.image} alt={product.alt} priority sizes="(min-width: 1024px) 52vw, 100vw" />
          </div>

          <div className="lg:py-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl">{product.name}</h1>
            <p className="mt-4 font-display text-3xl text-terracotta tabular-nums" aria-live="polite">
              {money(product.options[option].price)}
            </p>
            <p className="mt-6 max-w-prose text-lg text-cocoa">{product.description}</p>

            <fieldset className="mt-8">
              <legend className="mb-3 font-semibold">{product.optionLabel}</legend>
              <div className="flex flex-wrap gap-2.5">
                {product.options.map((o, i) => (
                  <label
                    key={o.name}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl bg-flour px-5 py-2 ring-[1.5px] ring-crust/20 transition-shadow duration-300 ring-inset hover:ring-crust/60 has-checked:bg-dough has-checked:ring-2 has-checked:ring-terracotta has-focus-visible:outline-3 has-focus-visible:outline-caramel"
                  >
                    <input type="radio" name="option" checked={i === option} onChange={() => setOption(i)} className="sr-only" />
                    <span className="font-semibold">{o.name}</span>
                    <span className="text-cocoa tabular-nums">{money(o.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QtyStepper value={qty} onChange={setQty} label={product.name} />
              <button type="button" onClick={add} className="btn btn-main flex-1 sm:flex-none sm:px-9">
                Add to order, {money(product.options[option].price * qty)}
              </button>
            </div>
            {product.category === 'cakes' && (
              <p className="mt-5">
                Want it personalised?{' '}
                <Link to={`/contact?type=cake&about=${product.slug}`} className="link">
                  Ask about this cake
                </Link>
              </p>
            )}

            <dl className="mt-10 border-b border-crust/15">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[9rem_1fr] gap-4 border-t border-crust/15 py-3.5">
                  <dt className="text-cocoa">{f.label}</dt>
                  <dd className="font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-cocoa">Everything is made in one kitchen that handles nuts, gluten, milk, egg, soy and sesame.</p>
          </div>
        </div>
      </div>

      <section aria-labelledby="related" className="bg-flour py-16 lg:py-24">
        <div className="wrap">
          <h2 id="related" className="text-3xl sm:text-4xl">
            Goes in the same box
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
