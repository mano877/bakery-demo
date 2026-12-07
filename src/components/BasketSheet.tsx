import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBasket } from '../context/BasketContext';
import { money } from '../lib/format';
import { Photo } from './Photo';
import { QtyStepper } from './QtyStepper';
import { Sheet } from './Sheet';

export function BasketSheet() {
  const { lines, total, count, dispatch, isOpen, setOpen } = useBasket();
  const close = () => setOpen(false);

  return (
    <Sheet open={isOpen} onClose={close} label="Your order">
      <header className="flex items-center justify-between px-6 pt-5 pb-4">
        <h2 className="text-3xl">Your order</h2>
        <button type="button" onClick={close} aria-label="Close order" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-dough">
          <X className="h-5 w-5" />
        </button>
      </header>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-start px-6 pt-6">
          <p className="max-w-xs text-cocoa">Nothing here yet. Add a loaf, a box of something sweet, or a cake for the weekend.</p>
          <Link to="/menu" onClick={close} className="btn btn-main mt-6">
            Browse the menu
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-6">
            {lines.map((l) => (
              <li key={`${l.slug}-${l.option}`} className="flex gap-4 border-t border-crust/15 py-5">
                <Link to={`/menu/${l.slug}`} onClick={close} tabIndex={-1} aria-hidden className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                  <Photo name={l.product.image} alt="" sizes="80px" />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-3">
                    <Link to={`/menu/${l.slug}`} onClick={close} className="leading-snug font-semibold hover:text-terracotta">
                      {l.product.name}
                    </Link>
                    <span className="font-semibold tabular-nums">{money(l.total)}</span>
                  </div>
                  <p className="mb-2 text-cocoa">{l.optionName}</p>
                  <QtyStepper value={l.qty} min={0} label={l.product.name} onChange={(qty) => dispatch({ type: 'setQty', slug: l.slug, option: l.option, qty })} />
                </div>
              </li>
            ))}
          </ul>
          <footer className="border-t border-crust/15 bg-flour px-6 py-5">
            <p className="flex items-baseline justify-between">
              <span>
                Estimate for {count} {count === 1 ? 'item' : 'items'}
              </span>
              <span className="font-display text-2xl tabular-nums">{money(total)}</span>
            </p>
            <Link to="/contact?type=order" onClick={close} className="btn btn-main mt-4 w-full">
              Choose a collection time
            </Link>
            <p className="mt-3 text-center text-sm text-cocoa">No payment online. This is a demo shop.</p>
          </footer>
        </>
      )}
    </Sheet>
  );
}
