import { motion, useReducedMotion } from 'framer-motion'
import { business, heroImage } from '../data/content'
import { Photo } from './Photo'
import { Icon } from './Icon'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const } })
  return (
    <section id="top" className="hero">
      <Photo src={heroImage} alt="A table of dishes at Nimoh" className="hero__bg" eager />
      <div className="hero__veil" />
      <div className="wrap hero__content">
        <motion.p className="eyebrow eyebrow--light" {...fade(0.1)}>Modern Indian Kitchen &amp; Providore · Double Bay</motion.p>
        <motion.h1 {...fade(0.25)}>Quality you can <em>taste</em>,<br />values you can <em>trust</em>.</motion.h1>
        <motion.div className="hero__cta" {...fade(0.45)}>
          <a className="btn btn--gold" href="#menu">Explore the menu <Icon name="arrow" size={16} /></a>
          <a className="btn btn--ghost" href={business.phoneHref}><Icon name="phone" size={16} />Call {business.phone}</a>
        </motion.div>
      </div>
      <a className="hero__scroll" href="#discover" aria-label="Scroll to introduction"><Icon name="chevron" /></a>
    </section>
  )
}
