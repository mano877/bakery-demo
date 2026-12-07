import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BakeBoard } from '../components/BakeBoard';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { site } from '../config/site';
import { categories, products } from '../data/catalog';
import { useNow } from '../hooks/useNow';
import { usePageTitle } from '../hooks/usePageTitle';
import { nextBake } from '../lib/bakeBoard';

function Hero() {
  const next = nextBake(useNow());
  return (
    <section className="overflow-hidden">
      <div className="wrap grid items-end gap-x-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.02fr]">
        <div className="pt-8 pb-12 sm:pt-14 lg:self-center lg:py-16">
          <h1 className="text-[clamp(3.4rem,8.2vw,7.5rem)] leading-[0.95] tracking-[-0.03em]">Worth getting up for</h1>
          <p className="mt-7 max-w-[30rem] text-lg text-cocoa sm:text-xl">
            Slow bread, buttery pastry and cakes for the big days. We bake all morning, so there is nearly always something warm.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/menu" className="btn btn-main">
              Order for collection
            </Link>
            <a href="#board" className="btn btn-line">
              See today’s bakes
            </a>
          </div>
        </div>

        <div className="relative lg:h-full lg:pt-6">
          <div className="arch h-[112vw] max-h-[620px] w-full bg-dough lg:h-full lg:max-h-none">
            <Photo name="butter-croissant" alt="A tray of glossy, deeply golden croissants" priority sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <Link
            to={`/menu/${next.product.slug}`}
            className="group absolute bottom-6 left-1/2 flex w-[min(21rem,88%)] -translate-x-1/2 items-center gap-4 rounded-2xl bg-flour p-3 pr-5 shadow-[0_20px_50px_-20px_rgb(53_25_15/0.6)] transition-transform duration-500 ease-rise hover:-translate-y-1 lg:bottom-10"
          >
            <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
              <Photo name={next.product.image} alt="" sizes="64px" />
            </span>
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block text-cocoa">{next.today ? `Next out, ${next.time}` : `First out next bake day, ${next.time}`}</span>
              <span className="block leading-tight font-display text-lg">{next.product.name}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-terracotta transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section aria-labelledby="cat-title" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 id="cat-title" className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl">
          Start with what you’re hungry for
        </h2>
      </div>
      <ul className="no-scrollbar mt-10 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 sm:scroll-px-8 sm:px-8 lg:mx-auto lg:mt-14 lg:grid lg:max-w-[1320px] lg:grid-cols-5 lg:gap-5 lg:px-12">
        {categories.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={i * 70} className="w-[58vw] max-w-64 shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Link to={`/menu?category=${c.slug}`} className="group block">
              <div className="arch aspect-[3/4] bg-dough">
                <Photo name={c.image} alt="" sizes="(min-width: 1024px) 20vw, 58vw" className="transition-transform duration-1000 ease-rise group-hover:scale-108" />
              </div>
              <h3 className="mt-4 text-2xl transition-colors group-hover:text-terracotta">{c.label}</h3>
              <p className="text-cocoa">{c.blurb}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Favourites() {
  const favourites = products.filter((p) => p.favourite).slice(0, 8);
  return (
    <section aria-labelledby="fav-title" className="wrap pb-20 lg:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="fav-title" className="text-4xl sm:text-5xl lg:text-6xl">
          The ones we can’t take off
        </h2>
        <Link to="/menu" className="link">
          See all {products.length} bakes
        </Link>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
        {favourites.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 4) * 70}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function CakeFeature() {
  return (
    <section aria-labelledby="cake-title" className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-crust text-flour lg:min-h-[46rem] lg:items-center">
      <Photo name="strawberry-naked-cake" alt="Semi-naked cake with strawberries and chamomile on a wooden table" sizes="100vw" className="absolute inset-y-0 right-0 -z-20 object-[50%_30%] lg:w-[70%]!" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-crust via-crust/60 to-crust/5 lg:bg-gradient-to-r lg:from-crust lg:from-30% lg:via-crust/45 lg:via-50% lg:to-transparent lg:to-70%" />
      <Reveal className="wrap py-14">
        <h2 id="cake-title" className="max-w-[34rem] text-4xl sm:text-5xl lg:text-6xl">
          Tell us who it’s for. We’ll make the cake.
        </h2>
        <p className="mt-6 max-w-md text-lg text-flour/85">
          Birthdays, weddings, a very good Tuesday. Share the date, the guest count and a flavour they love, and we will come back with ideas and a price.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link to="/contact?type=cake" className="btn btn-light">
            Plan a cake
          </Link>
          <Link to="/menu?category=cakes" className="tap font-semibold underline decoration-honey decoration-2 underline-offset-[6px] hover:text-honey">
            See cakes and sizes
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function Story() {
  return (
    <section aria-labelledby="story-title" className="wrap grid items-center gap-10 py-20 lg:grid-cols-12 lg:py-32">
      <Reveal className="lg:col-span-6">
        <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:aspect-[5/4]">
          <Photo name="baker-hands" alt="A baker holding a warm round loaf in a linen cloth" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </Reveal>
      <Reveal delay={100} className="lg:col-span-5 lg:col-start-8">
        <h2 id="story-title" className="text-4xl sm:text-5xl">
          One oven, one starter, no shortcuts
        </h2>
        <p className="mt-6 text-lg text-cocoa">
          Emberloaf began with a borrowed oven and a jar of starter called Marge. The oven is ours now. Marge still runs the place. Every loaf begins with her the day before, because flavour takes a night’s sleep.
        </p>
        <Link to="/about" className="link mt-7 inline-block">
          Read our story
        </Link>
      </Reveal>
    </section>
  );
}

function Visit() {
  return (
    <section aria-labelledby="visit-title" className="bg-dough">
      <div className="grid lg:grid-cols-2">
        <div className="wrap py-16 lg:mr-0 lg:ml-auto lg:max-w-[660px] lg:py-28 lg:pr-16">
          <h2 id="visit-title" className="text-4xl sm:text-5xl">
            Come early, or order ahead
          </h2>
          <dl className="mt-8 max-w-md">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-6 border-t border-crust/20 py-3">
                <dt>{h.days}</dt>
                <dd className="font-semibold tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/menu" className="btn btn-main">
              Start an order
            </Link>
            <Link to="/contact" className="btn btn-line">
              Ask a question
            </Link>
          </div>
        </div>
        <div className="min-h-80 lg:min-h-0">
          <Photo name="shop-counter" alt="Bakery counter filled with rolls, loaves and baguettes" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  usePageTitle();
  return (
    <>
      <Hero />
      <BakeBoard />
      <Categories />
      <Favourites />
      <CakeFeature />
      <Story />
      <Visit />
    </>
  );
}
