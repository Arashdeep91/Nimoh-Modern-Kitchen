import { useEffect, useState } from 'react'
import { dishes as localDishes, reviews as localReviews } from './data/content'
import type { Dish, Review } from './data/types'
import { getDishes, getReviews } from './lib/repository'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Menu } from './components/Menu'
import { Gallery } from './components/Gallery'
import { Testimonials } from './components/Testimonials'
import { Footer, FoodWithPurpose, Intro, Philosophy, Signature, Story, Visit } from './components/Sections'

export default function App() {
  const [dishes, setDishes] = useState<Dish[]>(localDishes)
  const [reviews, setReviews] = useState<Review[]>(localReviews)
  useEffect(() => { getDishes().then(setDishes); getReviews().then(setReviews) }, [])
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <FoodWithPurpose />
        <Signature dishes={dishes} />
        <Menu dishes={dishes} />
        <Story />
        <Philosophy />
        <Gallery />
        <Testimonials reviews={reviews} />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
