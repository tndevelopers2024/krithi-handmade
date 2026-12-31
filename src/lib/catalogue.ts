/**
 * The shop: every design comes in every piece type.
 * PRICES AND DETAILS ARE SAMPLES. Replace them with the real ones before launch.
 * Photos: /public/products/<design>-<type>.jpg, plus <design>-set.jpg for the full set.
 */
export const types = [
  { slug: "journal", name: "Journals", one: "journal", price: 450, summary: "A hardcover journal with the design in gold across the front.", details: ["Hard cover", "Design on the front cover"] },
  { slug: "bookmark", name: "Bookmarks", one: "bookmark", price: 120, summary: "A stiff bookmark with a tassel on a twisted cord.", details: ["Tassel on a cord", "Matches the journal"] },
  { slug: "notepad", name: "Notepads", one: "notepad", price: 180, summary: "Lined sheets for lists and messages, with the border on every page.", details: ["Lined pages", "Design on each sheet"] },
  { slug: "card", name: "Note cards", one: "note card", price: 60, summary: "A blank card for a thank you, a blessing or an invitation.", details: ["Blank writing space", "Pairs with the envelope"] },
  { slug: "envelope", name: "Envelopes", one: "envelope", price: 50, summary: "An envelope for cards, letters and gift money.", details: ["Pointed flap", "Pairs with the note card"] },
  { slug: "planner", name: "Desk planners", one: "desk planner", price: 320, summary: "A wide planner that keeps the week open on your desk.", details: ["Landscape layout", "Columns for the week"] },
] as const;

export type PieceType = (typeof types)[number];

/** `silk` is the page colour behind the design. Keep it dark enough for cream text. */
export const designs = [
  { slug: "paisley-maroon", name: "Paisley", colour: "maroon", silk: "#4a0d1c", line: "A mango paisley with a bird inside, in gold on maroon." },
  { slug: "peacock-violet", name: "Peacock coin", colour: "violet", silk: "#34126b", line: "Violet with a peacock in every gold coin, edged in red and temple green." },
  { slug: "peacock-orange", name: "Peacock border", colour: "orange", silk: "#a83a07", line: "Bright orange above a deep magenta border, with a row of gold peacocks." },
  { slug: "checks-green", name: "Gold checks", colour: "green", silk: "#14492a", line: "Green crossed with gold checks, finished with a purple border." },
  { slug: "flower-pink", name: "Flowering tree", colour: "pink", silk: "#970a59", line: "Rani pink with a gold tree in full flower." },
  { slug: "lamps-gold", name: "Peacock and lamps", colour: "old gold", silk: "#665409", line: "A peacock under hanging lamps, on old gold with a wine spine." },
  { slug: "yali-purple", name: "Yali and lotus", colour: "purple", silk: "#560f78", line: "Two yalis face each other over a lotus, under a temple arch." },
  { slug: "paisley-black", name: "Paisley", colour: "black", silk: "#0f1c18", line: "The mango paisley again, this time in gold on black." },
  { slug: "flower-maroon", name: "Flowering tree", colour: "maroon", silk: "#7c1122", line: "The flowering tree on maroon, with a garland border." },
  { slug: "flower-black", name: "Flowering tree", colour: "black", silk: "#1c1613", line: "The flowering tree on black, with a garland border." },
] as const;

export type Design = (typeof designs)[number];

export type Product = {
  slug: string;
  name: string;
  price: number;
  photo: string;
  type: PieceType;
  design: Design;
};

export const designName = (d: Design) => `${d.name} in ${d.colour}`;
export const setPhoto = (d: Design) => `/products/${d.slug}-set.jpg`;

export const products: Product[] = designs.flatMap((design) =>
  types.map((type) => ({
    slug: `${design.slug}-${type.slug}`,
    name: `${design.name} ${type.one}, ${design.colour}`,
    price: type.price,
    photo: `/products/${design.slug}-${type.slug}.jpg`,
    type,
    design,
  })),
);

export const setPrice = types.reduce((sum, t) => sum + t.price, 0);
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const designBySlug = (slug: string) => designs.find((d) => d.slug === slug);
export const typeBySlug = (slug: string) => types.find((t) => t.slug === slug);
export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
