import Link from 'next/link'
import type {NavLink, SiteSettings} from '@/sanity/types'

const PROP_FIRM_RADAR_IG = 'https://www.instagram.com/propfirmradar.ai'

const defaultNav: NavLink[] = [
  {label: 'Bots', href: '/bots'},
  {label: 'Research', href: '/research'},
  {label: 'Utilities', href: '/utilities'},
  {label: 'Downloads', href: '/downloads'},
]

type SiteHeaderProps = {
  settings: SiteSettings | null
}

export function SiteHeader({settings}: SiteHeaderProps) {
  const navLinks = settings?.navLinks?.length ? settings.navLinks : defaultNav
  const siteTitle = settings?.siteTitle ?? 'TradeOps Library'
  const instagramUrl = settings?.instagramUrl ?? PROP_FIRM_RADAR_IG

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-white transition hover:text-accent"
        >
          {siteTitle}
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/30 px-4 py-2 text-sm text-white transition hover:border-white/50"
          >
            Contact
          </a>
          <Link
            href="/"
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black transition hover:bg-accent/90"
          >
            Browse library
          </Link>
        </nav>
      </div>
    </header>
  )
}
