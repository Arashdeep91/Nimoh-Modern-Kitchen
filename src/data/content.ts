import type { Allergen, CategoryId, DietaryTag, Dish, GalleryItem, Review } from './types'

/* Single source of truth for editable site content.
 * Business details, hours, menu, prices and allergen codes come from nimoh.com.au
 * (menu PDF dated 16 Dec 2026). Update here when the venue changes them. */

export const business = {
  name: 'Nimoh',
  fullName: 'Nimoh – Modern Indian Kitchen & Providore',
  tagline: 'Quality You Can Taste, Values You Can Trust.',
  website: 'https://nimoh.com.au/',
  phone: '0452 642 729',
  phoneHref: 'tel:+61452642729',
  email: 'doublebay@nimoh.com.au',
  address: { street: '338 New South Head Road', suburb: 'Double Bay', state: 'NSW', postcode: '2028', country: 'Australia' },
  hours: [
    { days: 'Tuesday – Saturday', hours: '11:00 AM – 9:00 PM' },
    { days: 'Sunday – Monday', hours: 'Closed' },
  ],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/nimohdoublebay/' },
    { label: 'Facebook', href: 'https://www.facebook.com/nimohdoublebay' },
  ],
  logo: '/brand/nimoh-logo.png',
  // TODO: add the venue's booking / ordering URLs when integrations are ready.
  bookingUrl: '' as string,
  orderUrl: '' as string,
}
export const fullAddress = `${business.address.street}, ${business.address.suburb} ${business.address.state} ${business.address.postcode}, ${business.address.country}`
export const mapsQuery = encodeURIComponent(`Nimoh ${fullAddress}`)

export const philosophy = [
  { id: 'grass-fed', title: 'Grass Fed', icon: 'leaf', blurb: 'Raised on natural pasture for richer flavour, better quality, and exceptional taste.' },
  { id: 'free-range', title: 'Free Range', icon: 'sun', blurb: 'Responsibly raised with room to roam, ensuring quality ingredients and superior freshness.' },
  { id: 'seed-oil-free', title: 'Seed Oil Free', icon: 'drop', blurb: 'We cook only with Australian Mount Zero olive oil and grass fed ghee.' },
  { id: 'ethically-sourced', title: 'Ethically Sourced', icon: 'hand', blurb: 'Carefully selected from trusted suppliers committed to sustainable and responsible practices.' },
  { id: 'family-community', title: 'Family & Community', icon: 'home', blurb: 'Food brings people together. We create meaningful experiences that bring families and communities closer.' },
] as const

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'signature', label: 'Signature dishes' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'lamb-beef', label: 'Lamb & beef' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'rice-breads', label: 'Rice & breads' },
  { id: 'sides', label: 'Sides' },
  { id: 'drinks', label: 'Drinks' },
]

export const dietaryLabels: Record<DietaryTag, string> = { vegetarian: 'Vegetarian', vegan: 'Vegan', 'gluten-free': 'Gluten free' }
export const allergenLabels: Record<Allergen, string> = { dairy: 'dairy', nuts: 'nuts', gluten: 'gluten', soy: 'soy', sesame: 'sesame' }

type Code = 'D' | 'N' | 'G' | 'S' | 'SE' | 'GF' | 'V' | 'VG'
const A: Record<string, Allergen> = { D: 'dairy', N: 'nuts', G: 'gluten', S: 'soy', SE: 'sesame' }
const T: Record<string, DietaryTag> = { GF: 'gluten-free', V: 'vegetarian', VG: 'vegan' }

/** `codes` are the letters printed on the venue menu. `slug` doubles as the photo filename. */
const d = (slug: string, name: string, category: Dish['category'], price: number | null, codes: Code[], description: string, signature = false): Dish => ({
  id: slug, name, category, signature, description, price,
  dietary: codes.filter((c) => T[c]).map((c) => T[c]),
  allergens: codes.filter((c) => A[c]).map((c) => A[c]),
  image: `/images/dishes/${slug}.jpg`, imageAlt: `${name} at Nimoh`,
})

