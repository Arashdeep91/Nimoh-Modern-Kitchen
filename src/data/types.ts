export type CategoryId =
  | 'signature' | 'chicken' | 'lamb-beef' | 'vegetarian' | 'rice-breads' | 'sides' | 'drinks'

export type DietaryTag = 'vegetarian' | 'vegan' | 'gluten-free'
export type Allergen = 'dairy' | 'nuts' | 'gluten' | 'soy' | 'sesame'

export interface Dish {
  id: string
  name: string
  category: Exclude<CategoryId, 'signature'>
  /** Shown in "Featured signature dishes" and the Signature menu tab. */
  signature: boolean
  description: string
  /** AUD. `null` renders "Price in venue". */
  price: number | null
  /** Tags exactly as printed on the venue menu (V, VG, GF). */
  dietary: DietaryTag[]
  /** "Contains …" warnings, as printed on the venue menu. */
  allergens: Allergen[]
  /** Path under /public. Falls back to a branded tile if the file is missing. */
  image: string
  imageAlt: string
}

export interface Review { id: string; author: string; quote: string; source?: string }
export interface GalleryItem { id: string; src: string; alt: string }
