import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { asset, VIDEO } from '../config'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-controlled cinematic intro.
 *
 * How it works
 *  - The section is pinned by ScrollTrigger for 4 screen-heights (3 on mobile).
 *  - Scroll progress (0–1) is eased, converted to a frame index, and written to
 *    video.currentTime. The video never plays on its own: scrolling down moves it
 *    forward, scrolling up moves it backward, and it holds on whatever frame matches
 *    the scroll position.
 *  - At progress 1 (the last frame) the pin releases and the page carries on.
 *
 * Modes
 *  - "video"  : the scrubbed video (default)
 *  - "stills" : lightweight fallback, 8 frames from the video cross-fading with scroll.
 *               Used for lower-powered devices, slow connections, long loads and video errors.
 *  - "static" : poster image only, no pinning. Used for prefers-reduced-motion.
 */

const FPS = 24 // frame rate of the supplied clip; only used to snap seeks to whole frames
const LOAD_TIMEOUT_MS = 20000

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// 0 → 1 between a and b, holds until c, back to 0 by d
const beat = (p, a, b, c, d) => (p < a ? 0 : p < b ? (p - a) / (b - a) : p < c ? 1 : p < d ? 1 - (p - c) / (d - c) : 0)

const CAPTIONS = [
  { label: 'Arrive', text: 'Step inside and take your time.', range: [0.2, 0.3, 0.42, 0.5] },
  { label: 'Settle in', text: 'Private stations, soft light, no rush.', range: [0.52, 0.6, 0.72, 0.8] },
  { label: 'Your chair', text: 'Your appointment begins here.', range: [0.86, 0.93, 1.2, 1.3], cta: true },
]

function pickInitialMode() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static'
  const c = navigator.connection
  const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4
  const lowPower = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
  const slowConnection = c && (c.saveData || /^(slow-)?[23]g$/.test(c.effectiveType || ''))
  return lowMemory || lowPower || slowConnection ? 'stills' : 'video'
}

