import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import CinematicVideo from './components/CinematicVideo'
import Services from './components/Services'
import Experience from './components/Experience'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    // Mobile address-bar show/hide shouldn't re-measure the pinned video section.
    ScrollTrigger.config({ ignoreMobileResize: true })
    // Re-measure once fonts/images have settled.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ivory focus:px-5 focus:py-3 focus:text-brown"
      >
        Skip to content
      </a>
      <Navbar language={language} onLanguageChange={() => setLanguage((current) => current === 'en' ? 'kn' : 'en')} />
      <main>
        <CinematicVideo language={language} />
        <Services language={language} />
        <Experience />
        <Gallery />
        <Testimonials />
        <Booking language={language} />
      </main>
      <Footer />
    </>
  )
}
