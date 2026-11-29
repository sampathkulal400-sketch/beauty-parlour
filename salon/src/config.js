// ─────────────────────────────────────────────────────────────
//  Single place to edit the content of the site.
// ─────────────────────────────────────────────────────────────

// WhatsApp booking number: country code + number, digits only (no "+" or spaces).
// Can also be set with VITE_WHATSAPP_NUMBER in a .env.local file.
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999'

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

// Respects Vite's `base` setting if the site is deployed in a sub-folder.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`.replace(/\/{2,}/g, '/')

export const BRAND = {
  name: 'Lumière Beauté',
  short: 'LB',
  // Placeholder contact details: replace with the real ones.
  address: '14 Rosewood Lane, Your City',
  email: 'hello@lumierebeaute.example',
  hours: 'Mon–Sat 10:00–20:00 · Sun 11:00–18:00',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const VIDEO = {
  desktop: 'videos/salon-walkthrough.mp4',
  mobile: 'videos/salon-walkthrough-mobile.mp4',
  poster: 'images/poster.webp',
  // Used when the video can't be used (low memory, data saver, load error).
  stills: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `images/frames/frame-${i}.webp`),
}

export const SERVICES = [
  { title: 'Hair Styling', knTitle: 'ಕೇಶ ವಿನ್ಯಾಸ', img: 'svc-hair-styling', text: 'Cuts, colour and finishing, shaped around your face and how you like to wear your hair.', knText: 'ನಿಮಗೆ ಇಷ್ಟವಾದ ಕೂದಲಿನ ಶೈಲಿಯನ್ನು ನಿಮ್ಮ ಮುಖಕ್ಕೆ ತಕ್ಕಂತೆ ರೂಪಿಸುತ್ತೇವೆ—ಕತ್ತರಿಸುವಿಕೆಯಿಂದ ಬಣ್ಣ ಹಚ್ಚುವವರೆಗೆ.' },
  { title: 'Hair Treatments', knTitle: 'ಕೂದಲ ಆರೈಕೆ', img: 'svc-hair-treatments', text: 'Deep conditioning and scalp care to bring back strength and shine.', knText: 'ಕೂದಲಿಗೆ ಪೋಷಣೆ ನೀಡುವ ಆರೈಕೆ ಮತ್ತು ತಲೆಚರ್ಮದ ಕಾಳಜಿ—ಒಣಗಿದ ಕೂದಲಿಗೆ ಮತ್ತೆ ಮೃದುತ್ವ, ಬಲ ಮತ್ತು ಹೊಳಪು.' },
  { title: 'Facial & Skincare', knTitle: 'ಮುಖದ ಆರೈಕೆ', img: 'svc-facial', text: 'Facials chosen for your skin type, using products we trust.', knText: 'ನಿಮ್ಮ ತ್ವಚೆಯ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕ ಮುಖದ ಆರೈಕೆ; ಬಳಸುವ ಉತ್ಪನ್ನಗಳನ್ನು ಕಾಳಜಿಯಿಂದ ಆಯ್ಕೆಮಾಡುತ್ತೇವೆ.' },
  { title: 'Bridal Makeup', knTitle: 'ವಧುವಿನ ಸಿಂಗಾರ', img: 'svc-bridal', text: 'A trial first, then your wedding-day look. Natural, long-lasting and photo-ready.', knText: 'ಮೊದಲು ನಿಮ್ಮ ಇಷ್ಟದ ಸಿಂಗಾರದ ಬಗ್ಗೆ ಮಾತಾಡಿ, ಮದುವೆಯ ದಿನಕ್ಕೆ ತಕ್ಕಂತೆ ಸಿದ್ಧರಾಗೋಣ—ನಿಮಗೆ ಒಪ್ಪುವ, ದಿನವಿಡೀ ಉಳಿಯುವ ಸಹಜ ಅಂದ.' },
  { title: 'Manicure', knTitle: 'ಕೈಗಳ ನಖ ಆರೈಕೆ', img: 'svc-manicure', text: 'Careful nail shaping, cuticle care and a clean, even finish.', knText: 'ಉಗುರುಗಳಿಗೆ ಅಚ್ಚುಕಟ್ಟಾದ ಆಕಾರ, ಸುತ್ತಲಿನ ಚರ್ಮದ ಆರೈಕೆ ಮತ್ತು ನಿಮಗೆ ಇಷ್ಟವಾದ ಬಣ್ಣ.' },
  { title: 'Pedicure', knTitle: 'ಪಾದಗಳ ಆರೈಕೆ', img: 'svc-pedicure', text: 'A relaxing soak, exfoliation and polish in a comfortable chair.', knText: 'ಪಾದಗಳಿಗೆ ಬೆಚ್ಚಗಿನ ನೀರಿನ ಹಿತವಾದ ಆರೈಕೆ, ಗಡುಸಾದ ಚರ್ಮದ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಉಗುರುಗಳಿಗೆ ನಿಮ್ಮ ಆಯ್ಕೆಯ ಬಣ್ಣ.' },
]

// Swap these for real photos any time (put files in public/images and edit the names).
export const GALLERY = [
  { img: 'gal-reception', w: 1280, h: 720, caption: 'Reception' },
  { img: 'gal-mirrors', w: 640, h: 720, caption: 'Mirror stations' },
  { img: 'gal-chandelier', w: 640, h: 560, caption: 'Entrance hall' },
  { img: 'gal-stations', w: 1280, h: 720, caption: 'Styling area' },
  { img: 'gal-shelves', w: 640, h: 720, caption: 'Skincare shelves' },
  { img: 'gal-vanity', w: 768, h: 660, caption: 'Makeup vanity' },
  { img: 'gal-chair', w: 640, h: 720, caption: 'Styling chair' },
  { img: 'gal-flowers', w: 640, h: 480, caption: 'Fresh flowers' },
]

// Placeholder reviews: replace with real ones from your clients.
export const TESTIMONIALS = [
  { name: 'Ananya R.', service: 'Bridal makeup', quote: 'I felt relaxed from the moment I walked in. My makeup lasted through every ceremony and still looked like me.' },
  { name: 'Meera S.', service: 'Hair treatment', quote: 'The consultation was thorough and nobody rushed me. My hair feels healthier than it has in years.' },
  { name: 'Priya K.', service: 'Facial & skincare', quote: 'A calm, beautiful space and a team that explains what they are doing. My skin looked great for a week.' },
  { name: 'Divya N.', service: 'Manicure & pedicure', quote: 'Clean, quiet and well run. It has become my monthly routine.' },
]