export const dishes: Dish[] = [
  // Your Mains
  d('soulful-butter-chicken', 'The Soulful Butter Chicken', 'chicken', 34, ['D', 'N', 'GF'], 'Tender free-range chicken thighs in a creamy butter sauce, infused with grass-fed ghee and a blend of traditional spices.', true),
  d('fierce-butter-chicken', 'The Fierce Butter Chicken', 'chicken', 36, ['D', 'N', 'GF', 'S', 'SE'], 'Our Soulful Butter Chicken, elevated with Six-Eyed Scorpion chilli for a rich, fiery and unforgettable finish.'),
  d('emerald-chicken', 'The Emerald Chicken', 'chicken', 34, ['D', 'N', 'GF'], 'Tender free-range chicken thighs in a spinach, pea and broccoli sauce, infused with grass-fed ghee and aromatic spices.'),
  d('lamb-royale', 'The Lamb Royale', 'lamb-beef', 35, ['GF', 'D', 'N'], 'Grass-fed lamb in a smooth sauce with cinnamon, cloves and aromatic spices, bringing warmth and a silky finish to every bite.', true),
  d('beef-opale', 'The Beef Opale', 'lamb-beef', 35, ['D', 'N', 'GF'], 'Grass-fed beef immersed in a rich sauce with a delicate blend of warming spices, finished with grass-fed ghee.', true),
  d('slow-affair', 'The Slow Affair (Beef Brisket)', 'lamb-beef', 38, ['D', 'N', 'GF'], 'Slow-cooked grass-fed beef brisket coated in a homemade spice rub, paired with our signature sauce.'),
  d('garden-paneer', 'The Garden Paneer', 'vegetarian', 30, ['D', 'N', 'GF', 'V'], 'Paneer in a spinach, pea and broccoli sauce infused with grass-fed ghee and a blend of aromatic spices.', true),
  d('delicate-paneer', 'The Delicate Paneer', 'vegetarian', 32, ['D', 'N', 'GF', 'V'], 'Paneer in a golden butter sauce infused with ghee and a blend of aromatic spices.', true),
  d('daily-dal', 'The Daily Dal', 'vegetarian', 28, ['D', 'GF', 'V'], 'Slow-cooked lentils, infused with ghee and aromatic spices.', true),
  // Your Indulgence
  d('coconut-ghee-rice', 'Coconut Ghee Rice', 'rice-breads', 10, ['D', 'GF', 'V'], 'Basmati rice | mustard seeds | curry leaves | coconut | grass-fed ghee.', true),
  d('steamed-basmati-rice', 'Steamed Basmati Rice', 'rice-breads', 7, ['GF', 'V'], ''),
  d('truffle-butter-naan', 'Del Bocia Truffle Butter Naan', 'rice-breads', 10, ['D', 'G', 'V'], '', true),
  d('chilli-oil-naan', 'Six-Eyed Scorpion Chilli Oil Naan', 'rice-breads', 10, ['D', 'G', 'V', 'S', 'SE'], ''),
  d('plain-naan', 'Plain Naan', 'rice-breads', 7, ['D', 'G', 'V'], ''),
  // Your Garden Roast
  d('charred-cauliflower', 'The Charred Cauliflower', 'sides', 12.5, ['GF', 'V', 'VG'], 'Cauliflower | coriander | garlic | olive oil | nigella seeds | turmeric.', true),
  d('the-amber', 'The Amber', 'sides', 12.5, ['GF', 'V', 'VG'], 'Caramelised pumpkin | pomegranate | carom seeds | olive oil | peppercorns.', true),
  d('seasonal-vegetables', 'The Seasonal Vegetables', 'sides', 15, ['D', 'GF', 'V'], 'Seasonal vegetables | olive oil | coriander | dill.'),
  // Your Drinks
  d('beloka-water', 'Beloka Water', 'drinks', 5.5, [], ''),
  d('herbs-of-life-kombucha', 'Herbs of Life Kombucha', 'drinks', 6.5, [], ''),
]

export const allergyAdvice = 'Please inform our staff of any food allergies or dietary requirements before ordering. While we take care to accommodate allergy requests, our kitchen handles common allergens, and we cannot guarantee that any dish is completely free from allergens or cross-contamination.'

/** Hero + gallery images. Drop files into /public/images/gallery and list them here. */
export const gallery: GalleryItem[] = [
  ...dishes.slice(0, 8).map((x) => ({ id: x.id, src: x.image, alt: x.imageAlt })),
]
export const heroImage = '/images/hero.jpg'
export const storyImage = '/images/story.jpg'

// Reviews must be real. Leave empty until genuine, permissioned reviews are added
// (or loaded from Supabase `reviews`).
export const reviews: Review[] = []

export const nav = [
  { id: 'discover', label: 'Discover', blurb: 'Who we are and what we stand for', href: '#discover', icon: 'compass', image: '/images/dishes/soulful-butter-chicken.jpg' },
  { id: 'story', label: 'Our Story', blurb: 'The family behind the kitchen', href: '#story', icon: 'book', image: '/images/story.jpg' },
  { id: 'menu', label: 'Our Menu', blurb: 'Browse, search and filter dishes', href: '#menu', icon: 'utensils', image: '/images/dishes/lamb-royale.jpg' },
  { id: 'philosophy', label: 'Food Philosophy', blurb: 'Sourcing and values', href: '#philosophy', icon: 'leaf', image: '/images/dishes/garden-paneer.jpg' },
  { id: 'gallery', label: 'Gallery', blurb: 'A look at the plates', href: '#gallery', icon: 'image', image: '/images/dishes/charred-cauliflower.jpg' },
  { id: 'visit', label: 'Visit Us', blurb: 'Find us in Double Bay', href: '#visit', icon: 'pin', image: '/images/hero.jpg' },
] as const
