# Lumière Beauté: cinematic scroll-driven salon website

React + Vite + Tailwind CSS v4 + GSAP ScrollTrigger.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Things you will want to change

| What | Where |
| --- | --- |
| WhatsApp number (one variable) | `WHATSAPP_NUMBER` in `src/config.js`, or `VITE_WHATSAPP_NUMBER` in `.env.local` (see `.env.example`). Country code + number, digits only. |
| Address, email, hours | `BRAND` in `src/config.js` (currently placeholders) |
| Services, gallery, testimonials | `SERVICES`, `GALLERY`, `TESTIMONIALS` in `src/config.js` (testimonials are placeholders) |
| Photos | Drop files in `public/images/` and edit the names in `src/config.js` |
| Colours / fonts | `@theme` block in `src/index.css` |

## How the video scroll works (`src/components/CinematicVideo.jsx`)

- The section is pinned for 4 screen-heights (3 on mobile). Scroll progress is eased and
  converted to a frame index, then written to `video.currentTime`. The video never plays on its own.
- Duration is read from the video's metadata; nothing is hardcoded to 10 s.
- Seeks are skipped while the browser is still seeking, snapped to whole frames, and only run
  while there is something to catch up on (no idle animation loop).
- The clip is downloaded fully into memory first so scrubbing is instant and doesn't rely on
  HTTP range support on your host.
- Fallbacks: low-memory devices, Save-Data / 2G, a 20 s load timeout or any video error switch to a
  lightweight cross-fade of 8 still frames. `prefers-reduced-motion` gets a static poster, no pinning.

## Video files

- `public/videos/salon-walkthrough.mp4`: desktop, 1280x720, no audio, a keyframe every 2 frames (6.2 MB)
- `public/videos/salon-walkthrough-mobile.mp4`: portrait crop, all keyframes (2.7 MB)
- `public/videos/salon-ambient.mp4`: 8-second forward-then-reverse loop used in the Experience section (0.9 MB). It loads when near the screen, plays while visible, and pauses when scrolled away. `src/components/AmbientVideo.jsx` is reusable for any other spot.

If you replace the video, re-encode it the same way so scrubbing stays smooth:

```bash
ffmpeg -i input.mp4 -an -c:v libx264 -crf 24 -g 2 -pix_fmt yuv420p -movflags +faststart public/videos/salon-walkthrough.mp4
```

If the new clip isn't 24 fps, update `FPS` at the top of `CinematicVideo.jsx`.
