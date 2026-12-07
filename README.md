# Emberloaf Bakehouse (Demo)

A responsive website for an artisan bakery, built as a portfolio piece by EB Web Studio.

> **This is a demo.** Emberloaf Bakehouse is a fictional brand and all contact details are placeholders. Forms check their fields and show a confirmation, but nothing is sent. There is no backend, login or payment.

## Features

- **Homepage**: arch-framed hero, a bake board that follows the time of day, favourites and a celebration cake section.
- **Menu**: 24 products. Filter by category, vegan or no nuts, search and sort. Filters are kept in the URL.
- **Product pages**: options, quantity and related bakes.
- **Basket**: slide-out panel saved in `localStorage`. It leads to an order request, not a checkout.
- **Contact**: order, celebration cake and question forms, with notice periods and Monday closing checked.
- **About** page and a 404 page.
- Keyboard-friendly menus and dialogs, and motion that respects the visitor's reduced-motion setting.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7 · lucide-react · Vitest + Testing Library. Fonts (Young Serif and Hanken Grotesk) are bundled through `@fontsource`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5181
npm test           # unit and component tests
npm run build      # type-check and production build to dist/
```

## Project structure

```
src/
  config/site.ts   Brand name, navigation and placeholder contact details
  data/            Typed catalogue and helpers
  components/      Reusable UI
  context/         Shared state
  hooks/  lib/     Small helpers
  pages/           One file per route
  test/            Vitest suite
```

## Customising

- **Brand and contact details**: `src/config/site.ts`, plus the title and description in `index.html`. Some page copy also mentions the brand.
- **Colours and fonts**: the `@theme` block in `src/index.css`.
- **Content**: `src/data/catalog.ts` holds the products. Each image needs `name.webp` and a smaller `name-sm.webp` in `public/images/`.
- **Forms**: connect a form service or API where the code says "Demo only".

## Image credits

Photography is from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license), then cropped and converted to WebP. The photographers and items shown have no connection to this demo. Sources are at `https://images.unsplash.com/photo-<id>`.

| File | Unsplash photo |
| --- | --- |
| country-sourdough | 1589367920969-ab8e050bbb04 |
| harvest-rye | 1509440159596-0249088772ff |
| malted-rye | 1549931319-a545dcf3bc73 |
| milk-loaf | 1620921568790-c1cf8984624c |
| baguette | 1568471173242-461f0a730452 |
| butter-croissant | 1623334044303-241021148842 |
| cinnamon-swirl | 1509365465985-25d11c17e812 |
| pain-au-chocolat | 1483695028939-5bb13f8648b0 |
| chocolate-drip-cake | 1578985545062-69928b1d9587 |
| strawberry-naked-cake | 1568827999250-3f6afff96e66 |
| blackberry-lilac-cake | 1559620192-032c4bc4674e |
| vanilla-drip-cake | 1588195538326-c5b1e9f80a1b |
| tiered-berry-cake | 1535141192574-5d4897c12636 |
| mousse-cake | 1602351447937-745cb720612f |
| lemon-meringue-tart | 1519915028121-7d3463d20b13 |
| apple-lattice-pie | 1572383672419-ab35444a6934 |
| citrus-tartlets | 1560180474-e8563fd75bab |
| blueberry-cheesecake | 1533134242443-d4fd215305ad |
| chunk-cookies | 1499636136210-6f4ee915583e |
| macarons | 1569864358642-9d1684040f43 |
| brownies | 1606313564200-e75d5e30476c |
| red-velvet-cupcake | 1614707267537-b85aaf00c4b7 |
| blueberry-muffins | 1607958996333-41aef7caefaa |
| strawberry-cupcakes | 1563729784474-d77dbb933a9e |
| shop-counter | 1517433670267-08bbd4be890f |
| shop-window | 1568254183919-78a4f43a2877 |
| baker-hands | 1486887396153-fa416526c108 |
| bread-shelves | 1579697096985-41fe1430e5df |
| croissant-basket | 1530610476181-d83430b64dcd |
| counter-cakes | 1534432182912-63863115e106 |
| croissant-dusting | 1555507036-ab1f4038808a |

## Deploying

`vercel.json` includes the rewrite that makes deep links work on Vercel.
