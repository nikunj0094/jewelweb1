export const site = {
  name: 'Shree Radhe Krishna Gems and Jewels',
  legalName: 'Shree Radhe Krishna Gems and Jewels LLC',
  tagline: 'Fine jewellery and private watches, made in Dubai',
  description:
    'Shree Radhe Krishna Gems and Jewels is a small jewellery house on Al Wasl Road, Dubai. Every piece is drawn, set and finished by hand in our own workshop, and every watch is assembled for us by an independent maker in the Jura.',
  founded: 2011,
}

export const contact = {
  phone: '+971 4 555 0142',
  phoneHref: 'tel:+97145550142',
  whatsappNumber: '97145550142',
  email: 'salon@lulwa.ae',
  address: '14 Al Wasl Road, Jumeirah 1',
  city: 'Dubai, United Arab Emirates',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Wasl+Road+Jumeirah+Dubai',
  hours: [
    { days: 'Sunday – Thursday', time: '10:00 – 19:00' },
    { days: 'Saturday', time: '11:00 – 17:00' },
    { days: 'Friday', time: 'By appointment' },
  ],
}

export const navLinks = [
  { label: 'Collections', href: '/collections' },
  { label: 'Craft', href: '/#craft' },
  { label: 'Journal', href: '/journal' },
  { label: 'The salon', href: '/#visit' },
]

