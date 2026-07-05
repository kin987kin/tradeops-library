import Link from 'next/link'
import Image from 'next/image'
import type {Category, Resource, SiteSettings} from '@/sanity/types'
import {urlFor} from '@/sanity/image'
import {DEFAULT_NEWSLETTER} from '@/lib/newsletter-shared'
import {LibraryIndexChart} from './LibraryIndexChart'
import {NewsletterSubscribe} from './NewsletterSubscribe'

type HeroProps = {
  settings: SiteSettings | null
  categories: Category[]
  resources: Resource[]
}

export function Hero({settings, categories, resources}: HeroProps) {
  const title =
    settings?.heroTitle ??
    'Free EAs and research, built and stress-tested on live accounts — documented as we go.'
  const subtitle =
    settings?.heroSubtitle ??
    'No black boxes. Every tool here comes with the backtest, the bug fixes, and the reasoning behind it.'
  const primary = settings?.heroPrimaryCta ?? {label: 'Browse library', href: '/'}
  const secondary = settings?.heroSecondaryCta ?? {label: 'View papers', href: '/research'}
  const newsletter = settings?.newsletter ?? DEFAULT_NEWSLETTER
  const showNewsletter = newsletter.showInHero !== false

  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-16 md:py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 opacity-40"
        style={{
          background: 'radial-gradient(ellipse at center, var(--accent-glow), transparent 70%)',
        }}
      />
      {settings?.heroImage && (
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <Image
            src={urlFor(settings.heroImage).width(1600).height(900).url()}
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]" />
        </div>
      )}
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent/70">
            Bots • research papers • utilities
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">{subtitle}</p>
          {showNewsletter && (
            <div
              id="newsletter"
              className="mt-10 max-w-lg rounded-2xl border border-accent/40 bg-accent/10 p-6 shadow-[0_0_40px_rgba(34,211,238,0.12)]"
            >
              <NewsletterSubscribe
                title={newsletter.title}
                description={newsletter.description}
                promise={newsletter.promise}
                consentText={newsletter.consentText}
                source="hero"
              />
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={primary.href}
              className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-white/50 transition hover:border-white/30 hover:text-white/70"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-white/50 transition hover:border-white/30 hover:text-white/70"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
        <LibraryIndexChart
          categories={categories}
          resources={resources}
          indexLabel={settings?.libraryIndexLabel}
          indexStatus={settings?.libraryIndexStatus}
        />
      </div>
    </section>
  )
}
