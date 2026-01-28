import { Advantages } from '../components/Sections/Advantages'
import { AIRevolution } from '../components/Sections/AIRevolution'
import { Hero } from '../components/Sections/Hero'
import { Reviews } from '../components/Sections/Reviews'
import { ServicesPreview } from '../components/Sections/ServicesPreview'
import './Home.css'

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Advantages />
      <AIRevolution />
      <Reviews />
    </>
  )
}

