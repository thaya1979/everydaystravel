import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ServicesGrid from '../components/ServicesGrid'
import Footer from '../components/Footer'
import { createPageMetadata } from '../lib/seo'
import { CHAUFFEUR_CARS, LUXURY_MINIBUSES } from '../data/fleet'
import { COACH_PHOTO } from '../lib/fleet-media'

export const metadata = createPageMetadata({
  title: 'Chauffeur Cars, Minibuses and Coaches for Hire in London',
  description:
    'Browse the Everydays Travel fleet: luxury minibuses, executive coaches and chauffeur-driven cars for hire across London, Surrey and the UK.',
  path: '/fleet',
})

const carImage = CHAUFFEUR_CARS.find(vehicle => vehicle.slug === 'mercedes-s-class')!.image
const minibusImage = LUXURY_MINIBUSES.find(vehicle => vehicle.slug === '16-seater-minibus')!.image

const FLEET = [
  {
    name:        'Executive Cars',
    description: 'Chauffeur-driven luxury sedans ideal for executive travel, airport transfers, and corporate events.',
    image:       carImage,
    href:        '/fleet/chauffeur-cars',
  },
  {
    name:        'Luxury Minibuses',
    description: 'Premium minibuses for small groups, with comfort and style for up to 19 passengers.',
    image:       minibusImage,
    href:        '/fleet/luxury-minibuses',
  },
  {
    name:        'Executive Coaches',
    description: '35 to 55-seat executive coaches for group days out, events and longer journeys across the UK and Europe.',
    image:       COACH_PHOTO,
    href:        '/fleet/executive-coaches',
  },
]

export default function FleetPage() {
  return (
    <>
      <Navbar />
      <Hero
        badge="Our Fleet"
        lines={[
          { text: 'Chauffeur Cars,',  accent: false },
          { text: 'Minibuses and',   accent: false },
          { text: 'Coaches for Hire',  accent: true  },
        ]}
        subtext="Compare chauffeur cars, a 7-seat MPV, 16 and 19-seat minibuses and coaches for up to 55 passengers. All are available with a driver from London and Surrey."
        imageSrc={COACH_PHOTO}
      />
      <ServicesGrid
        services={FLEET}
        heading="Our Fleet"
        subtext="Choose a category to see vehicle photos, seating capacity and luggage space."
      />
      <Footer />
    </>
  )
}
