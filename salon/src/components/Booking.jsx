import { useEffect, useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import { BRAND, SERVICES, whatsappLink } from '../config'

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const prettyDate = (iso, language) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export default function Booking({ language }) {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '' })
  const [errors, setErrors] = useState({})
  const isKannada = language === 'kn'
  useReveal(ref)

  // A service card elsewhere on the page can pre-select its service here.
  useEffect(() => {
    const onPick = (e) => setForm((f) => ({ ...f, service: e.detail }))
    window.addEventListener('lb:service', onPick)
    return () => window.removeEventListener('lb:service', onPick)
  }, [])

  useEffect(() => setErrors({}), [language])

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const digits = form.phone.replace(/\D/g, '')
    const next = {}
    if (form.name.trim().length < 2) next.name = isKannada ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.' : 'Please enter your name.'
    if (digits.length < 7 || digits.length > 15) next.phone = isKannada ? 'ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.' : 'Please enter a valid phone number.'
    if (!form.service) next.service = isKannada ? 'ದಯವಿಟ್ಟು ಒಂದು ಸೇವೆಯನ್ನು ಆರಿಸಿ.' : 'Please choose a service.'
    if (!form.date) next.date = isKannada ? 'ದಯವಿಟ್ಟು ನಿಮಗೆ ಅನುಕೂಲವಾದ ದಿನಾಂಕವನ್ನು ಆರಿಸಿ.' : 'Please choose a preferred date.'
    setErrors(next)

    const firstBad = Object.keys(next)[0]
    if (firstBad) {
      e.target.elements[firstBad]?.focus()
      return
    }

    const selectedService = SERVICES.find((service) => service.title === form.service)
    const serviceName = isKannada ? selectedService?.knTitle : selectedService?.title
    const message = isKannada
      ? `ನಮಸ್ಕಾರ, ${BRAND.name}ನಲ್ಲಿ ಭೇಟಿಗೆ ಸಮಯ ನಿಗದಿಪಡಿಸಬೇಕು.\n` +
        `ಹೆಸರು: ${form.name.trim()}\n` +
        `ಮೊಬೈಲ್ ಸಂಖ್ಯೆ: ${form.phone.trim()}\n` +
        `ಬೇಕಾದ ಸೇವೆ: ${serviceName}\n` +
        `ಬರಲು ಅನುಕೂಲವಾದ ದಿನ: ${prettyDate(form.date, language)}`
      : `Hello ${BRAND.name}, I'd like to book an appointment.\n` +
        `Name: ${form.name.trim()}\n` +
        `Phone: ${form.phone.trim()}\n` +
        `Service: ${serviceName}\n` +
        `Preferred date: ${prettyDate(form.date, language)}`
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})
  const Err = ({ k }) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm text-[#9b2c2c]">
        {errors[k]}
      </p>
    ) : null

  return (
    <section id="contact" ref={ref} lang={language} aria-labelledby="booking-title" className="bg-beige px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal>{isKannada ? 'ಭೇಟಿ ನಿಗದಿಪಡಿಸಿ' : 'Book an appointment'}</p>
          <h2 id="booking-title" data-reveal className="mt-4 font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {isKannada ? <>ನಿಮಗಾಗಿಯೇ ಒಂದು <em className="italic text-gold-dark">ಆರಾಮದ ವಿರಾಮ.</em></> : <>Reserve <em className="italic text-gold-dark">your chair.</em></>}
          </h2>
          <p data-reveal className="mt-6 max-w-md text-lg text-brown-soft">
            {isKannada
              ? 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಇಲ್ಲಿ ನೀಡಿ. WhatsAppನಲ್ಲಿ ಸಂದೇಶ ಸಿದ್ಧವಾಗುತ್ತದೆ; ಸಮಯ ಖಚಿತಪಡಿಸಲು ನಾವು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.'
              : 'Fill in the form and send it on WhatsApp. We will reply to confirm your time.'}
          </p>
          <dl data-reveal className="mt-8 space-y-4 border-t border-brown/15 pt-6">
            <div>
              <dt className="eyebrow">{isKannada ? 'ವಿಳಾಸ' : 'Visit'}</dt>
              <dd className="mt-1">{BRAND.address}</dd>
            </div>
            <div>
              <dt className="eyebrow">{isKannada ? 'ಸಮಯ' : 'Hours'}</dt>
              <dd className="mt-1">{isKannada ? 'ಸೋಮವಾರ–ಶನಿವಾರ: ಬೆಳಿಗ್ಗೆ 10ರಿಂದ ರಾತ್ರಿ 8ರವರೆಗೆ · ಭಾನುವಾರ: ಬೆಳಿಗ್ಗೆ 11ರಿಂದ ಸಂಜೆ 6ರವರೆಗೆ' : BRAND.hours}</dd>
            </div>
            <div>
              <dt className="eyebrow">{isKannada ? 'ಇಮೇಲ್' : 'Email'}</dt>
              <dd className="mt-1">
                <a href={`mailto:${BRAND.email}`} className="underline decoration-gold underline-offset-4">{BRAND.email}</a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          data-reveal
          onSubmit={onSubmit}
          noValidate
          className="self-start rounded-[2rem] bg-ivory p-7 shadow-[0_30px_80px_-40px_rgba(58,42,32,0.5)] sm:p-10 lg:col-span-7"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">{isKannada ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Full name'}</label>
              <input id="name" name="name" type="text" autoComplete="name" placeholder={isKannada ? 'ಹೆಸರು ನಮೂದಿಸಿ' : 'Your name'} value={form.name} onChange={set('name')} className="field" {...err('name')} />
              <Err k="name" />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">{isKannada ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Phone number'}</label>
              <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+00 00000 00000" value={form.phone} onChange={set('phone')} className="field" {...err('phone')} />
              <Err k="phone" />
            </div>
            <div>
              <label htmlFor="service" className="mb-2 block text-sm font-medium">{isKannada ? 'ಯಾವ ಸೇವೆ ಬೇಕು?' : 'Service'}</label>
              <select id="service" name="service" value={form.service} onChange={set('service')} className="field" {...err('service')}>
                <option value="">{isKannada ? 'ಒಂದು ಸೇವೆಯನ್ನು ಆರಿಸಿ' : 'Choose a service'}</option>
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>{isKannada ? s.knTitle : s.title}</option>
                ))}
              </select>
              <Err k="service" />
            </div>
            <div>
              <label htmlFor="date" className="mb-2 block text-sm font-medium">{isKannada ? 'ನಿಮಗೆ ಅನುಕೂಲವಾದ ದಿನ' : 'Preferred date'}</label>
              <input id="date" name="date" type="date" lang={language} min={todayISO()} value={form.date} onChange={set('date')} className="field" {...err('date')} />
              <Err k="date" />
            </div>
          </div>

          <button type="submit" className="btn-dark mt-7 w-full sm:w-auto">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M12.04 2A9.9 9.9 0 0 0 3.6 17.1L2 22l5-1.57A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .9.9-2.9-.2-.3a8.2 8.2 0 1 1 6.7 3.6Zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.08.14-1.18-.06-.1-.23-.16-.48-.29Z" />
            </svg>
            {isKannada ? 'WhatsApp ಮೂಲಕ ಸಮಯ ಕೇಳಿ' : 'Book on WhatsApp'}
          </button>
          <p className="mt-3 text-sm text-brown-soft">
            {isKannada
              ? 'ನಿಮ್ಮ ವಿವರಗಳೊಂದಿಗೆ ಸಂದೇಶ WhatsAppನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಬಹುದು; ಈ ತಾಣದಲ್ಲಿ ಮಾಹಿತಿ ಉಳಿಯುವುದಿಲ್ಲ.'
              : 'This opens WhatsApp with your details filled in. Nothing is stored on this site.'}
          </p>
        </form>
      </div>
    </section>
  )
}
