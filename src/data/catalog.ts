export type Category = 'bread' | 'pastry' | 'cakes' | 'tarts' | 'small-bakes';

export interface Option {
  name: string;
  price: number;
}

export interface Product {
  slug: string;
  name: string;
  category: Category;
  /** One line for cards. */
  short: string;
  description: string;
  /** File name in public/images. */
  image: string;
  alt: string;
  /** What the options describe, e.g. "Size". The first option is the default. */
  optionLabel: string;
  options: Option[];
  contains: string[];
  keeps: string;
  /** When it leaves the oven, 24h HH:MM. Items with a time appear on the bake board. */
  bakedAt?: string;
  /** Days of notice needed. */
  notice?: number;
  vegan?: boolean;
  favourite?: boolean;
}

export const categories: { slug: Category; label: string; blurb: string; image: string }[] = [
  { slug: 'bread', label: 'Bread', blurb: 'Slow dough, dark crust', image: 'country-sourdough' },
  { slug: 'pastry', label: 'Pastry', blurb: 'Rolled, folded, rested', image: 'cinnamon-swirl' },
  { slug: 'cakes', label: 'Cakes', blurb: 'Finished by hand, to order', image: 'blackberry-lilac-cake' },
  { slug: 'tarts', label: 'Tarts and pies', blurb: 'Crisp all the way under', image: 'lemon-meringue-tart' },
  { slug: 'small-bakes', label: 'Small bakes', blurb: 'For pockets and lunchboxes', image: 'chunk-cookies' },
];

const cakeSizes = (six: number, eight: number, ten: number): Option[] => [
  { name: '6 inch, serves 8', price: six },
  { name: '8 inch, serves 14', price: eight },
  { name: '10 inch, serves 24', price: ten },
];

const singleOrSix = (one: number, six: number): Option[] => [
  { name: 'Single', price: one },
  { name: 'Box of 6', price: six },
];

