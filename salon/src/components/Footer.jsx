import { BRAND, NAV_LINKS } from '../config'

export default function Footer() {
  return (
    <footer className="bg-brown px-6 py-16 text-ivory sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-4xl uppercase tracking-[0.25em]">
            Lumière <span className="text-gold">Beauté</span>
          </p>
          <p className="mt-4 max-w-sm text-ivory/70">Beauty begins with you.</p>
          <p className="mt-6 text-sm text-ivory/60">{BRAND.address}</p>
          <p className="text-sm text-ivory/60">{BRAND.hours}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm uppercase tracking-[0.2em]">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold-light">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-14 max-w-7xl border-t border-ivory/15 pt-6 text-xs text-ivory/50">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </p>
    </footer>
  )
}
