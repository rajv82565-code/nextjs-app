import Navbar from '../Layout/Navbar'
import Hero from '../Sections/Hero'
import Footer from '../Layout/Footer'
import BackgroundElements from '../Layout/BackgroundElements'

// Import other sections just in case
import About from '../Sections/About'
import Banner from '../Sections/Banner'
import CTA from '../Sections/CTA'
import Contact from '../Sections/Contact'
import FAQ from '../Sections/FAQ'
import Marquee from '../Sections/Marquee'
import Prizes from '../Sections/Prizes'
import Timeline from '../Sections/Timeline'
import Tracks from '../Sections/Tracks'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-indigo-500/30">
      <div className="cursor-dot" />
      <BackgroundElements />
      <Navbar />
      
      <div className="flex flex-col gap-0">
        <Hero />
        <Marquee />
        <About />
        <Tracks />
        <Prizes />
        <Timeline />
        <Banner />
        <FAQ />
        <CTA />
        <Contact />
      </div>

      <Footer />
    </main>
  )
}
