import { TOURISMO_PHOTO } from '@/app/lib/fleet-media'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ServicesGrid from '../components/ServicesGrid'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import { createPageMetadata } from '../lib/seo'

export const metadata = createPageMetadata({
  title: 'Coach and Minibus Hire Services in London and Surrey',
  description:
    'Coach and minibus hire across London, Surrey and the UK: airport transfers, corporate travel, weddings, school trips, group travel and private hire.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <Hero
        badge="Our Services"
        lines={[
          { text: 'Coach and Minibus',     accent: false },
          { text: 'Hire Services in', accent: false },
          { text: 'London and Surrey', accent: true  },
        ]}
        subtext="Book a coach or minibus with a driver for airport transfers, school trips, conferences, weddings or private group travel. Choose your journey below."
        imageSrc={TOURISMO_PHOTO}
      />
      <ServicesGrid />
      <Testimonials />
      <Footer />
    </>
  )
}
