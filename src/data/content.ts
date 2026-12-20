import type { CategoryId, DietaryTag, Dish, GalleryItem, Review } from './types'

/* ------------------------------------------------------------------ *
 * Single source of truth for editable site content.
 * Everything marked TODO is intentionally NOT invented – fill it in
 * from the venue (or, later, from the Supabase dashboard).
 * ------------------------------------------------------------------ */

export const business = {
  name: 'Nimoh',
  fullName: 'Nimoh – Modern Indian Kitchen & Providore',
  tagline: 'Quality You Can Taste, Values You Can Trust.',
  website: 'https://nimoh.com.au/',
  phone: '0452 642 729',
  phoneHref: 'tel:+61452642729',
  email: 'doublebay@nimoh.com.au',
  address: { street: '338 New South Head Road', suburb: 'Double Bay', state: 'NSW', postcode: '2028', country: 'Australia' },
  // TODO: add confirmed opening hours, e.g. { days: 'Monday – Friday', hours: '11am – 9pm' }
  hours: [] as { days: string; hours: string }[],
  // TODO: add the venue's real social profile URLs.
  social: [] as { label: string; href: string }[],
  // TODO: add the venue's booking / ordering URLs when integrations are ready.
  bookingUrl: '' as string,
  orderUrl: '' as string,
}
export const fullAddress = `${business.address.street}, ${business.address.suburb} ${business.address.state} ${business.address.postcode}, ${business.address.country}`
export const mapsQuery = encodeURIComponent(`Nimoh ${fullAddress}`)

export const philosophy = [
  { id: 'grass-fed', title: 'Grass Fed', icon: 'leaf' },
  { id: 'free-range', title: 'Free Range', icon: 'sun' },
  { id: 'seed-oil-free', title: 'Seed Oil Free', icon: 'drop' },
  { id: 'ethically-sourced', title: 'Ethically Sourced', icon: 'hand' },
  { id: 'family-community', title: 'Family & Community', icon: 'home' },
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

export const dietaryLabels: Record<DietaryTag, string> = {
  vegetarian: 'Vegetarian', vegan: 'Vegan', 'gluten-free': 'Gluten free', 'dairy-free': 'Dairy free',
}

const d = (
  id: string, name: string, category: Dish['category'], description: string,
  dietary: DietaryTag[] = [], signature = true,
): Dish => ({
  id, name, category, signature, description, price: null, dietary,
  image: `/images/dishes/${id}.jpg`, imageAlt: `${name} at Nimoh`,
})

// Descriptions are deliberately plain placeholders drawn from the dish names.
// Replace with the kitchen's approved wording and add prices.
export const dishes: Dish[] = [
  d('soulful-butter-chicken', 'The Soulful Butter Chicken', 'chicken', 'Our butter chicken, a slow-simmered comfort classic.'),
  d('lamb-royale', 'The Lamb Royale', 'lamb-beef', 'A rich, regal lamb curry from the Nimoh kitchen.'),
  d('garden-paneer', 'The Garden Paneer', 'vegetarian', 'Paneer cooked with fresh garden flavours.', ['vegetarian']),
  d('beef-opale', 'The Beef Opale', 'lamb-beef', 'A modern take on slow-cooked beef.'),
  d('daily-dal', 'The Daily Dal', 'vegetarian', 'The kitchen’s dal of the day.', ['vegetarian']),
  d('delicate-paneer', 'The Delicate Paneer', 'vegetarian', 'A gentler, more refined paneer dish.', ['vegetarian']),
  d('charred-cauliflower', 'The Charred Cauliflower', 'vegetarian', 'Cauliflower, charred for depth and smoke.', ['vegetarian']),
  // NOTE: category for "The Amber" is an assumption – confirm with the venue.
  d('the-amber', 'The Amber', 'drinks', 'A signature Nimoh serve. Details to be confirmed.'),
  d('coconut-ghee-rice', 'Coconut Ghee Rice', 'rice-breads', 'Fragrant rice finished with coconut and ghee.'),
  d('truffle-butter-naan', 'Truffle Butter Naan', 'rice-breads', 'Soft naan brushed with truffle butter.'),
]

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
