import { business, philosophy, storyImage, fullAddress, mapsQuery } from '../data/content'
import { asset } from '../lib/asset'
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
        <Reveal delay={0.05}><h2>Great food starts long before it reaches the plate.</h2></Reveal>
        <Reveal delay={0.1}>
          <p className="lede">It begins with understanding ingredients, knowing where they come from, respecting how they are produced and bringing them together with care. Nimoh is a modern Indian kitchen and providore in Double Bay, NSW.</p>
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
              <p>{p.blurb}</p>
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
          {featured.slice(0, 5).map((d, i) => (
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
          <Reveal><p className="eyebrow">Our story</p><h2>The thinking behind Nimoh.</h2></Reveal>
          <Reveal delay={0.08}>
            <p className="lede">At the heart of Nimoh is a founder whose passion for food goes beyond cooking. With a Master’s Degree in Food Science, specialising in Meat Technology and Nutrition, and more than a decade of experience in Sydney’s premium food and meat industry, she brings a unique understanding of ingredients, food quality, sourcing and nutrition.</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p>Nimoh was born from this knowledge and a simple ambition: to bring together the science of food, the art of cooking and a genuine commitment to better ingredients. Today, that philosophy shapes everything we do, from the ingredients we select to the food we prepare and the experience we create for our customers.</p>
          </Reveal>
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
          <p className="lede">We carefully select premium ingredients, prioritising quality, freshness and flavour, and we work with trusted suppliers who share our commitment to responsible and ethical sourcing.</p></Reveal>
        <ul className="phil__list">
          {[
            ['Quality without compromise', 'Premium ingredients, chosen for quality, freshness and exceptional flavour in everything we serve.'],
            ['Responsible sourcing', 'Transparency, and trusted suppliers who share our commitment to responsible and ethical sourcing.'],
            ['Nutrition-led thinking', 'Inspired by food science and nutrition: better food choices begin with understanding what goes into our food.'],
            ['Honest food, honest values', 'Knowing our ingredients, understanding their origins and being transparent about what we serve.'],
          ].map(([t, b], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="phil__item"><h3>{t}</h3><p>{b}</p></Reveal>
          ))}
        </ul>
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
        <div><img className="footer__logo" src={asset(business.logo)} alt="Nimoh – grass fed, free range, ethically sourced" width="240" height="72" loading="lazy" /><p>{business.tagline}</p></div>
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