export function formatAed(price: number) {
  return `AED ${price.toLocaleString('en-US')}`
}

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function mailtoLink(subject: string, body: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const stats = [
  { value: '2011', label: 'Founded on Al Wasl Road' },
  { value: '14', label: 'Goldsmiths and setters in the workshop' },
  { value: '1 of 30', label: 'The largest series we make' },
  { value: 'Lifetime', label: 'Care and polishing for every piece' },
]

export const press = [
  { name: 'Bazaar Gold', italic: false },
  { name: 'The Pearl Review', italic: true },
  { name: 'Atelier Notes', italic: false },
  { name: 'Gulf Goldsmith', italic: true },
  { name: 'Sable', italic: false },
  { name: 'The Loupe', italic: true },
  { name: 'Maison Quarter', italic: false },
  { name: 'Mirage Living', italic: true },
]

export const collections = [
  {
    slug: 'layla',
    name: 'Layla',
    tagline: 'Pearls, one at a time',
    description:
      'Freshwater pearls chosen one by one for lustre and character, knotted on silk and set in hand-worked 18k gold. Layla is the quietest collection we make — a small light at the throat, on the hand, beside the face.',
    image: '/images/collection-layla.png',
  },
  {
    slug: 'bahri',
    name: 'Bahri',
    tagline: 'Light on water',
    description:
      'Links forged as small waves, each one shaped over a wooden form and joined by hand. Bahri began as a study of the Gulf at first light and is still made the same way: a little heavier than it looks, soft on the wrist, catching light as it moves.',
    image: '/images/collection-bahri.png',
  },
  {
    slug: 'nakhl',
    name: 'Nakhl',
    tagline: 'The palm, in gold',
    description:
      'The date palm rendered in 18k yellow gold — fronds cut, veined and soldered one by one, so that no two leaves fall quite the same way. Nakhl is our most patient work, and the collection most often given to mark a beginning.',
    image: '/images/collection-nakhl.png',
  },
  {
    slug: 'hilal',
    name: 'Hilal',
    tagline: 'Crescents in rose gold',
    description:
      'A crescent drawn in rose gold and lined with small brilliant-cut diamonds. Hilal sits between the moon and the new month: light worn low, made to be worn every day rather than kept for an evening.',
    image: '/images/collection-hilal.png',
  },
] as const

export type CollectionSlug = (typeof collections)[number]['slug']

export const categories = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches'] as const
export type Category = (typeof categories)[number]

export type Piece = {
  slug: string
  name: string
  collection: string
  category: Category
  material: string
  price: number
  description: string
  specs: { label: string; value: string }[]
  image: string
  isNew?: boolean
}

export const pieces: Piece[] = [
  {
    slug: 'rimal-pearl-ring',
    name: 'Rimal pearl ring',
    collection: 'layla',
    category: 'Rings',
    material: '18k yellow gold, freshwater pearl',
    price: 9800,
    isNew: true,
    image: '/images/product-rimal-ring.png',
    description:
      'A single round freshwater pearl, chosen for its pink-cream lustre, set on a band forged by hand from one piece of 18k yellow gold. The pearl turns a little on the finger with every movement.',
    specs: [
      { label: 'Metal', value: '18k yellow gold, hallmarked in Dubai' },
      { label: 'Stone', value: '9.5 mm round freshwater pearl' },
      { label: 'Band', value: '2.2 mm, hand-forged and polished' },
      { label: 'Delivery', value: 'Made to order — 3 to 5 working days' },
    ],
  },
  {
    slug: 'hilal-crescent-ring',
    name: 'Hilal crescent ring',
    collection: 'hilal',
    category: 'Rings',
    material: '18k rose gold, 0.24 ct diamonds',
    price: 6900,
    isNew: true,
    image: '/images/product-hilal-ring.png',
    description:
      'A slim crescent drawn in 18k rose gold and set with small brilliant-cut diamonds along one edge. Worn alone on the little finger, or stacked beside a plain band.',
    specs: [
      { label: 'Metal', value: '18k rose gold, hallmarked in Dubai' },
      { label: 'Stones', value: '0.24 ct brilliant-cut diamonds, G colour' },
      { label: 'Setting', value: 'Hand-set grain setting under the microscope' },
      { label: 'Delivery', value: 'Made to order — 3 to 5 working days' },
    ],
  },
  {
    slug: 'nakhl-frond-necklace',
    name: 'Nakhl frond necklace',
    collection: 'nakhl',
    category: 'Necklaces',
    material: '18k yellow gold',
    price: 18900,
    isNew: true,
    image: '/images/product-nakhl-necklace.png',
    description:
      'Palm-frond links, each cut and veined by hand, joined so they lie flat at the collarbone. The clasp is hand-engraved with the Shree Radhe Krishna Gems and Jewels mark.',
    specs: [
      { label: 'Metal', value: '18k yellow gold, hallmarked in Dubai' },
      { label: 'Length', value: '42 cm, adjustable to 45 cm' },
      { label: 'Weight', value: '11.4 g' },
      { label: 'Delivery', value: 'Made to order — 2 to 3 weeks' },
    ],
  },
  {
    slug: 'layla-pearl-drop-earrings',
    name: 'Layla pearl drop earrings',
    collection: 'layla',
    category: 'Earrings',
    material: '18k yellow gold, baroque pearls',
    price: 7600,
    isNew: true,
    image: '/images/product-layla-earrings.png',
    description:
      'Two elongated baroque pearls, matched by hand for length and light, hanging from slim gold hooks. Because no two pearls grow alike, every pair differs by a millimetre or two — by design.',
    specs: [
      { label: 'Metal', value: '18k yellow gold, hallmarked in Dubai' },
      { label: 'Stones', value: 'Matched pair of baroque freshwater pearls' },
      { label: 'Length', value: 'About 34 mm from the ear' },
      { label: 'Delivery', value: 'In the salon now' },
    ],
  },
  {
    slug: 'layla-pearl-strand',
    name: 'Layla pearl strand',
    collection: 'layla',
    category: 'Necklaces',
    material: 'Graduated freshwater pearls, 18k gold clasp',
    price: 24500,
    image: '/images/collection-layla.png',
    description:
      'A single strand of graduated freshwater pearls, from 4 mm at the clasp to 10 mm at the centre, individually knotted on silk and finished with a hand-engraved 18k yellow gold clasp. Restrung by us at no charge, whenever it is needed.',
    specs: [
      { label: 'Stones', value: 'Graduated freshwater pearls, 4 – 10 mm' },
      { label: 'Clasp', value: '18k yellow gold, hand-engraved' },
      { label: 'Stringing', value: 'Hand-knotted on silk, finished at the clasp' },
      { label: 'Delivery', value: 'Made to order — 4 to 6 weeks' },
    ],
  },
  {
    slug: 'bahri-wave-bracelet',
    name: 'Bahri wave bracelet',
    collection: 'bahri',
    category: 'Bracelets',
    material: '18k yellow gold',
    price: 14200,
    image: '/images/collection-bahri.png',
    description:
      'Wave-shaped links forged over a wooden form and joined one by one, so the bracelet moves like a single piece of metal. Worn loose on the wrist; the edges are polished by hand for a soft, worn-in light.',
    specs: [
      { label: 'Metal', value: '18k yellow gold, hallmarked in Dubai' },
      { label: 'Length', value: '17.5 cm, sized to the wrist' },
      { label: 'Weight', value: '9.8 g' },
      { label: 'Delivery', value: 'Made to order — 2 to 3 weeks' },
    ],
  },
  {
    slug: 'nakhl-collar-necklace',
    name: 'Nakhl collar necklace',
    collection: 'nakhl',
    category: 'Necklaces',
    material: '18k yellow gold, palm-frond links',
    price: 27400,
    image: '/images/collection-nakhl.png',
    description:
      'A short collar of interlocking palm fronds that sits at the hollow of the throat. Each leaf is cut, veined and soldered separately; no two fall the same way.',
    specs: [
      { label: 'Metal', value: '18k yellow gold, hallmarked in Dubai' },
      { label: 'Length', value: '38 cm, sits at the base of the neck' },
      { label: 'Weight', value: '16.2 g' },
      { label: 'Delivery', value: 'Made to order — 3 to 4 weeks' },
    ],
  },
  {
    slug: 'hilal-crescent-earrings',
    name: 'Hilal crescent earrings',
    collection: 'hilal',
    category: 'Earrings',
    material: '18k rose gold, 0.18 ct diamonds',
    price: 8400,
    image: '/images/collection-hilal.png',
    description:
      'A pair of crescent moons in 18k rose gold, the inner edge lined with small brilliant-cut diamonds. Light enough for a long day, bright enough for an evening.',
    specs: [
      { label: 'Metal', value: '18k rose gold, hallmarked in Dubai' },
      { label: 'Stones', value: '0.18 ct brilliant-cut diamonds, G colour' },
      { label: 'Length', value: 'About 21 mm' },
      { label: 'Delivery', value: 'In the salon now' },
    ],
  },
  {
    slug: 'bahri-automatic-38',
    name: 'Bahri automatic 38',
    collection: 'watches',
    category: 'Watches',
    material: 'Steel, 18k white gold bezel',
    price: 32000,
    image: '/images/watch-bahri.png',
    description:
      'Thirty-eight millimetres in brushed steel with an off-white dial turned by hand and a slim bezel in 18k white gold. Assembled for us in the Jura in a series of thirty, with no name on the face.',
    specs: [
      { label: 'Case', value: '38 mm brushed steel, 18k white gold bezel' },
      { label: 'Dial', value: 'Hand-turned off-white, baton markers' },
      { label: 'Movement', value: 'Automatic, 42-hour power reserve' },
      { label: 'Series', value: 'Thirty pieces, numbered on the case back' },
    ],
  },
  {
    slug: 'hilal-moon-phase-36',
    name: 'Hilal moon phase 36',
    collection: 'watches',
    category: 'Watches',
    material: '18k rose gold, night-blue moon disc',
    price: 58000,
    image: '/images/watch-hilal.png',
    description:
      'Thirty-six millimetres in 18k rose gold with an ivory dial and a moon-phase disc in deep night blue, its stars set by hand. Assembled for us in the Jura in a series of thirty.',
    specs: [
      { label: 'Case', value: '36 mm 18k rose gold' },
      { label: 'Dial', value: 'Ivory, with hand-set moon-phase disc' },
      { label: 'Movement', value: 'Automatic with moon phase, 42-hour reserve' },
      { label: 'Series', value: 'Thirty pieces, numbered on the case back' },
    ],
  },
]

export const newPieces = pieces.filter((piece) => piece.isNew)

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug)
}

