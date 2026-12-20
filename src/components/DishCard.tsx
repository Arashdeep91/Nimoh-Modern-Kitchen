import { motion, useReducedMotion } from 'framer-motion'
import { allergenLabels, dietaryLabels } from '../data/content'
import type { Dish } from '../data/types'
import { formatPrice } from '../lib/format'
import { Photo } from './Photo'

export function DishCard({ dish, large = false }: { dish: Dish; large?: boolean }) {
  const reduce = useReducedMotion()
  const price = formatPrice(dish.price)
  return (
    <motion.article className={`dish ${large ? 'dish--large' : ''}`} whileHover={reduce ? undefined : { y: -6 }} transition={{ duration: 0.3 }}>
      <div className="dish__media"><Photo src={dish.image} alt={dish.imageAlt} label={dish.name} className="dish__img" /></div>
      <div className="dish__body">
        <div className="dish__row"><h3>{dish.name}</h3><span className="dish__price">{price ?? <small>Price in venue</small>}</span></div>
        {dish.description && <p>{dish.description}</p>}
        {dish.dietary.length > 0 && (
          <ul className="badges" aria-label="Dietary information">
            {dish.dietary.map((t) => <li key={t} className="badge">{dietaryLabels[t]}</li>)}
          </ul>
        )}
        {dish.allergens.length > 0 && (
          <p className="allergens">Contains {dish.allergens.map((a) => allergenLabels[a]).join(', ')}</p>
        )}
      </div>
    </motion.article>
  )
}
