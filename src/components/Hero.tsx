import Link from 'next/link'
import Image from 'next/image'
import type {Category, Resource, SiteSettings} from '@/sanity/types'
import {urlFor} from '@/sanity/image'
import {HeroProductShowcase} from './HeroProductShowcase'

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
  const primary = settings?.heroPrimaryCta ?? {label: 'Browse library', href: '/bots'}
  const secondary = settings?.heroSecondaryCta ?? {label: 'View papers', href: '/research'}

  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-16 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/hero-glow.webp"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>
      {settings?.heroImage && (
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <Image
            src={urlFor(settings.heroImage).width(1600).height(900).url()}
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>
      )}
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <p className="mb-4 text-sm text-white/50">
            Bots · research papers · utilities
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl lg:mx-0">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href={primary.href}
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-black transition hover:bg-accent/90"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="rounded-full border border-white/30 px-6 py-3 text-sm text-white transition hover:border-white/50"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <HeroProductShowcase resources={resources} categories={categories} />
        </div>
      </div>
    </section>
  )
}