export function getPiece(slug: string) {
  return pieces.find((piece) => piece.slug === slug)
}

export function piecesInCollection(slug: string) {
  return pieces.filter((piece) => piece.collection === slug)
}

export const processSteps = [
  {
    number: '01',
    title: 'Drawing',
    text: 'Every piece starts as a gouache drawing at full size, painted and repainted until the proportions feel right on the body.',
  },
  {
    number: '02',
    title: 'Setting',
    text: 'Setters raise tiny beads of gold to hold each stone, working by hand under a microscope.',
  },
  {
    number: '03',
    title: 'Finishing',
    text: 'Polishing, a final check under the loupe, and a hallmark struck at the Dubai Assay Office.',
  },
]

export const services = [
  {
    title: 'Private viewings',
    text: 'At the salon on Al Wasl Road or at home, with tea and no hurry.',
  },
  {
    title: 'Delivered by hand',
    text: 'Complimentary delivery across the UAE, in our own box, by our own driver.',
  },
  {
    title: 'Lifetime care',
    text: 'Cleaning, polishing and checking of every setting, free for as long as you own the piece.',
  },
  {
    title: 'Bespoke',
    text: 'Drawn with you from the first sketch, usually ready in eight to twelve weeks.',
  },
]

export type Post = {
  slug: string
  category: 'Stones' | 'Craft' | 'Care'
  readTime: string
  title: string
  excerpt: string
  image: string
  body: { heading: string; paragraphs: string[] }[]
}

