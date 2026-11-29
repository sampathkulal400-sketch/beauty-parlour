import { useEffect, useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import { asset, GALLERY } from '../config'

export default function Gallery() {
  const ref = useRef(null)
  const dialogRef = useRef(null)
  const [active, setActive] = useState(null) // index of the open image, or null
  useReveal(ref)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (active !== null && !d.open) d.showModal()
    if (active === null && d.open) d.close()
  }, [active])

  const step = (dir) => setActive((i) => (i + dir + GALLERY.length) % GALLERY.length)
  const item = active !== null ? GALLERY[active] : null

  return (
    <section id="gallery" ref={ref} aria-labelledby="gallery-title" className="bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 text-center">
          <p className="eyebrow" data-reveal>Gallery</p>
          <h2 id="gallery-title" data-reveal className="mx-auto mt-4 max-w-3xl font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Inside <em className="italic text-gold-dark">the salon</em>
          </h2>
        </header>

        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          {GALLERY.map((g, i) => (
            <li key={g.img} data-reveal className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open photo: ${g.caption}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-beige"
              >
                <img
                  src={asset(`images/${g.img}.webp`)}
                  alt={g.caption}
                  width={g.w}
                  height={g.h}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brown/75 to-transparent px-5 pb-4 pt-12 text-left font-serif text-xl text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {g.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialogRef.current && setActive(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto w-[min(92vw,1100px)] max-w-none rounded-2xl bg-brown p-3 text-ivory backdrop:bg-brown/80 backdrop:backdrop-blur-sm sm:p-4"
      >
        {item && (
          <figure>
            <img
              src={asset(`images/${item.img}.webp`)}
              alt={item.caption}
              width={item.w}
              height={item.h}
              className="mx-auto max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
            />
            <figcaption className="flex items-center justify-between gap-4 px-1 pt-4">
              <span className="font-serif text-2xl">{item.caption}</span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="h-11 w-11 rounded-full border border-ivory/30 transition hover:bg-ivory/10">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="h-11 w-11 rounded-full border border-ivory/30 transition hover:bg-ivory/10">→</button>
                <button type="button" onClick={() => setActive(null)} aria-label="Close photo viewer" className="h-11 w-11 rounded-full border border-ivory/30 transition hover:bg-ivory/10">✕</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