export const products: Product[] = [
  {
    slug: 'country-sourdough',
    name: 'Country Sourdough',
    category: 'bread',
    short: 'Our everyday loaf: open crumb, blistered crust.',
    description:
      'The loaf we built the bakery around. Wheat flour with a little whole rye, proved overnight in the cold and baked hard until the crust sings. Good on day one, better as toast on day three.',
    image: 'country-sourdough',
    alt: 'Round sourdough loaf with a floured, deeply split crust on dark wood',
    optionLabel: 'Loaf',
    options: [
      { name: 'Whole', price: 9.5 },
      { name: 'Sliced', price: 9.5 },
      { name: 'Half', price: 5.25 },
    ],
    contains: ['Wheat', 'Rye'],
    keeps: '4 days, cut side down on a board',
    bakedAt: '06:30',
    vegan: true,
    favourite: true,
  },
  {
    slug: 'harvest-rye',
    name: 'Harvest Rye Round',
    category: 'bread',
    short: 'Dense, malty rye with a crackled top.',
    description:
      'Mostly rye, sweetened only by a long, warm soak of the grain. The flour on top cracks in the oven and no two come out alike. Slice it thin and be generous with the butter.',
    image: 'harvest-rye',
    alt: 'Three rustic rye loaves, some seeded, with ears of wheat',
    optionLabel: 'Loaf',
    options: [
      { name: 'Plain', price: 10 },
      { name: 'Seeded', price: 10.75 },
    ],
    contains: ['Rye', 'Wheat'],
    keeps: '6 days, well wrapped',
    bakedAt: '07:45',
    vegan: true,
  },
  {
    slug: 'walnut-malt-loaf',
    name: 'Walnut Malt Loaf',
    category: 'bread',
    short: 'Toasted walnuts and dark malt. Made for cheese.',
    description:
      'A long oval loaf with malted flour and walnuts toasted in our oven that same morning. We like it with a sharp cheese and nothing else.',
    image: 'malted-rye',
    alt: 'Dark oval loaf cut into slices on a wooden board',
    optionLabel: 'Loaf',
    options: [
      { name: 'Whole', price: 10.5 },
      { name: 'Sliced', price: 10.5 },
    ],
    contains: ['Wheat', 'Barley', 'Walnuts'],
    keeps: '4 days',
    vegan: true,
  },
  {
    slug: 'butter-milk-loaf',
    name: 'Butter Milk Loaf',
    category: 'bread',
    short: 'Cloud-soft, glossy and pulled apart in strands.',
    description:
      'Three rolls of enriched dough proved shoulder to shoulder in one tin. Soft enough to eat plain, sturdy enough for the best French toast you will make this year.',
    image: 'milk-loaf',
    alt: 'Glossy golden milk bread loaf on a wooden plate',
    optionLabel: 'Loaf',
    options: [
      { name: 'Whole', price: 8.5 },
      { name: 'Sliced', price: 8.5 },
    ],
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: '3 days',
    bakedAt: '09:15',
  },
  {
    slug: 'morning-baguette',
    name: 'Morning Baguette',
    category: 'bread',
    short: 'Thin crust, creamy middle. Gone by noon.',
    description:
      'Flour, water, salt, yeast and a day of patience. It is only really itself for a few hours, so buy it for today and eat the end on the way home.',
    image: 'baguette',
    alt: 'Row of golden baguettes on baking paper',
    optionLabel: 'Quantity',
    options: [
      { name: 'Single', price: 4 },
      { name: 'Three', price: 11 },
    ],
    contains: ['Wheat'],
    keeps: 'Today',
    bakedAt: '07:00',
    vegan: true,
  },
  {
    slug: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'pastry',
    short: 'Three days in the making, gone in four bites.',
    description:
      'Cultured butter folded through a lightly sweet dough, rested between every turn. The outside shatters and the inside pulls apart in honeycomb sheets.',
    image: 'butter-croissant',
    alt: 'Tray of glossy, deeply golden croissants',
    optionLabel: 'Quantity',
    options: singleOrSix(4.25, 24),
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: 'Today, or 5 minutes in a hot oven tomorrow',
    bakedAt: '07:15',
    favourite: true,
  },
  {
    slug: 'cinnamon-swirl',
    name: 'Cinnamon Swirl',
    category: 'pastry',
    short: 'Dark cinnamon butter, crunchy pearl sugar.',
    description:
      'Soft dough spread right to the edges with cinnamon butter, rolled tight and baked until the sugar catches. The middle is the prize. We will not judge how you get there.',
    image: 'cinnamon-swirl',
    alt: 'Cinnamon swirls topped with pearl sugar on a dark tray',
    optionLabel: 'Quantity',
    options: singleOrSix(4.75, 27),
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: '2 days, warmed through',
    bakedAt: '08:30',
    favourite: true,
  },
  {
    slug: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'pastry',
    short: 'Croissant dough around two batons of dark chocolate.',
    description:
      'The same three-day dough as our croissant, wrapped around two sticks of dark chocolate that stay just molten until about ten o’clock.',
    image: 'pain-au-chocolat',
    alt: 'Trays of golden pain au chocolat fresh from the oven',
    optionLabel: 'Quantity',
    options: singleOrSix(4.75, 27),
    contains: ['Wheat', 'Milk', 'Egg', 'Soy'],
    keeps: 'Today',
    bakedAt: '08:00',
  },
  {
    slug: 'strawberry-meadow-cake',
    name: 'Strawberry Meadow Cake',
    category: 'cakes',
    short: 'Vanilla sponge, cream, strawberries, chamomile.',
    description:
      'Layers of vanilla sponge with whipped cream cheese and strawberry compote, barely iced so the cake shows through. Finished with fresh berries and chamomile on the morning you collect.',
    image: 'strawberry-naked-cake',
    alt: 'Semi-naked cake topped with strawberries and small white flowers',
    optionLabel: 'Size',
    options: cakeSizes(58, 78, 112),
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: '2 days, chilled',
    notice: 3,
    favourite: true,
  },
  {
    slug: 'midnight-ganache-cake',
    name: 'Midnight Ganache Cake',
    category: 'cakes',
    short: 'Dark sponge, whipped ganache, a proper drip.',
    description:
      'Cocoa sponge soaked with coffee syrup, filled and covered with whipped ganache, then finished with a poured chocolate edge and piped rosettes. Serious, but not sombre.',
    image: 'chocolate-drip-cake',
    alt: 'Chocolate cake with ganache drip and piped rosettes on a stand',
    optionLabel: 'Size',
    options: cakeSizes(56, 76, 108),
    contains: ['Wheat', 'Milk', 'Egg', 'Soy'],
    keeps: '4 days, cool room',
    notice: 3,
    favourite: true,
  },
  {
    slug: 'blackberry-lilac-cake',
    name: 'Blackberry and Lilac Cake',
    category: 'cakes',
    short: 'Almond sponge, blackberries, seasonal blossom.',
    description:
      'A tender almond sponge with soft vanilla buttercream and a crown of blackberries. We dress it with whatever edible blossom is at its best, which is lilac for a few lucky weeks.',
    image: 'blackberry-lilac-cake',
    alt: 'Cream-iced cake crowned with blackberries and lilac on a green stand',
    optionLabel: 'Size',
    options: cakeSizes(62, 84, 118),
    contains: ['Wheat', 'Milk', 'Egg', 'Almonds'],
    keeps: '2 days, chilled',
    notice: 4,
  },
  {
    slug: 'vanilla-chocolate-cake',
    name: 'Vanilla and Dark Chocolate Cake',
    category: 'cakes',
    short: 'Clean vanilla buttercream, glossy chocolate edge.',
    description:
      'For tables that cannot agree. Vanilla bean sponge under smooth buttercream, with dark chocolate poured over the edge and shaved on top.',
    image: 'vanilla-drip-cake',
    alt: 'Smooth white cake with a dark chocolate drip on a white stand',
    optionLabel: 'Size',
    options: cakeSizes(54, 74, 106),
    contains: ['Wheat', 'Milk', 'Egg', 'Soy'],
    keeps: '3 days, cool room',
    notice: 3,
  },
  {
    slug: 'milk-chocolate-mousse-cake',
    name: 'Milk Chocolate Mousse Cake',
    category: 'cakes',
    short: 'Silky mousse on a dark, fudgy base.',
    description:
      'A fudgy chocolate base under a deep layer of milk chocolate mousse, set cold and glazed. Crisp chocolate pearls on top keep things interesting.',
    image: 'mousse-cake',
    alt: 'Layered chocolate mousse cake with a glossy glaze and chocolate pearls',
    optionLabel: 'Size',
    options: [
      { name: '8 inch, serves 12', price: 64 },
      { name: '10 inch, serves 20', price: 92 },
    ],
    contains: ['Wheat', 'Milk', 'Egg', 'Soy'],
    keeps: '3 days, chilled',
    notice: 2,
  },
  {
    slug: 'orchard-wedding-cake',
    name: 'Orchard Wedding Cake',
    category: 'cakes',
    short: 'Tiers of soft buttercream with armfuls of berries.',
    description:
      'Three tiers in up to three flavours, textured by hand and dressed on site with strawberries, blueberries and mint. Prices are a starting point. We begin with a tasting and a conversation.',
    image: 'tiered-berry-cake',
    alt: 'Tiered white cake cascading with strawberries and blueberries',
    optionLabel: 'Guests',
    options: [
      { name: 'Serves 60', price: 420 },
      { name: 'Serves 90', price: 560 },
      { name: 'Serves 120', price: 690 },
    ],
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: 'Best on the day',
    notice: 28,
  },
  {
    slug: 'lemon-meringue-tart',
    name: 'Lemon Meringue Tart',
    category: 'tarts',
    short: 'Sharp curd under torched meringue.',
    description:
      'Properly sharp lemon curd in a thin, crisp shell, under waves of meringue we torch by hand. Balanced to make you want a second slice.',
    image: 'lemon-meringue-tart',
    alt: 'Lemon tart with swirled, toasted meringue and one slice cut',
    optionLabel: 'Size',
    options: [
      { name: 'Slice', price: 7.5 },
      { name: 'Whole, serves 10', price: 46 },
    ],
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: 'Today',
    favourite: true,
  },
  {
    slug: 'apple-lattice-pie',
    name: 'Apple Lattice Pie',
    category: 'tarts',
    short: 'Two kinds of apple, one very good crust.',
    description:
      'One apple that holds its shape and one that melts, with brown sugar and a little lemon. The lattice is woven by hand, so yours will have its own character.',
    image: 'apple-lattice-pie',
    alt: 'Whole apple pie with a golden woven lattice crust, from above',
    optionLabel: 'Size',
    options: [
      { name: 'Slice', price: 7 },
      { name: 'Whole, serves 8', price: 38 },
    ],
    contains: ['Wheat', 'Milk'],
    keeps: '3 days',
    bakedAt: '10:30',
    favourite: true,
  },
  {
    slug: 'orange-blackberry-tartlet',
    name: 'Orange and Blackberry Tartlet',
    category: 'tarts',
    short: 'Seeded shell, vanilla cream, fresh fruit.',
    description:
      'A dark, seeded shell filled with lightly set vanilla cream, then orange, blackberry and a sprig of rosemary. Small enough to count as breakfast.',
    image: 'citrus-tartlets',
    alt: 'Small tarts topped with orange slices, blackberries and rosemary',
    optionLabel: 'Quantity',
    options: [
      { name: 'Single', price: 7.25 },
      { name: 'Box of 4', price: 27 },
    ],
    contains: ['Wheat', 'Milk', 'Egg', 'Sesame'],
    keeps: 'Today',
  },
  {
    slug: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    category: 'tarts',
    short: 'Baked low and slow, under glossy blueberries.',
    description:
      'A dense, creamy cheesecake on a buttery crust. The blueberries are cooked only until they burst, so they still taste like blueberries.',
    image: 'blueberry-cheesecake',
    alt: 'Slice of cheesecake with blueberry topping on a ceramic plate',
    optionLabel: 'Size',
    options: [
      { name: 'Slice', price: 8 },
      { name: 'Whole, serves 12', price: 62 },
    ],
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: '3 days, chilled',
  },
  {
    slug: 'dark-chunk-cookie',
    name: 'Dark Chunk Cookie',
    category: 'small-bakes',
    short: 'Oats, broken chocolate, crisp edge, soft centre.',
    description:
      'We rest the dough for a day and break the chocolate by hand, so there are shards as well as puddles. One is a snack. Two is a decision.',
    image: 'chunk-cookies',
    alt: 'Large chocolate chunk cookies broken open on baking paper',
    optionLabel: 'Quantity',
    options: singleOrSix(3.75, 21),
    contains: ['Wheat', 'Oats', 'Milk', 'Egg', 'Soy'],
    keeps: '3 days in a tin',
    bakedAt: '11:30',
    favourite: true,
  },
  {
    slug: 'macaron-box',
    name: 'Macaron Box',
    category: 'small-bakes',
    short: 'Crisp shell, chewy middle, flavours by the season.',
    description:
      'A mixed box of whatever we are most pleased with this week. Expect salted caramel, raspberry and vanilla, with one surprise.',
    image: 'macarons',
    alt: 'Rows of pastel macarons in caramel, pink, cream and blue',
    optionLabel: 'Box',
    options: [
      { name: 'Box of 6', price: 17 },
      { name: 'Box of 12', price: 32 },
    ],
    contains: ['Almonds', 'Egg', 'Milk'],
    keeps: '4 days, chilled',
  },
  {
    slug: 'double-fudge-brownie',
    name: 'Double Fudge Brownie',
    category: 'small-bakes',
    short: 'Barely set, with warm chocolate poured over.',
    description:
      'More chocolate than flour. We pull the tray while the middle still trembles and let it settle into something close to truffle.',
    image: 'brownies',
    alt: 'Stack of fudgy brownies with melted chocolate poured over',
    optionLabel: 'Quantity',
    options: singleOrSix(5, 28),
    contains: ['Wheat', 'Milk', 'Egg', 'Soy'],
    keeps: '5 days in a tin',
    bakedAt: '12:15',
  },
  {
    slug: 'red-velvet-cupcake',
    name: 'Red Velvet Cupcake',
    category: 'small-bakes',
    short: 'Cocoa crumb under cream cheese frosting.',
    description:
      'A soft buttermilk crumb with just enough cocoa, under a tall swirl of cream cheese frosting and a shower of cake crumbs.',
    image: 'red-velvet-cupcake',
    alt: 'Red velvet cupcake with swirled frosting on a wooden board',
    optionLabel: 'Quantity',
    options: singleOrSix(5.25, 30),
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: '2 days, chilled',
  },
  {
    slug: 'strawberry-cream-cupcake',
    name: 'Strawberry Cream Cupcake',
    category: 'small-bakes',
    short: 'Vanilla sponge, strawberry cream, white chocolate.',
    description:
      'A light vanilla sponge with strawberry cream, a ribbon of white chocolate and a fresh berry on top. The one that always goes first at parties.',
    image: 'strawberry-cupcakes',
    alt: 'Vanilla cupcake with strawberry cream and a gold fork',
    optionLabel: 'Quantity',
    options: singleOrSix(5.25, 30),
    contains: ['Wheat', 'Milk', 'Egg', 'Soy'],
    keeps: 'Today',
  },
  {
    slug: 'blueberry-muffin',
    name: 'Blueberry Breakfast Muffin',
    category: 'small-bakes',
    short: 'Craggy top, plenty of fruit, not too sweet.',
    description:
      'Made with yoghurt so the crumb stays tender, and with enough blueberries that some always escape down the side.',
    image: 'blueberry-muffins',
    alt: 'Three blueberry muffins on a white plate',
    optionLabel: 'Quantity',
    options: singleOrSix(4.25, 24),
    contains: ['Wheat', 'Milk', 'Egg'],
    keeps: '2 days',
    bakedAt: '09:45',
  },
];

export const findProduct = (slug?: string) => products.find((p) => p.slug === slug);
export const categoryLabel = (slug: Category) => categories.find((c) => c.slug === slug)!.label;
export const hasNuts = (p: Product) => p.contains.some((c) => c === 'Almonds' || c === 'Walnuts');

export const sortOptions = [
  { value: 'featured', label: 'Our order' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'name', label: 'Name, A to Z' },
] as const;

export interface Filters {
  category?: string | null;
  vegan?: boolean;
  noNuts?: boolean;
  query?: string | null;
  sort?: string | null;
}

export function filterProducts({ category, vegan, noNuts, query, sort }: Filters, list = products) {
  const q = query?.trim().toLowerCase();
  const out = list.filter(
    (p) =>
      (!category || p.category === category) &&
      (!vegan || p.vegan) &&
      (!noNuts || !hasNuts(p)) &&
      (!q || `${p.name} ${p.short} ${categoryLabel(p.category)}`.toLowerCase().includes(q)),
  );
  if (sort === 'price-asc') out.sort((a, b) => a.options[0].price - b.options[0].price);
  if (sort === 'price-desc') out.sort((a, b) => b.options[0].price - a.options[0].price);
  if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}
