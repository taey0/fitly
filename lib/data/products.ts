import { Product } from '../types'

// Real Unsplash fashion photo IDs. Format: images.unsplash.com/photo-{ID}?...
// Swap with real brand CDN URLs for production.
const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=480&h=600&fit=crop&q=80`

export const PRODUCTS: Product[] = [

  // ─── Women's Tops ────────────────────────────────────────────────────────
  {
    id: 'w-top-001',
    brand: 'ARKET',
    name: 'Relaxed Linen Shirt',
    price: 89,
    currency: 'USD',
    image: img('1594938298603-c8148c4b4357'),  // minimal linen shirt, off-white
    category: 'top',
    gender: 'women',
    styles: ['minimal', 'clean-casual', 'relaxed'],
    fits: ['relaxed', 'regular'],
    occasions: ['everyday', 'weekend', 'travel'],
    colors: ['white', 'beige', 'olive'],
    materials: ['linen', 'cotton'],
    description:
      'A beautifully proportioned linen shirt with an easy, relaxed silhouette. Effortless to wear, simple to style.',
    fitNotes:
      'Relaxed through the shoulders and chest. Slightly boxy. Size down for a more fitted look.',
    purchaseUrl: 'https://www.arket.com/en_usd/women/tops-blouses',
    storeIds: ['store-003'],
  },
  {
    id: 'w-top-002',
    brand: '& Other Stories',
    name: 'Ribbed Fitted Turtleneck',
    price: 55,
    currency: 'USD',
    image: img('1551028719-00167b16eac5'),  // ribbed knit, grey/neutral
    category: 'top',
    gender: 'women',
    styles: ['minimal', 'elegant', 'soft-classic'],
    fits: ['slim', 'regular'],
    occasions: ['everyday', 'office', 'evening'],
    colors: ['black', 'white', 'grey', 'navy'],
    materials: ['cotton', 'synthetic'],
    description:
      'A sleek ribbed turtleneck that sits cleanly on the body. A wardrobe standard that earns its place.',
    fitNotes: 'Slim fit. True to size. Slight stretch for comfort.',
    purchaseUrl: 'https://www.stories.com/en_usd/clothing/tops/turtlenecks',
    storeIds: ['store-002'],
  },
  {
    id: 'w-top-003',
    brand: 'COS',
    name: 'Boxy Woven Shirt',
    price: 95,
    currency: 'USD',
    image: img('1525507119028-ed4c629a60a3'),  // clean white button-up shirt
    category: 'top',
    gender: 'women',
    styles: ['minimal', 'structured', 'contemporary'],
    fits: ['regular', 'relaxed'],
    occasions: ['office', 'everyday', 'travel'],
    colors: ['white', 'black', 'beige'],
    materials: ['cotton'],
    description:
      'A refined woven shirt with clean construction and a modern boxy cut. Works tucked or open.',
    fitNotes: 'Relaxed through the body. Clean shoulder line.',
    purchaseUrl: 'https://www.cos.com/en_usd/women/womenswear/shirts.html',
    storeIds: ['store-001'],
  },

  // ─── Women's Bottoms ─────────────────────────────────────────────────────
  {
    id: 'w-btm-001',
    brand: 'Toteme',
    name: 'Wide-Leg Tailored Trousers',
    price: 395,
    currency: 'USD',
    image: img('1595341888016-a392ef81b7de'),  // wide-leg tailored trousers
    category: 'bottom',
    gender: 'women',
    styles: ['elegant', 'minimal', 'structured', 'contemporary'],
    fits: ['relaxed', 'regular'],
    occasions: ['office', 'evening', 'everyday'],
    colors: ['black', 'navy', 'beige', 'grey'],
    materials: ['wool', 'synthetic'],
    description:
      'Precisely tailored wide-leg trousers with a strong, elevated silhouette. The kind of trouser that defines an outfit.',
    fitNotes:
      'Wide through the leg. High-rise waist. True to size. Lengthens the figure.',
    purchaseUrl: 'https://toteme-studios.com/en/women/bottoms',
    storeIds: ['store-005'],
  },
  {
    id: 'w-btm-002',
    brand: '& Other Stories',
    name: 'High-Waist Straight Jeans',
    price: 95,
    currency: 'USD',
    image: img('1542272606-de5b1c2cc7d5'),  // dark straight-leg denim
    category: 'bottom',
    gender: 'women',
    styles: ['clean-casual', 'minimal', 'soft-classic'],
    fits: ['regular', 'slim'],
    occasions: ['everyday', 'weekend'],
    colors: ['blue', 'black', 'white'],
    materials: ['denim', 'cotton'],
    description:
      'Straight-cut, high-waist jeans with a clean, unfussy silhouette. The right amount of structure.',
    fitNotes: 'High rise. Straight through hip and leg. True to size.',
    purchaseUrl: 'https://www.stories.com/en_usd/clothing/jeans',
    storeIds: ['store-002'],
  },
  {
    id: 'w-btm-003',
    brand: 'Filippa K',
    name: 'Slim Stretch Trousers',
    price: 250,
    currency: 'USD',
    image: img('1578932750355-5eb30ece487b'),  // slim tailored trousers
    category: 'bottom',
    gender: 'women',
    styles: ['elegant', 'minimal', 'structured'],
    fits: ['slim', 'regular'],
    occasions: ['office', 'everyday', 'evening'],
    colors: ['black', 'navy', 'grey', 'beige'],
    materials: ['synthetic', 'wool'],
    description:
      'Polished slim trousers with subtle stretch. Move with you, look effortless doing it.',
    fitNotes: 'Slim, not tight. Mid-rise. Size up for more ease.',
    purchaseUrl: 'https://www.filippa-k.com/en/women/trousers',
    storeIds: ['store-005'],
  },

  // ─── Women's Dresses ─────────────────────────────────────────────────────
  {
    id: 'w-drs-001',
    brand: 'Mango',
    name: 'Fluid Midi Dress',
    price: 79,
    currency: 'USD',
    image: img('1515886657613-9f3515b0c78f'),  // flowing midi dress on model
    category: 'dress',
    gender: 'women',
    styles: ['feminine', 'elegant', 'soft-classic'],
    fits: ['regular', 'relaxed'],
    occasions: ['everyday', 'evening', 'travel'],
    colors: ['beige', 'black', 'burgundy'],
    materials: ['synthetic', 'silk'],
    description:
      'A fluid midi dress that moves beautifully. Understated femininity at a thoughtful price point.',
    fitNotes: 'Relaxed through the body. Falls below the knee. True to size.',
    purchaseUrl: 'https://shop.mango.com/us/women/dresses-midi',
    storeIds: ['store-004'],
  },
  {
    id: 'w-drs-002',
    brand: 'COS',
    name: 'Asymmetric Wool Dress',
    price: 175,
    currency: 'USD',
    image: img('1496747986977-6a0cb57c23ee'),  // structured minimal dress
    category: 'dress',
    gender: 'women',
    styles: ['contemporary', 'minimal', 'structured'],
    fits: ['regular'],
    occasions: ['office', 'evening'],
    colors: ['black', 'grey', 'navy'],
    materials: ['wool'],
    description:
      'An architectural wool dress with a precise asymmetric hem. Quietly distinctive.',
    fitNotes: 'Regular fit. Falls at mid-calf. True to size.',
    purchaseUrl: 'https://www.cos.com/en_usd/women/womenswear/dresses-and-skirts.html',
    storeIds: ['store-001'],
  },

  // ─── Women's Outerwear ───────────────────────────────────────────────────
  {
    id: 'w-out-001',
    brand: 'ARKET',
    name: 'Oversized Wool Coat',
    price: 345,
    currency: 'USD',
    image: img('1548624149-f9e3b4be09d5'),  // camel/beige oversized wool coat
    category: 'outerwear',
    gender: 'women',
    styles: ['minimal', 'elegant', 'contemporary', 'soft-classic'],
    fits: ['oversized', 'relaxed'],
    occasions: ['everyday', 'office', 'travel'],
    colors: ['beige', 'grey', 'brown', 'black'],
    materials: ['wool'],
    description:
      'A clean, oversized wool coat that layers over everything without effort. The seasonless investment piece.',
    fitNotes:
      'Oversized cut. Size down for a still-relaxed look, stay true for a generous drape.',
    purchaseUrl: 'https://www.arket.com/en_usd/women/coats-jackets',
    storeIds: ['store-003'],
  },

  // ─── Men's Tops ──────────────────────────────────────────────────────────
  {
    id: 'm-top-001',
    brand: 'ARKET',
    name: 'Oxford Shirt',
    price: 85,
    currency: 'USD',
    image: img('1503341960973-dbab9bc43f37'),  // classic Oxford shirt, clean
    category: 'top',
    gender: 'men',
    styles: ['soft-classic', 'clean-casual', 'minimal'],
    fits: ['regular', 'relaxed'],
    occasions: ['office', 'weekend', 'everyday'],
    colors: ['white', 'blue', 'beige'],
    materials: ['cotton'],
    description:
      'The oxford shirt done simply and properly. Clean collar, correct construction, dependable.',
    fitNotes: 'Regular fit. True to size. Comfortable across the shoulders.',
    purchaseUrl: 'https://www.arket.com/en_usd/men/tops-shirts',
    storeIds: ['store-003'],
  },
  {
    id: 'm-top-002',
    brand: 'COS',
    name: 'Merino Crewneck Sweater',
    price: 125,
    currency: 'USD',
    image: img('1609803384069-19f3efbe8a22'),  // clean merino crewneck
    category: 'top',
    gender: 'men',
    styles: ['minimal', 'soft-classic', 'contemporary'],
    fits: ['regular', 'slim'],
    occasions: ['office', 'everyday', 'weekend'],
    colors: ['grey', 'navy', 'black', 'beige'],
    materials: ['wool'],
    description:
      'A refined merino crewneck with clean structure and excellent drape. Works everywhere.',
    fitNotes: 'Regular fit. Slightly shaped. True to size.',
    purchaseUrl: 'https://www.cos.com/en_usd/men/menswear/jumpers-and-knitwear.html',
    storeIds: ['store-001'],
  },
  {
    id: 'm-top-003',
    brand: 'NN07',
    name: 'Linen Blend Shirt',
    price: 155,
    currency: 'USD',
    image: img('1607035955028-e6ac06ae21c8'),  // relaxed linen shirt
    category: 'top',
    gender: 'men',
    styles: ['relaxed', 'contemporary', 'clean-casual'],
    fits: ['relaxed', 'regular'],
    occasions: ['weekend', 'everyday', 'travel'],
    colors: ['white', 'beige', 'olive'],
    materials: ['linen', 'cotton'],
    description:
      'An easy linen-blend shirt with excellent texture. Wear open over a tee or buttoned alone.',
    fitNotes: 'Relaxed fit. Works open or closed.',
    purchaseUrl: 'https://nn07.com/collections/shirts',
    storeIds: ['store-005'],
  },
  {
    id: 'm-top-004',
    brand: 'Sunflower',
    name: 'Classic Sweatshirt',
    price: 175,
    currency: 'USD',
    image: img('1521572163474-6864f9cf17ab'),  // clean minimal sweatshirt
    category: 'top',
    gender: 'men',
    styles: ['clean-casual', 'relaxed', 'street-inspired'],
    fits: ['regular', 'relaxed'],
    occasions: ['everyday', 'weekend'],
    colors: ['grey', 'navy', 'brown', 'beige'],
    materials: ['cotton'],
    description:
      'A perfectly weighted sweatshirt with a clean, unfussy silhouette. Looks better with time.',
    fitNotes: 'Relaxed fit. True to size for comfort; size up for oversized.',
    purchaseUrl: 'https://www.sunflower.dk/en/collections/sweatshirts',
    storeIds: ['store-005'],
  },

  // ─── Men's Bottoms ───────────────────────────────────────────────────────
  {
    id: 'm-btm-001',
    brand: 'A.P.C.',
    name: 'New Cure Slim Jean',
    price: 230,
    currency: 'USD',
    image: img('1542272606-de5b1c2cc7d5'),  // raw selvedge slim denim
    category: 'bottom',
    gender: 'men',
    styles: ['minimal', 'soft-classic', 'clean-casual'],
    fits: ['slim', 'regular'],
    occasions: ['everyday', 'weekend', 'office'],
    colors: ['blue', 'black', 'navy'],
    materials: ['denim', 'cotton'],
    description:
      'The benchmark slim jean. Raw selvedge denim that breaks in beautifully over years of wear.',
    fitNotes:
      'Slim through the thigh, straight at the leg. Mid-rise. Size up one for easier break-in.',
    purchaseUrl: 'https://www.apc.fr/en_us/men/clothing/jeans',
    storeIds: ['store-005'],
  },
  {
    id: 'm-btm-002',
    brand: 'NN07',
    name: 'Marco Trouser',
    price: 195,
    currency: 'USD',
    image: img('1595341888016-a392ef81b7de'),  // tailored tapered trouser
    category: 'bottom',
    gender: 'men',
    styles: ['contemporary', 'minimal', 'structured'],
    fits: ['relaxed', 'regular'],
    occasions: ['office', 'weekend', 'everyday'],
    colors: ['beige', 'grey', 'olive', 'navy', 'black'],
    materials: ['wool', 'synthetic'],
    description:
      'A relaxed tailored trouser that sits between casual and smart. Highly versatile, highly wearable.',
    fitNotes:
      'Relaxed through the seat and thigh, tapered at the ankle. Sits slightly high.',
    purchaseUrl: 'https://nn07.com/collections/trousers',
    storeIds: ['store-005'],
  },
  {
    id: 'm-btm-003',
    brand: 'Our Legacy',
    name: 'Borrowed Chino',
    price: 290,
    currency: 'USD',
    image: img('1578932750355-5eb30ece487b'),  // relaxed wide chino
    category: 'bottom',
    gender: 'men',
    styles: ['street-inspired', 'contemporary', 'relaxed'],
    fits: ['oversized', 'relaxed'],
    occasions: ['weekend', 'everyday'],
    colors: ['beige', 'olive', 'brown'],
    materials: ['cotton'],
    description:
      "A generously cut chino with a relaxed, borrowed-from-someone-else feel. Considered and unhurried.",
    fitNotes:
      'Wide through the leg. Natural waist. Size down one for relaxed, not baggy.',
    purchaseUrl: 'https://www.ourlegacy.com/collections/trousers',
    storeIds: ['store-005'],
  },

  // ─── Men's Outerwear ─────────────────────────────────────────────────────
  {
    id: 'm-out-001',
    brand: 'COS',
    name: 'Technical Overshirt',
    price: 155,
    currency: 'USD',
    image: img('1543076659-9380b7d75e2e'),  // structured technical jacket
    category: 'outerwear',
    gender: 'men',
    styles: ['contemporary', 'minimal', 'sporty'],
    fits: ['regular', 'relaxed'],
    occasions: ['everyday', 'travel', 'weekend'],
    colors: ['black', 'grey', 'olive'],
    materials: ['synthetic'],
    description:
      'A technical overshirt built for real wear. Structured, weatherproof, understated.',
    fitNotes:
      'Regular fit. Works as a light layer over tees or shirts. True to size.',
    purchaseUrl: 'https://www.cos.com/en_usd/men/menswear/coats-and-jackets.html',
    storeIds: ['store-001'],
  },
  {
    id: 'm-out-002',
    brand: 'Folk',
    name: 'Assembly Jacket',
    price: 385,
    currency: 'USD',
    image: img('1539109136881-3be0616acf4b'),  // relaxed structured jacket
    category: 'outerwear',
    gender: 'men',
    styles: ['contemporary', 'relaxed', 'street-inspired'],
    fits: ['relaxed', 'regular'],
    occasions: ['everyday', 'weekend'],
    colors: ['black', 'navy', 'olive', 'brown'],
    materials: ['cotton', 'synthetic'],
    description:
      "Folk's signature jacket — thoughtfully constructed, effortless to put on and keep wearing.",
    fitNotes: 'Relaxed fit. Room to layer beneath. True to size.',
    purchaseUrl: 'https://folkclothing.com/collections/jackets',
    storeIds: ['store-005'],
  },
]
