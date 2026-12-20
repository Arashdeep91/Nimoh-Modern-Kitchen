import { business, philosophy, storyImage, fullAddress, mapsQuery } from '../data/content'
import { Icon } from './Icon'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import type { Dish } from '../data/types'
import { DishCard } from './DishCard'

export function Intro() {
  return (
    <section id="discover" className="section">
      <div className="wrap intro">
        <Reveal><p className="eyebrow">Discover Nimoh</p></Reveal>
        <Reveal delay={0.05}><h2>A modern Indian kitchen, and a providore built on provenance.</h2></Reveal>
        <Reveal delay={0.1}>
          <p className="lede">Nimoh is a modern Indian kitchen and providore in Double Bay. We cook with care for where food comes from and the people who share it.</p>
        </Reveal>
      </div>
    </section>
  )
}

export function FoodWithPurpose() {
  return (
    <section id="purpose" className="section section--emerald">
      <div className="wrap purpose">
        <Reveal><p className="eyebrow eyebrow--light">Food with purpose</p><h2>Five principles, on every plate.</h2></Reveal>
        <ul className="purpose__grid">
          {philosophy.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.06} className="purpose__card">
              <span className="purpose__icon"><Icon name={p.icon} size={26} /></span>
              <h3>{p.title}</h3>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Signature({ dishes }: { dishes: Dish[] }) {
  const featured = dishes.filter((d) => d.signature)
  return (
    <section id="signature" className="section">
      <div className="wrap">
        <Reveal><p className="eyebrow">Featured</p><h2>Signature dishes</h2></Reveal>
        <ul className="sig__grid">
          {featured.slice(0, 4).map((d, i) => (
            <Reveal as="li" key={d.id} delay={i * 0.07} className={i === 0 ? 'sig__lead' : ''}><DishCard dish={d} large={i === 0} /></Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <section id="story" className="section section--sage">
      <div className="wrap story">
        <Reveal className="story__media"><Photo src={storyImage} alt="The Nimoh founders" label="Our story" className="story__img" /></Reveal>
        <div>
          <Reveal><p className="eyebrow">Our story</p><h2>Family &amp; community at the heart of Nimoh.</h2></Reveal>
          <Reveal delay={0.08}>
            <p className="lede">Family and community are one of Nimoh’s five core principles, and they shape how we cook and who we cook for.</p>
          </Reveal>
          {/* TODO: add the founder's name, photo and approved story in data/content.ts */}
          <Reveal delay={0.14}><p className="note">Founder profile coming soon.</p></Reveal>
        </div>
      </div>
    </section>
  )
}

export function Philosophy() {
  return (
    <section id="philosophy" className="section">
      <div className="wrap">
        <Reveal><p className="eyebrow">Food philosophy</p><h2>Where it comes from matters.</h2>
          <p className="lede">Our core philosophy is simple: grass fed, free range, seed oil free, ethically sourced, and rooted in family and community.</p></Reveal>
        <ul className="phil__list">
          {philosophy.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.05} className="phil__item"><Icon name={p.icon} size={22} /><span>{p.title}</span></Reveal>
          ))}
        </ul>
        {/* TODO: list named suppliers / farms once approved by the venue. */}
      </div>
    </section>
  )
}

export function Visit() {
  const hours = business.hours
  return (
    <section id="visit" className="section section--emerald">
      <div className="wrap visit">
        <div>
          <Reveal><p className="eyebrow eyebrow--light">Visit us</p><h2>Double Bay</h2></Reveal>
          <Reveal delay={0.06}>
            <address className="visit__addr">{business.address.street}<br />{business.address.suburb} {business.address.state} {business.address.postcode}</address>
            <p><a className="link-light" href={business.phoneHref}>{business.phone}</a></p>
            <p><a className="link-light" href={`mailto:${business.email}`}>{business.email}</a></p>
            <h3 className="visit__h">Opening hours</h3>
            {hours.length ? (
              <dl className="hours">{hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.hours}</dd></div>)}</dl>
            ) : <p>Please call us for current opening hours.</p>}
            <div className="hero__cta">
              <a className="btn btn--gold" href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noopener noreferrer">Get directions</a>
              <a className="btn btn--ghost" href={business.phoneHref}><Icon name="phone" size={16} />Call now</a>
            </div>
          </Reveal>
        </div>
        <Reveal className="visit__map">
          <iframe title={`Map of ${fullAddress}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} />
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div><p className="footer__brand">Nimoh</p><p>{business.tagline}</p></div>
        <div>
          <h3>Contact</h3>
          <p><a href={business.phoneHref}>{business.phone}</a></p>
          <p><a href={`mailto:${business.email}`}>{business.email}</a></p>
          <p>{business.address.street}, {business.address.suburb} {business.address.state} {business.address.postcode}</p>
        </div>
        <div>
          <h3>Follow</h3>
          {business.social.length
            ? business.social.map((s) => <p key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></p>)
            : <p><a href={business.website} target="_blank" rel="noopener noreferrer">nimoh.com.au</a></p>}
        </div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} Nimoh – Modern Indian Kitchen &amp; Providore</p>
    </footer>
  )
}
