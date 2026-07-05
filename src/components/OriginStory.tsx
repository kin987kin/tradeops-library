import Image from 'next/image'
import type {SiteSettings} from '@/sanity/types'
import {urlFor} from '@/sanity/image'
import {NewsletterSubscribe} from './NewsletterSubscribe'

const TRADEOPS_LIBRARY_IG = 'https://www.instagram.com/tradeops_library'

const HEADLINE =
  'I wished someone would just teach, for free, without an upsell at the end.'

const BODY_PARAGRAPHS = [
  "When I started trading, I didn't have anyone to learn from — just paid courses, vague signals, and tools that never showed their backtest.",
  'Now that I know how to build these things myself, this is me doing that.',
] as const

const SUBSCRIBE_LABEL =
  "I'll email you when something new is ready — no upsell, same as everything else here."

const bodyTextClass = 'text-lg leading-relaxed text-white/70 md:text-xl'

type OriginStoryProps = {
  settings: SiteSettings | null
}

export function OriginStory({settings}: OriginStoryProps) {
  const origin = settings?.originStory
  const founderName = origin?.founderName

  return (
    <section
      id="newsletter"
      className="relative scroll-mt-24 overflow-hidden border-b border-white/10 px-6 py-20 md:py-24"
    >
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
          {HEADLINE}
        </h2>
        <div className="mx-auto mt-10 max-w-2xl space-y-6 text-left">
          {BODY_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className={bodyTextClass}>
              {paragraph}
            </p>
          ))}
          <p className={bodyTextClass}>{SUBSCRIBE_LABEL}</p>
          <NewsletterSubscribe
            source="origin-story"
            variant="inline"
            submitLabel="Notify me"
            successMessage="You're in. I'll email you when something new is ready."
            implicitConsent
            className="mt-8"
          />
          <p className="text-sm text-white/40">
            Or DM me on Instagram if you want to talk →{' '}
            <a
              href={TRADEOPS_LIBRARY_IG}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition hover:text-white/70"
            >
              @tradeops_library
            </a>
          </p>
        </div>
        {founderName && (
          <p className="mt-10 text-base text-white/50">— {founderName}</p>
        )}
      </div>
    </section>
  )
}
