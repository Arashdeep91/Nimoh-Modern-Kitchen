import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { business, nav } from '../data/content'
import { Icon } from './Icon'
import { Photo } from './Photo'

export function Nav() {
  const [open, setOpen] = useState(false)      // dropdown (desktop) / drawer (mobile)
  const [scrolled, setScrolled] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // click-outside + Escape
  useEffect(() => {
    if (!open) return
    const down = (e: MouseEvent | TouchEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() } }
    document.addEventListener('mousedown', down); document.addEventListener('touchstart', down); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('touchstart', down); document.removeEventListener('keydown', key) }
  }, [open])

  return (
    <header ref={ref} className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="nav__bar glass">
        <a href="#top" className="nav__brand" aria-label="Nimoh home">Nimoh</a>

        <nav aria-label="Primary" className="nav__links">
          {nav.slice(0, 4).map((n) => <a key={n.id} href={n.href}>{n.label}</a>)}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--gold nav__call" href={business.phoneHref}><Icon name="phone" size={16} /><span>{business.phone}</span></a>
          <button ref={btnRef} className="nav__toggle" aria-expanded={open} aria-controls="mega" aria-haspopup="true"
            onClick={() => setOpen((o) => !o)}>
            <span className="nav__toggle-label">Explore</span>
            <Icon name={open ? 'close' : 'menu'} />
            <span className="sr">{open ? 'Close' : 'Open'} navigation</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mega" className="mega glass glass--panel"
            initial={reduce ? false : { opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
            <ul className="mega__grid">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={n.href} className="mega__item" onClick={() => setOpen(false)}>
                    <Photo src={n.image} alt="" label="" className="mega__thumb" />
                    <span className="mega__text">
                      <span className="mega__title"><Icon name={n.icon} size={16} />{n.label}</span>
                      <span className="mega__blurb">{n.blurb}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mega__foot">{business.tagline}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
