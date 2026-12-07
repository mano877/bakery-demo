import { Link } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { usePageTitle } from '../hooks/usePageTitle';

/** A loaf's real sequence, so the times carry information. */
const timeline = [
  { when: 'Noon, the day before', title: 'Feed the starter', text: 'Marge gets flour and warm water, and a few hours by the oven to wake up.' },
  { when: '5 pm', title: 'Mix and fold', text: 'Dough comes together by hand in the last hour of service. We fold it every thirty minutes until it holds itself up.' },
  { when: 'Overnight', title: 'Leave it alone', text: 'Twelve hours in the cold. This is where the flavour happens, and nobody has to do a thing.' },
  { when: '5:30 am', title: 'Score and bake', text: 'Straight from the cold onto hot stone, with steam for the first half and nerve for the second.' },
  { when: '6:30 am', title: 'Listen', text: 'A good crust crackles as it cools. We still stop to hear it.' },
];

const promises = [
  { title: 'Butter means butter', text: 'No blends and no margarine, in anything, ever.' },
  { title: 'Flour with a name', text: 'We buy from small mills and change our recipes when the harvest changes.' },
  { title: 'Nothing sits overnight', text: 'What is left at closing goes to neighbours who can use it, not back on the shelf.' },
];

export function AboutPage() {
  usePageTitle('Our story');
  return (
    <>
      <section className="wrap grid items-end gap-10 pt-8 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-28">
        <div className="lg:col-span-7 lg:self-center">
          <h1 className="text-[clamp(3rem,6.6vw,6rem)] leading-[0.98]">It started with a borrowed oven</h1>
          <div className="mt-8 max-w-xl space-y-5 text-lg text-cocoa">
            <p>
              Two friends, one pizzeria that closed on Mondays, and forty loaves sold from a folding table. By the third Monday there was a queue. By the next spring there was a lease.
            </p>
            <p>
              Emberloaf is still small on purpose. We know the names of most people who come in before eight, and we would rather sell out than bake something that isn’t ready.
            </p>
          </div>
        </div>
        <div className="arch aspect-[3/4] lg:col-span-5">
          <Photo name="croissant-basket" alt="A basket piled with croissants in a cosy shop" priority sizes="(min-width: 1024px) 42vw, 100vw" />
        </div>
      </section>

      <section aria-labelledby="loaf" className="bg-terracotta text-flour">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <h2 id="loaf" className="text-4xl sm:text-5xl lg:sticky lg:top-32 lg:self-start lg:text-6xl">
            A loaf takes nineteen hours
          </h2>
          <ol>
            {timeline.map((t) => (
              <Reveal as="li" key={t.title} className="grid gap-1 border-t border-flour/30 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="font-semibold text-honey">{t.when}</p>
                <div>
                  <h3 className="text-2xl">{t.title}</h3>
                  <p className="mt-2 max-w-lg">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="promises" className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <Reveal className="aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:aspect-auto">
          <Photo name="shop-window" alt="Glass counter stacked with pretzels, pastries and bread" sizes="(min-width: 1024px) 50vw, 100vw" />
        </Reveal>
        <Reveal delay={100}>
          <h2 id="promises" className="text-4xl sm:text-5xl">
            Three things we won’t budge on
          </h2>
          <dl className="mt-8 space-y-7">
            {promises.map((p) => (
              <div key={p.title}>
                <dt className="font-display text-2xl text-terracotta">{p.title}</dt>
                <dd className="mt-1 text-lg text-cocoa">{p.text}</dd>
              </div>
            ))}
          </dl>
          <Link to="/menu" className="btn btn-main mt-10">
            See what we bake
          </Link>
        </Reveal>
      </section>
    </>
  );
}
