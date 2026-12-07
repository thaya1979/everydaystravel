import { IMAGEKIT_ENDPOINT } from './lib/imagekit-gallery'
import LandingContent from './components/LandingContent'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HomeFleet from './components/HomeFleet'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const heroClips = [
  IMAGEKIT_ENDPOINT + 'Videos/hero_video_1/ik-video.mp4?updatedAt=1796648679652',
  IMAGEKIT_ENDPOINT + 'Videos/Hero_video2.mp4?tr=w-960,q-65,f-mp4',
  IMAGEKIT_ENDPOINT + 'Videos/Herosection_video3.mp4?tr=w-960,q-65,f-mp4',
]

const heroPoster = IMAGEKIT_ENDPOINT + 'Group%20vehicle%20images/IMG_3039.jpg'
const footerPoster = IMAGEKIT_ENDPOINT + 'Videos/Hero_video1.mp4/ik-thumbnail.jpg'

export default function Home() {
  return (
    <>
      <Navbar />
      {/* The story copy that used to sit here is coming back once the card
          layout is settled — pass `story` and `storyCta` again to restore it. */}
      <Hero
        imageSrc={heroPoster}
        videoSrc={heroClips}
        lines={[
          { text: 'Choose Everydays Travel', accent: false },
          { text: 'for coach hire in London', accent: true },
        ]}
        subtext="Private coach and minibus hire with professional drivers across London and Surrey. From airport transfers and school trips to corporate events and days out, choose a vehicle for your group and itinerary."
        inlineForm
      />
      <HomeFleet />
      <LandingContent page="home" />
      <Testimonials />
      <Footer video={heroClips[2]} poster={footerPoster} />
    </>
  )
}
