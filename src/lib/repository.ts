import { dishes as localDishes, reviews as localReviews } from '../data/content'
import type { Dish, Review } from '../data/types'

/**
 * Data access boundary. Components only call these functions, so swapping the
 * local files for Supabase (dashboard-editable dishes, prices, images, reviews)
 * needs no UI changes. See supabase/schema.sql.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
const enabled = Boolean(url && key)

async function client() {
  const { createClient } = await import('@supabase/supabase-js') // lazy: not in the initial bundle
  return createClient(url!, key!)
}

export async function getDishes(): Promise<Dish[]> {
  if (!enabled) return localDishes
  try {
    const { data, error } = await (await client()).from('dishes').select('*').eq('available', true).order('sort_order')
    if (error || !data?.length) return localDishes
    return data.map((r): Dish => ({
      id: r.slug, name: r.name, category: r.category, signature: r.is_signature, description: r.description,
      price: r.price_cents == null ? null : r.price_cents / 100, dietary: r.dietary ?? [], allergens: r.allergens ?? [],
      image: r.image_url ?? `/images/dishes/${r.slug}.jpg`, imageAlt: r.image_alt ?? r.name,
    }))
  } catch { return localDishes }
}

export async function getReviews(): Promise<Review[]> {
  if (!enabled) return localReviews
  try {
    const { data, error } = await (await client()).from('reviews').select('*').eq('approved', true).order('created_at', { ascending: false })
    if (error || !data) return localReviews
    return data.map((r): Review => ({ id: r.id, author: r.author, quote: r.body, source: r.source ?? undefined }))
  } catch { return localReviews }
}

// Booking / ordering: wire to the venue's provider (or a Supabase edge function) later.
export const integrations = { booking: null as null | (() => void), ordering: null as null | (() => void) }
