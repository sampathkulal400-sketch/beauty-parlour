import { useEffect, useState } from 'react'
import { BRAND, NAV_LINKS } from '../config'

export default function Navbar({ language, onLanguageChange }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  const languageLabel = language === 'en' ? 'ಕನ್ನಡ' : 'English'
  const languageAriaLabel = language === 'en' ? 'Switch key information to Kannada' : 'Switch key information to English'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-ivory/85 text-brown shadow-[0_1px_0_rgba(58,42,32,0.08)] backdrop-blur-md' : 'text-ivory'
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:py-5">
        <a href="#home" className="font-serif text-xl uppercase tracking-[0.28em] sm:text-2xl" onClick={() => setOpen(false)}>
          Lumière <span className={solid ? 'text-gold-dark' : 'text-gold-light'}>Beauté</span>
          <span className="sr-only"> — {BRAND.short} home</span>
        </a>

        <ul className="hidden items-center gap-10 text-sm uppercase tracking-[0.2em] md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-1 transition-opacity hover:opacity-70 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onLanguageChange}
          aria-label={languageAriaLabel}
          className="hidden rounded-full border border-current/30 px-4 py-2 text-xs font-medium transition-colors hover:bg-current/10 md:inline-flex"
        >
          {languageLabel}
        </button>

        <a href="#contact" className="btn-gold hidden !px-5 !py-2.5 !text-xs md:inline-flex">
          Book Appointment
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-px w-full bg-current transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      <div id="mobile-menu" className={`border-t border-brown/10 bg-ivory px-6 pb-8 pt-4 text-brown md:hidden ${open ? 'block' : 'hidden'}`}>
        <ul className="flex flex-col">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-brown/10 py-4 font-serif text-3xl">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-6 w-full">
          Book Appointment
        </a>
        <button
          type="button"
          onClick={onLanguageChange}
          aria-label={languageAriaLabel}
          className="mt-4 w-full rounded-full border border-brown/20 px-5 py-3 text-sm font-medium"
        >
          {languageLabel}
        </button>
      </div>
    </header>
  )
}