export default function CinematicVideo({ language }) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const introRef = useRef(null)
  const cueRef = useRef(null)
  const barRef = useRef(null)
  const capRefs = useRef([])
  const stillRefs = useRef([])
  const stillsWrapRef = useRef(null)
  const durationRef = useRef(0)
  const readyRef = useRef(false)

  const [mode, setMode] = useState(pickInitialMode)
  const [isSmall] = useState(() => window.matchMedia('(max-width: 768px)').matches)
  const [blobUrl, setBlobUrl] = useState(null)
  const [loadPct, setLoadPct] = useState(0)
  const [ready, setReady] = useState(false)

  const videoSrc = asset(isSmall ? VIDEO.mobile : VIDEO.desktop)
  const isKannada = language === 'kn'

  // 1) Download the whole clip into memory before scrubbing.
  //    Seeking inside a fully-buffered blob is instant and doesn't depend on the host
  //    supporting HTTP range requests (which iOS Safari needs for streamed video).
  useEffect(() => {
    if (mode !== 'video') return undefined
    const ctrl = new AbortController()
    let objectUrl = null

    ;(async () => {
      try {
        const res = await fetch(videoSrc, { signal: ctrl.signal })
        if (!res.ok) throw new Error(`Video request failed (${res.status})`)
        const total = Number(res.headers.get('content-length')) || 0
        let blob
        if (res.body && res.body.getReader && total) {
          const reader = res.body.getReader()
          const chunks = []
          let received = 0
          let lastProgress = 0
          for (;;) {
            const { done, value } = await reader.read()
            if (done) break
            chunks.push(value)
            received += value.length
            const progress = received / total
            if (progress - lastProgress >= 0.08 || received >= total) {
              lastProgress = progress
              setLoadPct(progress)
            }
          }
          blob = new Blob(chunks, { type: 'video/mp4' })
        } else {
          blob = await res.blob()
        }
        objectUrl = URL.createObjectURL(blob)
        setBlobUrl(objectUrl)
      } catch (err) {
        if (err.name !== 'AbortError') setMode('stills')
      }
    })()

    // Very slow connection: don't make the visitor wait, use the lightweight version.
    const timer = setTimeout(() => {
      if (!readyRef.current) setMode('stills')
    }, isSmall ? 10000 : LOAD_TIMEOUT_MS)

    return () => {
      ctrl.abort()
      clearTimeout(timer)
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [mode, videoSrc])

  // 2) Pin the section and drive the video (or stills) from scroll.
  useEffect(() => {
    if (mode === 'static') return undefined

    const section = sectionRef.current
    const video = mode === 'video' ? videoRef.current : null
    let progress = 0 // raw scroll progress from ScrollTrigger
    let smooth = 0 // eased progress that the video follows
    let lastIdx = -1 // last frame index we asked the video for
    let raf = 0
    const seekFps = isSmall ? FPS / 2 : FPS

    const paint = (p) => {
      // Intro text fades away as the camera starts moving.
      const intro = introRef.current
      if (intro) {
        const o = 1 - clamp((p - 0.05) / 0.15)
        intro.style.opacity = o
        intro.style.transform = `translate3d(0, ${-(1 - o) * 40}px, 0)`
        intro.inert = o < 0.3
      }
      if (cueRef.current) cueRef.current.style.opacity = 1 - clamp(p / 0.04)
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`

      CAPTIONS.forEach((cap, i) => {
        const el = capRefs.current[i]
        if (!el) return
        const o = beat(p, ...cap.range)
        el.style.opacity = o
        el.style.transform = `translate3d(0, ${(1 - o) * 24}px, 0)`
        el.inert = o < 0.5
      })

      if (!video) {
        const layers = stillRefs.current
        const pos = p * (layers.length - 1)
        layers.forEach((layer, i) => {
          if (layer) layer.style.opacity = clamp(1 - Math.abs(pos - i))
        })
        if (stillsWrapRef.current) stillsWrapRef.current.style.transform = `scale(${1 + p * 0.06})`
      }
    }

    // Seek loop: only runs while there is something left to catch up on, never while idle.
    const tick = () => {
      raf = 0
      if (!video) return
      smooth += (progress - smooth) * 0.2
      if (Math.abs(progress - smooth) < 0.0004) smooth = progress

      const duration = durationRef.current
      if (duration && !video.seeking) {
        const frames = Math.max(1, Math.round(duration * seekFps))
        const idx = Math.round(smooth * (frames - 1))
        if (idx !== lastIdx) {
          lastIdx = idx
          video.currentTime = Math.min(duration - 0.001, idx / seekFps + 0.001)
        }
      }
      if (duration && (smooth !== progress || video.seeking)) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onMeta = () => {
      durationRef.current = video.duration || 0 // real duration, not a hardcoded 10s
      kick()
    }
    const onData = () => {
      readyRef.current = true
      setReady(true)
      // One muted play→pause "unlocks" frame seeking on iOS Safari. It is paused straight
      // away, and the next tick re-seeks to the exact frame for the current scroll position.
      video
        .play()
        .then(() => {
          video.pause()
          lastIdx = -1
          kick()
        })
        .catch(() => {})
      kick()
    }
    const onError = () => setMode('stills')

    if (video) {
      video.addEventListener('loadedmetadata', onMeta)
      video.addEventListener('loadeddata', onData)
      video.addEventListener('error', onError)
      if (video.readyState >= 1) onMeta()
      if (video.readyState >= 2) onData()
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (isSmall ? 3 : 4))}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress = self.progress
          paint(progress)
          kick()
        },
        onRefresh: (self) => {
          progress = self.progress
          smooth = progress
          paint(progress)
          kick()
        },
      })
    }, section)

    paint(0)

    return () => {
      ctx.revert()
      if (raf) cancelAnimationFrame(raf)
      if (video) {
        video.removeEventListener('loadedmetadata', onMeta)
        video.removeEventListener('loadeddata', onData)
        video.removeEventListener('error', onError)
      }
    }
  }, [mode, isSmall])

  const animated = mode !== 'static'

  return (
    <section
      id="home"
      ref={sectionRef}
      lang={language}
      aria-label={isKannada ? 'Lumière Beauté ಪರಿಚಯ' : 'Cinematic introduction to Lumière Beauté'}
      className="relative z-0 h-svh w-full overflow-hidden bg-brown text-ivory"
    >
      {/* ── Media layer ─────────────────────────────── */}
      {mode === 'video' && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={blobUrl || undefined}
          poster={asset(VIDEO.poster)}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      {mode === 'stills' && (
        <div ref={stillsWrapRef} className="absolute inset-0 will-change-transform" aria-hidden="true">
          {VIDEO.stills.map((s, i) => (
            <img
              key={s}
              ref={(el) => (stillRefs.current[i] = el)}
              src={asset(s)}
              alt=""
              width="1280"
              height="720"
              decoding="async"
              fetchPriority={i === 0 ? 'high' : 'auto'}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
        </div>
      )}

      {mode === 'static' && (
        <img
          src={asset(VIDEO.poster)}
          alt=""
          width="1280"
          height="720"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Readability overlay: darker on the left and top where text and nav sit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(40,26,18,.5) 0%, rgba(40,26,18,.22) 55%, rgba(40,26,18,.04) 100%), linear-gradient(180deg, rgba(40,26,18,.32) 0%, rgba(40,26,18,0) 20%), linear-gradient(0deg, rgba(40,26,18,.42) 0%, rgba(40,26,18,0) 40%)',
        }}
      />

      {/* ── Intro copy ──────────────────────────────── */}
      <div
        ref={introRef}
        className="absolute inset-0 z-10 flex flex-col justify-end px-6 pb-32 will-change-transform sm:px-12 lg:px-20 lg:pb-36"
      >
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-gold-light">
          {isKannada ? 'ನಿಮ್ಮ ಸೌಂದರ್ಯ ಆರೈಕೆಯ ತಾಣ' : 'Luxury beauty salon'}
        </p>
        <h1 className="max-w-4xl font-serif text-[clamp(3.25rem,9.5vw,8.5rem)] font-medium leading-[0.95] tracking-tight [text-shadow:0_2px_30px_rgba(40,26,18,0.35)]">
          {isKannada ? (
            <>ನಿಮ್ಮ ಸಹಜ ಅಂದಕ್ಕೆ, <em className="font-normal italic text-gold-light">ಇನ್ನಷ್ಟು ಕಳೆ.</em></>
          ) : (
            <>Beauty begins <em className="font-normal italic text-gold-light">with you.</em></>
          )}
        </h1>
        <p className="mt-6 max-w-xl text-base text-ivory/90 sm:text-lg">
          {isKannada ? 'ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ತಿಳಿದು, ನಿಮಗೊಪ್ಪುವ ಆರೈಕೆ ನೀಡುತ್ತೇವೆ.' : 'Discover a beauty experience designed around you.'}
        </p>
        <div className="mt-9">
          <a href="#contact" className="btn-gold">
            {isKannada ? 'ಸಮಯ ನಿಗದಿಪಡಿಸಿ' : 'Book Appointment'}
          </a>
        </div>
      </div>

      {/* ── Chapter captions (appear while the camera moves) ── */}
      {animated &&
        CAPTIONS.map((cap, i) => (
          <div
            key={cap.label}
            ref={(el) => (capRefs.current[i] = el)}
            className="absolute inset-x-0 bottom-24 z-10 px-6 opacity-0 will-change-transform sm:px-12 lg:bottom-28 lg:px-20"
          >
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold-light">
              {isKannada ? ['ಒಳಬನ್ನಿ', 'ನಿಮ್ಮ ಸಮಯ', 'ನಿಮ್ಮ ಆರೈಕೆ'][i] : cap.label}
            </p>
            <p className="mt-3 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {isKannada ? ['ಸ್ವಲ್ಪ ಆರಾಮವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಿ.', 'ನಿಮಗಾಗಿ ಮೀಸಲಾದ ಜಾಗ—ನಿಧಾನವಾಗಿ, ನೆಮ್ಮದಿಯಿಂದ ಆರೈಕೆ.', 'ನಿಮ್ಮ ಆರೈಕೆ ಇಲ್ಲಿಂದಲೇ ಆರಂಭ.'][i] : cap.text}
            </p>
            {cap.cta && (
              <a href="#contact" className="btn-gold mt-7">
                {isKannada ? 'ಸಮಯ ನಿಗದಿಪಡಿಸಿ' : 'Book Appointment'}
              </a>
            )}
          </div>
        ))}

      {/* ── Scroll indicator ────────────────────────── */}
      <div
        ref={cueRef}
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-ivory/80"
      >
        {isKannada ? 'ಇನ್ನಷ್ಟು ನೋಡಿ' : 'Scroll'}
        <span className="block h-12 w-px overflow-hidden bg-ivory/25">
          <span className="scroll-cue-line block h-full w-full bg-gold-light" />
        </span>
      </div>

      {/* Progress rail */}
      {animated && (
        <div aria-hidden="true" className="absolute right-0 top-0 z-10 h-full w-[3px] bg-ivory/10">
          <div ref={barRef} className="h-full origin-top bg-gold" style={{ transform: 'scaleY(0)' }} />
        </div>
      )}

      {/* Loading state: poster stays visible underneath */}
      {mode === 'video' && !ready && (
        <div
          role="status"
          aria-live="polite"
          className="absolute bottom-7 right-6 z-10 w-44 text-right text-[0.65rem] uppercase tracking-[0.3em] text-ivory/80 sm:right-12"
        >
          {isKannada ? 'ನಿಮ್ಮ ಭೇಟಿಗೆ ಸಿದ್ಧತೆ ನಡೆಯುತ್ತಿದೆ' : 'Preparing your visit'}
          <span className="mt-2 block h-px w-full bg-ivory/25">
            <span
              className="block h-full bg-gold transition-[width] duration-300"
              style={{ width: `${Math.round(loadPct * 100)}%` }}
            />
          </span>
        </div>
      )}
    </section>
  )
}
