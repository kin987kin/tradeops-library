import Image from 'next/image'
import Link from 'next/link'
import type {SiteSettings} from '@/sanity/types'
import {urlFor} from '@/sanity/image'

const PROP_FIRM_RADAR_IG = 'https://www.instagram.com/propfirmradar.ai'

const DEFAULT_TEXT_EN = `When I started trading, I didn't have anyone to learn from — just paid courses, vague signals, and tools that never showed their backtest.

I wished someone would just teach, for free, without an upsell at the end.

Now that I know how to build these things myself, this is me doing that.`

const DEFAULT_HEADLINE =
  'I wished someone would just teach, for free, without an upsell at the end.'

function splitOriginStory(text: string) {
  const paragraphs = text
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean)

  if (paragraphs.length >= 3) {
    return {headline: paragraphs[1], body: [paragraphs[0], paragraphs[2]]}
  }
  if (paragraphs.length === 2) {
    return {headline: paragraphs[0], body: [paragraphs[1]]}
  }
  return {headline: paragraphs[0] ?? DEFAULT_HEADLINE, body: [] as string[]}
}

type OriginStoryProps = {
  settings: SiteSettings | null
}

export function OriginStory({settings}: OriginStoryProps) {
  const origin = settings?.originStory
  const textEn = origin?.textEn ?? DEFAULT_TEXT_EN
  const founderName = origin?.founderName
  const instagramUrl = settings?.instagramUrl ?? PROP_FIRM_RADAR_IG
  const {headline, body} = splitOriginStory(textEn)

  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-24 md:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-25"
        style={{
          background: 'radial-gradient(ellipse at center, var(--accent-glow), transparent 70%)',
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
        {origin?.image && (
          <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.4)] md:mx-0 md:max-w-xs">
            <Image
              src={urlFor(origin.image).width(480).height(480).url()}
              alt={founderName ? `${founderName} trading setup` : 'Founder'}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className={origin?.image ? '' : 'md:col-span-2'}>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-accent/60">
            Why I built this
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
            {headline}
          </h2>
          {body.length > 0 && (
            <div className="mt-8 space-y-6">
              {body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="text-lg leading-relaxed text-white/70 md:text-xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}
          {founderName && (
            <p className="mt-10 font-mono text-base text-white/50">— {founderName}</p>
          )}
          <Link
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border border-accent/40 bg-accent/10 px-6 py-3 font-mono text-xs uppercase tracking-widest text-accent transition hover:border-accent hover:bg-accent/20"
          >
            DM me on Instagram →
          </Link>
        </div>
      </div>
    </section>
  )
}
