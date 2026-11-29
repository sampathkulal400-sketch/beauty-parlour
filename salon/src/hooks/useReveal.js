import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll animations for a section. Mark elements inside `scope` with:
 *   data-reveal            fade/slide up (staggered when several enter together)
 *   data-clip              image wrapper revealed with a clip-path wipe (inner <img> eases from zoomed-in)
 *   data-parallax="8"      element drifts ±8% of its own height while its parent scrolls past
 * Everything is skipped for visitors who prefer reduced motion.
 */
export default function useReveal(scope) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const smallScreen = window.matchMedia('(max-width: 768px)').matches

      ScrollTrigger.batch(root.querySelectorAll('[data-reveal]'), {
        start: 'top 90%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: smallScreen ? 0.65 : 1.1, ease: 'power3.out', stagger: smallScreen ? 0.06 : 0.12, overwrite: true }),
      })

      if (!smallScreen) {
        root.querySelectorAll('[data-clip]').forEach((el) => {
          const img = el.querySelector('img, video')
          const trigger = { trigger: el, start: 'top 85%', once: true }
          gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.out', scrollTrigger: trigger })
          if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: trigger })
        })

        root.querySelectorAll('[data-parallax]').forEach((el) => {
          const amount = parseFloat(el.dataset.parallax) || 8
          gsap.fromTo(
            el,
            { yPercent: -amount },
            { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      }
    })

    return () => mm.revert()
  }, [scope])
}
