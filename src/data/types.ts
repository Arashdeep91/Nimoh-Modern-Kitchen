export type CategoryId =
  | 'signature' | 'chicken' | 'lamb-beef' | 'vegetarian' | 'rice-breads' | 'sides' | 'drinks'

export type DietaryTag = 'vegetarian' | 'vegan' | 'gluten-free' | 'dairy-free'

export interface Dish {
  id: string
  name: string
  category: Exclude<CategoryId, 'signature'>
  /** Shown in "Featured signature dishes" and the Signature menu tab. */
  signature: boolean
  description: string
  /** AUD. `null` renders "Price in venue" until the owner enters it. */
  price: number | null
  /** Only add a tag once the kitchen has confirmed it. */
  dietary: DietaryTag[]
  /** Path under /public. Falls back to a branded tile if the file is missing. */
  image: string
  imageAlt: string
}

export interface Review { id: string; author: string; quote: string; source?: string }
export interface GalleryItem { id: string; src: string; alt: string }
