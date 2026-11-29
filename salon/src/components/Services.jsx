import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import { asset, SERVICES } from '../config'

export default function Services({ language }) {
  const ref = useRef(null)
  const isKannada = language === 'kn'
  useReveal(ref)

  // Lets a service card pre-select that service in the booking form.
  const choose = (title) => window.dispatchEvent(new CustomEvent('lb:service', { detail: title }))

  return (
    <section
      id="services"
      ref={ref}
      lang={language}
      aria-labelledby="services-title"
      className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-ivory px-6 pb-16 pt-16 sm:px-10 sm:pb-24 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow" data-reveal>{isKannada ? 'ನಮ್ಮ ಸೇವೆಗಳು' : 'Our services'}</p>
            <h2 id="services-title" data-reveal className="mt-4 font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              {isKannada ? (
                <>ಕೂದಲು, ತ್ವಚೆ, ಸಿಂಗಾರ—<em className="italic text-gold-dark">ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ.</em></>
              ) : (
                <>Care for hair, skin <em className="italic text-gold-dark">and every detail.</em></>
              )}
            </h2>
          </div>
          <p data-reveal className="max-w-md text-lg text-brown-soft lg:col-span-5 lg:justify-self-end">
            {isKannada
              ? 'ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಪ್ರತಿ ಸೇವೆಯನ್ನೂ ರೂಪಿಸುತ್ತೇವೆ. ಕೆಳಗಿನವುಗಳಲ್ಲಿ ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ಆರಿಸಿ, ಭೇಟಿಯ ಸಮಯ ನಿಗದಿಪಡಿಸಿ.'
              : 'Six core treatments, each planned with you before we begin. Pick one to start your booking.'}
          </p>
        </header>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((s, i) => (
            <li key={s.title} data-reveal>
              <a
                href="#contact"
                onClick={() => choose(s.title)}
                aria-label={isKannada ? `${s.knTitle} ಸೇವೆ ಆರಿಸಿ` : `Book ${s.title}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-beige shadow-[0_20px_50px_-30px_rgba(58,42,32,0.5)] transition-shadow duration-700 hover:shadow-[0_30px_70px_-30px_rgba(58,42,32,0.7)]"
              >
                <img
                  src={asset(`images/${s.img}.webp`)}
                  alt=""
                  width="576"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/85 via-brown/20 to-transparent transition-opacity duration-700 group-hover:from-brown/90" />
                <span className="absolute left-6 top-6 font-serif text-lg text-ivory/80">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
                  <span className="mb-4 block h-px w-10 bg-gold transition-all duration-700 group-hover:w-24" />
                  <h3 className="font-serif text-3xl sm:text-4xl">{isKannada ? s.knTitle : s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:text-base">{isKannada ? s.knText : s.text}</p>
                  <span className={`mt-5 inline-flex items-center gap-2 text-xs text-gold-light transition-transform duration-500 group-hover:translate-x-1.5 ${isKannada ? '' : 'uppercase tracking-[0.25em]'}`}>
                    {isKannada ? 'ಈ ಸೇವೆ ಆರಿಸಿ' : 'Book this'} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
