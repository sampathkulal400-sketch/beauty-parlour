import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import { asset } from '../config'
import AmbientVideo from './AmbientVideo'

const POINTS = [
  ['One appointment at a time', 'Your stylist or therapist is with you for the whole visit.'],
  ['Products we trust', 'We choose products for how they perform, and explain what we use.'],
  ['A team that listens', 'Every visit starts with a short conversation about what you want.'],
]

export default function Experience() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-title"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-cream to-blush/70 px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Photography */}
        <div className="relative lg:col-span-7">
          <div data-clip className="relative aspect-[16/11] overflow-hidden rounded-[2rem] bg-beige">
            <div data-parallax="8" className="absolute inset-x-0 -top-[12%] h-[124%]">
              <AmbientVideo
                src="videos/salon-ambient.mp4"
                poster="images/exp-main.webp"
                alt="Slow camera movement through the salon's styling area"
                width={1280}
                height={720}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div
            data-clip
            className="absolute -bottom-14 -right-2 hidden aspect-[4/5] w-[34%] overflow-hidden rounded-[1.5rem] border-8 border-ivory bg-beige shadow-2xl sm:block lg:-right-14"
          >
            <div data-parallax="10" className="absolute inset-x-0 -top-[14%] h-[128%]">
              <img
                src={asset('images/exp-detail.webp')}
                alt="Fresh white flowers on a marble stand beside a pillar"
                width="576"
                height="720"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-5 lg:pl-10">
          <p className="eyebrow" data-reveal>The beauty experience</p>
          <h2 id="experience-title" data-reveal className="mt-4 font-serif text-5xl leading-[1.02] sm:text-6xl">
            A calm place to <em className="italic text-gold-dark">take your time.</em>
          </h2>
          <p data-reveal className="mt-8 text-lg leading-relaxed text-brown-soft">
            Lumière Beauté is a private salon where each appointment is planned around you. We start by talking through
            what you want, then look after the rest in a quiet room, with soft light and no queue.
          </p>
          <ul className="mt-10 space-y-6">
            {POINTS.map(([title, text]) => (
              <li key={title} data-reveal className="flex gap-5 border-t border-brown/15 pt-6">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                <div>
                  <h3 className="font-serif text-2xl">{title}</h3>
                  <p className="mt-1 text-brown-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a data-reveal href="#contact" className="btn-dark mt-10">
            Reserve your visit
          </a>
        </div>
      </div>
    </section>
  )
}
