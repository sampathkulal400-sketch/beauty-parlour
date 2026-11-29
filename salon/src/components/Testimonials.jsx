import { useEffect, useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import { TESTIMONIALS } from '../config'

const ROTATE_MS = 7000

export default function Testimonials() {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useReveal(ref)

  // Auto-advance, unless the visitor is interacting or prefers reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), ROTATE_MS)
    return () => clearInterval(id)
  }, [paused, index])

  const go = (dir) => setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section
      id="testimonials"
      ref={ref}
      aria-labelledby="testimonials-title"
      className="bg-blush/70 px-6 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="eyebrow" data-reveal>Kind words</p>
        <h2 id="testimonials-title" data-reveal className="mt-4 font-serif text-5xl leading-[1.02] sm:text-6xl">
          What our clients <em className="italic text-gold-dark">say</em>
        </h2>

        <div
          data-reveal
          className="mt-10"
          role="group"
          aria-roledescription="carousel"
          aria-label="Client reviews"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* All cards share one grid cell so the container is as tall as the tallest card */}
          <div className="grid" aria-live={paused ? 'polite' : 'off'}>
            {TESTIMONIALS.map((t, i) => {
              const on = i === index
              return (
                <figure
                  key={t.name}
                  aria-hidden={!on}
                  aria-label={`Review ${i + 1} of ${TESTIMONIALS.length}`}
                  className={`col-start-1 row-start-1 flex flex-col items-center justify-center rounded-[2rem] bg-ivory px-8 py-10 shadow-[0_30px_80px_-40px_rgba(58,42,32,0.45)] transition-all duration-[900ms] ease-out sm:px-16 sm:py-12 ${
                    on ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-4 scale-[0.98] opacity-0'
                  }`}
                >
                  <span aria-hidden="true" className="font-serif text-7xl leading-none text-gold">“</span>
                  <blockquote className="font-serif text-2xl leading-snug sm:text-3xl">{t.quote}</blockquote>
                  <figcaption className="mt-6">
                    <span className="block text-sm font-medium uppercase tracking-[0.2em]">{t.name}</span>
                    <span className="mt-1 block text-sm text-brown-soft">{t.service}</span>
                  </figcaption>
                </figure>
              )
            })}
          </div>

          <div className="mt-6 flex items-center justify-center gap-6">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="h-11 w-11 rounded-full border border-brown/30 transition hover:bg-brown hover:text-ivory">←</button>
            <div className="flex gap-3">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === index}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span className={`block h-2 rounded-full bg-brown transition-all duration-500 ${i === index ? 'w-8 opacity-100' : 'w-2 opacity-25'}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className="h-11 w-11 rounded-full border border-brown/30 transition hover:bg-brown hover:text-ivory">→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
