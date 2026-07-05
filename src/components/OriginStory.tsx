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
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at center, var(--accent-glow), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-4xl text-center">
        {origin?.image && (
          <div className="relative mx-auto mb-10 aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.4)]">
            <Image
              src={urlFor(origin.image).width(400).height(400).url()}
              alt={founderName ? `${founderName} trading setup` : 'Founder'}
              fill
              className="object-cover"
            />
          </div>
        )}
        <p className="mb-6 text-sm text-white/50">Why I built this</p>
        <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
          {headline}
        </h2>
        {body.length > 0 && (
          <div className="mx-auto mt-10 max-w-2xl space-y-6">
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
          <p className="mt-10 text-base text-white/50">— {founderName}</p>
        )}
        <Link
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-black transition hover:bg-accent/90"
        >
          DM me on Instagram →
        </Link>
      </div>
    </section>
  )
}
