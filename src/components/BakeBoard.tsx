import { Link } from 'react-router-dom';
import { useNow } from '../hooks/useNow';
import { bakeBoard, type BakeStatus } from '../lib/bakeBoard';
import { money } from '../lib/format';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

const statusText: Record<BakeStatus, string> = { out: 'Out now', oven: 'In the oven', later: 'Later today' };

/** The morning's timetable, kept in step with the visitor's own clock. */
export function BakeBoard() {
  const now = useNow();
  const rows = bakeBoard(now);

  return (
    <section id="board" aria-labelledby="board-title" className="scroll-mt-20 bg-crust text-flour">
      <div className="wrap grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="board-title" className="text-4xl sm:text-5xl lg:text-6xl">
            What’s coming out, and when
          </h2>
          <p className="mt-5 max-w-md text-flour/80">
            We bake in small rounds from half past six. It is{' '}
            <time className="font-semibold text-honey">{now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</time> where you are, so here is how a bake day looks right now.
          </p>
          <div className="mt-10 hidden aspect-[5/4] max-w-md overflow-hidden rounded-[1.75rem] lg:block">
            <Photo name="bread-shelves" alt="Dark loaves and baguettes lined up on bakery shelves" />
          </div>
        </Reveal>

        <ul className="border-b border-flour/15">
          {rows.map(({ product, time, status }) => (
            <li key={product.slug} className="border-t border-flour/15">
              <Link
                to={`/menu/${product.slug}`}
                className="group grid grid-cols-[4.75rem_1fr_auto] items-center gap-x-3 py-3 transition-[padding,background-color] duration-500 ease-rise hover:bg-flour/5 hover:pl-3 sm:grid-cols-[6rem_1fr_8rem_4rem] sm:gap-x-5"
              >
                <span className={`tabular-nums ${status === 'out' ? 'text-flour/60' : 'text-honey'}`}>{time}</span>
                <span className="font-display text-lg leading-tight transition-colors group-hover:text-honey sm:text-2xl">{product.name}</span>
                <span
                  className={`justify-self-end rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap sm:justify-self-start ${
                    status === 'oven' ? 'bg-terracotta text-flour' : status === 'out' ? 'bg-honey text-crust' : 'text-flour/70 ring-1 ring-flour/25 ring-inset'
                  }`}
                >
                  {statusText[status]}
                </span>
                <span className="hidden text-right text-flour/80 tabular-nums sm:block">{money(product.options[0].price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