export const posts: Post[] = [
  {
    slug: 'how-we-choose-a-pearl',
    category: 'Stones',
    readTime: '4 min read',
    title: 'How we choose a pearl',
    excerpt:
      'Lustre, shape, surface and the quiet weight of a pearl in the palm — the four things we look at before a pearl ever reaches the bench.',
    image: '/images/journal-pearls.png',
    body: [
      {
        heading: 'Lustre before size',
        paragraphs: [
          'A large pearl with a dull skin will never sit well beside a small one that glows. We hold every pearl under a north-facing window and turn it slowly in the hand, looking for depth rather than shine — the soft, inward light that seems to come from below the surface.',
          'If two pearls are the same price and one is smaller with deeper lustre, we take the smaller one every time. Size is the first thing a buyer notices and the last thing she keeps noticing.',
        ],
      },
      {
        heading: 'Shape is character',
        paragraphs: [
          'Round pearls are rare, and priced accordingly. Most of the pearls we set are baroque or drop-shaped: an oval with a slight waist, a button that lies flat, a long drop that moves well beside the face.',
          'We match pairs by hand, on the bench, in daylight. A pair of drop earrings can take an hour to match, and we would rather spend the hour than set two pearls that disagree.',
        ],
      },
      {
        heading: 'Surface and nacre',
        paragraphs: [
          'We look for smooth, thick nacre with a few growth lines — the fine concentric rings a pearl lays down over years. We accept the lines; they are the record of how the pearl grew. What we do not accept is chalkiness, where the surface has gone dry and white.',
          'Every pearl is checked once more after setting, under the loupe, and again the morning it leaves the salon.',
        ],
      },
      {
        heading: 'The knot and the clasp',
        paragraphs: [
          'A strand is only as good as its stringing. Each strand is knotted between pearls on silk so that one broken thread never loses a pearl, and finished with a hand-engraved clasp in 18k yellow gold.',
          'Bring a strand back after a few years of wear and we will restring and re-polish it at no charge. Pearls soften with wear; the thread should not be the reason they are put away.',
        ],
      },
    ],
  },
  {
    slug: 'inside-the-setting-room',
    category: 'Craft',
    readTime: '5 min read',
    title: 'Inside the setting room',
    excerpt:
      'Two microscopes, fourteen pairs of hands, and no machine in the house that touches a stone. A morning in the room where the stones are set.',
    image: '/images/journal-workshop.png',
    body: [
      {
        heading: 'A room built around two microscopes',
        paragraphs: [
          'The setting room is the smallest room in the workshop and the quietest. Two microscopes stand at the centre of a long oak bench, each with a lamp angled low, and around them the setters work with gravers no thicker than a needle.',
          'Nothing in the room is automated. There is no casting line, no polishing barrel, no machine that touches a stone. The work is slow because the material asks for it.',
        ],
      },
      {
        heading: 'Raising the beads',
        paragraphs: [
          'Most of our stones are held with beads of gold raised from the metal around them. The setter pushes up a sliver of gold with the graver, rounds it with a burnisher, and presses it over the edge of the stone — a quarter of a millimetre at a time.',
          'A single crescent ring takes about forty beads. The first ten are careful. The last ten are careful in a different way: the setter is by then working with a finished surface and cannot afford a single slip.',
        ],
      },
      {
        heading: 'Gold, not wax',
        paragraphs: [
          'Casting a ring in wax and finishing it afterwards is faster and is how most jewellery is now made. We draw the piece at full size, make the band and settings in gold from the start, and set directly into the finished metal.',
          'It costs more in gold and in time. It also means the proportion the drawing promised is the proportion the ring keeps, and the setting can be repaired for decades without being cast again.',
        ],
      },
      {
        heading: 'The last hour',
        paragraphs: [
          'Before a piece leaves the setting room it is cleaned in warm water and a soft brush, checked under the loupe, and passed to the polisher. The final hour of a piece is not making but checking — a habit that has stayed with the house since its first year.',
        ],
      },
    ],
  },
  {
    slug: 'finding-your-ring-size',
    category: 'Care',
    readTime: '3 min read',
    title: 'Finding your ring size at home',
    excerpt:
      'A strip of paper, a pencil and a quiet five minutes — and a note on why we still prefer to measure the hand in person.',
    image: '/images/journal-ring.png',
    body: [
      {
        heading: 'What you need',
        paragraphs: [
          'A strip of paper about a centimetre wide, a pencil, and a ruler marked in millimetres. Wrap the paper around the base of the finger you are measuring, snug against the skin but not tight enough to leave a mark.',
          'Mark the point where the paper overlaps, then lay it flat and measure from the edge to the pencil mark. That number, in millimetres, is the inside circumference of the ring you need.',
        ],
      },
      {
        heading: 'Measure at the end of the day',
        paragraphs: [
          'Fingers are at their smallest in the morning and after a walk in the heat, and at their largest by early evening. Measure twice, once in the afternoon and once after dinner, and take the larger number.',
          'If the knuckle is wider than the base of the finger, measure the knuckle as well. A ring has to pass over the joint before it can sit at the base, and a comfortable ring takes both measurements into account.',
        ],
      },
      {
        heading: 'When in doubt, come in',
        paragraphs: [
          'Our sizing set has every half size from 44 to 62, and it takes a few minutes at the salon. Bespoke commissions, pearl strands and bracelets are always sized in person.',
          'If you are between two sizes, choose the larger: a ring that is a little loose can be fitted with a slim sizing band, while one that is tight will rarely be worn.',
        ],
      },
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}
