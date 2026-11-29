import { useEffect, useRef, useState } from 'react'
import { asset } from '../config'

/**
 * Short looping background clip used inside the page (not the scroll-scrubbed hero).
 *  - Doesn't download until it is close to the viewport.
 *  - Plays only while visible, pauses when scrolled away (saves battery / memory).
 *  - Stays a plain poster image on mobile and for reduced-motion, Save-Data or low-memory visitors.
 */
function canAnimate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.matchMedia('(max-width: 768px)').matches) return false
  const c = navigator.connection
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return false
  if (navigator.deviceMemory && navigator.deviceMemory <= 4) return false
  return true
}

export default function AmbientVideo({ src, poster, alt, width, height, className = '' }) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const [animate] = useState(canAnimate)
  const [loadSrc, setLoadSrc] = useState(false)

  useEffect(() => {
    if (!animate) return undefined
    const wrap = wrapRef.current
    const io = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current
        if (entry.isIntersecting) {
          setLoadSrc(true)
          video?.play().catch(() => {})
        } else {
          video?.pause()
        }
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(wrap)
    return () => io.disconnect()
  }, [animate])

  // The src is attached after the observer fires, so start playback once it can play.
  const onCanPlay = () => {
    const wrap = wrapRef.current
    const r = wrap.getBoundingClientRect()
    if (r.bottom > 0 && r.top < window.innerHeight) videoRef.current?.play().catch(() => {})
  }

  return (
    <div ref={wrapRef} className="h-full w-full">
      {animate ? (
        <video
          ref={videoRef}
          src={loadSrc ? asset(src) : undefined}
          poster={asset(poster)}
          width={width}
          height={height}
          muted
          loop
          playsInline
          preload={loadSrc ? "auto" : "none"}
          onCanPlay={onCanPlay}
          aria-label={alt}
          role="img"
          disablePictureInPicture
          disableRemotePlayback
          className={className}
        />
      ) : (
        <img src={asset(poster)} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={className} />
      )}
    </div>
  )
}
