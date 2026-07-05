import Link from 'next/link'
import Image from 'next/image'
import type {Category, Resource, SiteSettings} from '@/sanity/types'
import {urlFor} from '@/sanity/image'
import {DEFAULT_NEWSLETTER} from '@/lib/newsletter-shared'
import {HeroProductShowcase} from './HeroProductShowcase'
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
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 opacity-30"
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
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        </div>
      )}
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm text-white/50">
            Bots · research papers · utilities
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl">
            {subtitle}
          </p>
          {showNewsletter && (
            <div
              id="newsletter"
              className="mx-auto mt-10 max-w-lg rounded-2xl border border-white/15 bg-white/[0.03] p-6 text-left"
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
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primary.href}
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm text-white transition hover:border-white/50"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm text-white transition hover:border-white/50"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
        <div className="mt-16 flex justify-center md:mt-20">
          <HeroProductShowcase resources={resources} categories={categories} />
        </div>
      </div>
    </section>
  )
}
