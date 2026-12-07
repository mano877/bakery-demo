import { Menu, ShoppingBasket, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { navLinks, site } from '../config/site';
import { useBasket } from '../context/BasketContext';
import { useToast } from '../context/ToastContext';
import { categories } from '../data/catalog';
import { BasketSheet } from './BasketSheet';
import { Logo } from './Logo';
import { ScrollManager } from './ScrollManager';
import { Sheet } from './Sheet';

function Header() {
  const { count, setOpen } = useBasket();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6 lg:h-20">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `py-2 font-semibold underline decoration-2 underline-offset-8 transition-colors duration-300 hover:decoration-caramel ${isActive ? 'decoration-terracotta' : 'decoration-transparent'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Open your order, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="flex h-11 items-center gap-2 rounded-full bg-crust px-3 font-semibold min-[360px]:px-4 text-flour transition-colors hover:bg-terracotta"
          >
            <ShoppingBasket className="h-5 w-5" />
            <span className="hidden sm:inline">Order</span>
            <span key={count} className="min-w-4 text-center text-honey tabular-nums">
              {count}
            </span>
          </button>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onClose={closeMenu} label="Site menu" side="left">
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between px-5">
          <Logo onClick={closeMenu} />
          <button type="button" onClick={closeMenu} aria-label="Close menu" className="-mr-2 flex h-11 w-11 items-center justify-center">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pt-6 pb-8">
          <ul className="space-y-1 font-display text-4xl">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={closeMenu} className="block py-2 active:text-terracotta">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 border-t border-crust/15 pt-5 text-lg">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/menu?category=${c.slug}`} onClick={closeMenu} className="block py-2 text-cocoa active:text-terracotta">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Sheet>
    </header>
  );
}

function Footer() {
  const toast = useToast();
  const item = 'inline-block max-lg:py-2 transition-colors hover:text-honey';
  return (
    <footer className="bg-crust text-flour/85">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 pt-16 pb-10 sm:gap-x-10 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr] lg:pt-20">
        <div className="text-flour max-sm:col-span-2">
          <Logo />
          <p className="mt-5 max-w-xs text-flour/80">Bread, pastry and cakes, baked through the morning and sold until they are gone.</p>
        </div>
        <nav aria-label="Menu categories">
          <h2 className="text-xl text-honey">Menu</h2>
          <ul className="mt-4 max-lg:mt-2 lg:space-y-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/menu?category=${c.slug}`} className={item}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-sm:order-last max-sm:col-span-2">
          <h2 className="text-xl text-honey">Find us</h2>
          <address className="mt-4 space-y-2 not-italic">
            <p>
              {site.address[1]}, {site.address[2]}
            </p>
            <p>{site.phone}</p>
            <p>{site.email}</p>
          </address>
          <p className="mt-2 text-sm text-flour/65">Placeholder details for this demo</p>
        </div>
        <div>
          <h2 className="text-xl text-honey">Follow</h2>
          <ul className="mt-4 max-lg:mt-2 lg:space-y-2">
            {site.socials.map((s) => (
              <li key={s}>
                <button type="button" className={item} onClick={() => toast(`Demo link: your ${s} page goes here`)}>
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-flour/15 py-6 text-sm text-flour/70">
        <p>Emberloaf is a fictional bakery. No orders are taken and no payments are processed.</p>
        <p>Demo website by EB Web Studio</p>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-crust px-5 py-3 text-flour focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" key={pathname} className="animate-page">
        <Outlet />
      </main>
      <Footer />
      <BasketSheet />
    </>
  );
}
