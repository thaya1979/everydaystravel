import { HERO_POSTER, IMAGEKIT_ENDPOINT } from './lib/imagekit-gallery'
import { fleetCover } from './lib/fleet-cover'
import { FLEET_CATEGORIES } from './data/fleet'
import LandingContent from './components/LandingContent'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HomeFleet from './components/HomeFleet'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const heroVideo = IMAGEKIT_ENDPOINT + 'Videos/hero_video_1/ik-video.mp4?updatedAt=1796648679652'
const footerVideo = IMAGEKIT_ENDPOINT + 'Videos/Herosection_video3.MOV?tr=w-960,q-65,f-mp4'

export default function Home() {
  return (
    <>
      <Navbar />
      {/* The story copy that used to sit here is coming back once the card
          layout is settled — pass `story` and `storyCta` again to restore it. */}
      <Hero
        imageSrc={HERO_POSTER}
        videoSrc={heroVideo}
        carouselPhotos={FLEET_CATEGORIES.flatMap(category => category.vehicles.map(fleetCover)).filter((photo): photo is string => Boolean(photo))}
        lines={[
          { text: 'Coach and minibus hire', accent: false },
          { text: 'with a driver in London', accent: true },
        ]}
        subtext="Private coach and minibus hire with professional drivers across London and Surrey. From airport transfers and school trips to corporate events and days out, choose a vehicle for your group and itinerary."
        inlineForm
      />
      <HomeFleet />
      <LandingContent page="home" />
      <Testimonials />
      <Footer video={footerVideo} />
    </>
  )
}
