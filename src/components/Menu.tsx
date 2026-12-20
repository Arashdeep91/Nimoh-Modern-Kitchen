import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { allergyAdvice, categories, dietaryLabels } from '../data/content'
import type { CategoryId, DietaryTag, Dish } from '../data/types'
import { DishCard } from './DishCard'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Menu({ dishes }: { dishes: Dish[] }) {
  const [cat, setCat] = useState<CategoryId>('signature')
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState<DietaryTag[]>([])

  const availableTags = useMemo(() => [...new Set(dishes.flatMap((d) => d.dietary))], [dishes])
  const q = query.trim().toLowerCase()
  const searching = q.length > 0

  const shown = useMemo(() => dishes.filter((d) =>
    (searching || (cat === 'signature' ? d.signature : d.category === cat)) &&
    diet.every((t) => d.dietary.includes(t)) &&
    (!searching || `${d.name} ${d.description}`.toLowerCase().includes(q)),
  ), [dishes, cat, diet, q, searching])

  const toggle = (t: DietaryTag) => setDiet((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]))

  return (
    <section id="menu" className="section section--ivory-deep">
      <div className="wrap">
        <Reveal><p className="eyebrow">Our menu</p><h2>The digital menu</h2></Reveal>

        <div className="menu__tools">
          <label className="search">
            <Icon name="search" size={18} /><span className="sr">Search dishes</span>
            <input type="search" placeholder="Search dishes…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          {availableTags.length > 0 && (
            <div className="chips" role="group" aria-label="Dietary filters">
              {availableTags.map((t) => (
                <button key={t} className="chip" aria-pressed={diet.includes(t)} onClick={() => toggle(t)}>{dietaryLabels[t]}</button>
              ))}
            </div>
          )}
        </div>

        <div className="tabs" role="group" aria-label="Menu categories">
          {categories.map((c) => (
            <button key={c.id} className="tab" aria-pressed={!searching && cat === c.id} disabled={searching} onClick={() => setCat(c.id)}>{c.label}</button>
          ))}
        </div>

        <p className="sr" role="status" aria-live="polite">{shown.length} dishes shown</p>
        <motion.ul layout className="menu__grid">
          <AnimatePresence mode="popLayout">
            {shown.map((d) => (
              <motion.li layout key={d.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
                <DishCard dish={d} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {shown.length === 0 && (
          <p className="empty">{searching || diet.length ? 'No dishes match your search or filters.' : 'No dishes in this category yet.'}</p>
        )}
        <p className="menu__advice"><strong>Allergy advice.</strong> {allergyAdvice}</p>
      </div>
    </section>
  )
}
