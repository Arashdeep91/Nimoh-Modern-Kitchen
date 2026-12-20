import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gallery } from '../data/content'
import { Icon } from './Icon'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Gallery() {
  const [i, setI] = useState<number | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const n = gallery.length
  const close = useCallback(() => { setI(null); opener.current?.focus() }, [])
  const step = useCallback((d: number) => setI((x) => (x == null ? x : (x + d + n) % n)), [n])

  useEffect(() => {
    if (i == null) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'Tab') { e.preventDefault(); closeBtn.current?.focus() } // minimal focus trap
    }
    document.addEventListener('keydown', key)
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev }
  }, [i, close, step])

  return (
    <section id="gallery" className="section">
      <div className="wrap">
        <Reveal><p className="eyebrow">Gallery</p><h2>From our kitchen.</h2></Reveal>
        <ul className="gallery__grid">
          {gallery.map((g, idx) => (
            <Reveal as="li" key={g.id} delay={(idx % 4) * 0.05} className={`gallery__cell gallery__cell--${idx % 5}`}>
              <button className="gallery__btn" aria-label={`Open photo: ${g.alt}`}
                onClick={(e) => { opener.current = e.currentTarget; setI(idx) }}>
                <Photo src={g.src} alt={g.alt} label={g.alt.replace(' at Nimoh', '')} className="gallery__img" />
                <span className="gallery__zoom"><Icon name="expand" size={18} /></span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {i != null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <button ref={closeBtn} className="lightbox__btn lightbox__close" onClick={close} aria-label="Close"><Icon name="close" /></button>
            <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo"><Icon name="left" /></button>
            <motion.figure key={i} className="lightbox__fig" onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }}>
              <Photo src={gallery[i].src} alt={gallery[i].alt} label={gallery[i].alt} className="lightbox__img" eager />
              <figcaption>{gallery[i].alt} · {i + 1} / {n}</figcaption>
            </motion.figure>
            <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo"><Icon name="right" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
