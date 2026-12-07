import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBasket } from '../context/BasketContext';
import { useToast } from '../context/ToastContext';
import type { Product } from '../data/catalog';
import { money } from '../lib/format';
import { Photo } from './Photo';

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { dispatch } = useBasket();
  const toast = useToast();
  const [first] = product.options;

  const add = () => {
    dispatch({ type: 'add', line: { slug: product.slug, option: 0, qty: 1 } });
    toast(`${product.name} added to your order`);
  };

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-dough transition-[border-radius] duration-700 ease-rise group-hover:rounded-t-[50%]">
        <Photo name={product.image} alt={product.alt} priority={priority} className="transition-transform duration-1000 ease-rise group-hover:scale-105" />
        {product.notice && (
          <p className="absolute bottom-3 left-3 rounded-full bg-flour px-3 py-1 text-sm font-semibold">{product.notice} days’ notice</p>
        )}
      </div>
      <div className="mt-4 flex flex-1 items-start justify-between gap-3">
        <div className="flex h-full min-w-0 flex-col sm:block">
          <h3 className="text-xl sm:text-[1.4rem]">
            {/* The stretched link makes the whole card clickable without nesting the add button in it. */}
            <Link to={`/menu/${product.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-terracotta">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 hidden leading-snug text-cocoa sm:block">{product.short}</p>
          {/* On phones the button sits beside the price, so the name gets the full width. */}
          <p className="mt-auto pt-1.5 font-semibold tabular-nums max-sm:flex max-sm:min-h-12 max-sm:items-center max-sm:gap-1 sm:mt-1.5 sm:pt-0">
            {product.options.some((o) => o.price > first.price) && <span className="font-normal text-cocoa">From </span>}
            {money(first.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={add}
          aria-label={`Add ${product.name} to order`}
          className="absolute right-0 bottom-0 z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dough transition-[background-color,color,rotate] duration-300 hover:rotate-90 sm:relative hover:bg-terracotta hover:text-flour"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>
    </article>
  );
}
