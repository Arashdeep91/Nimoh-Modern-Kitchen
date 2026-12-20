import type { Review } from '../data/types'
import { Reveal } from './Reveal'

export function Testimonials({ reviews }: { reviews: Review[] }) {
  return (
    <section id="reviews" className="section section--sage">
      <div className="wrap">
        <Reveal><p className="eyebrow">Kind words</p><h2>What guests say</h2></Reveal>
        {reviews.length ? (
          <ul className="reviews">
            {reviews.map((r, i) => (
              <Reveal as="li" key={r.id} delay={i * 0.07} className="review">
                <blockquote>“{r.quote}”</blockquote>
                <p className="review__by">{r.author}{r.source ? ` · ${r.source}` : ''}</p>
              </Reveal>
            ))}
          </ul>
        ) : (
          // Only genuine, permissioned reviews belong here – see supabase `reviews` table.
          <Reveal><p className="note">Guest reviews will appear here soon.</p></Reveal>
        )}
      </div>
    </section>
  )
}
