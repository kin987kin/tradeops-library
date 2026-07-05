import Image from 'next/image'
import Link from 'next/link'
import type {Resource} from '@/sanity/types'
import {urlFor} from '@/sanity/image'

type FeaturedProductCardProps = {
  resource: Resource
}

export function FeaturedProductCard({resource}: FeaturedProductCardProps) {
  // TODO: swap IP for propfirmradar.ai domain once available
  const href = resource.externalUrl ?? '#'

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 via-white/[0.03] to-white/[0.02] p-8 shadow-[0_0_40px_rgba(34,211,238,0.1)] transition hover:border-accent/50 md:p-10">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl"
        style={{background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)'}}
      />
      <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex gap-6">
          {resource.image && (
            <div className="relative hidden h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:block">
              <Image
                src={urlFor(resource.image).width(160).height(160).url()}
                alt={resource.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            <span className="mb-3 inline-flex rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
              Featured product
            </span>
            <h3 className="text-2xl font-semibold text-white md:text-3xl">{resource.title}</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60">
              {resource.shortDescription}
            </p>
            {resource.whyIBuiltThis && (
              <p className="mt-3 text-sm italic text-white/40">{resource.whyIBuiltThis}</p>
            )}
          </div>
        </div>
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-8 py-3.5 font-mono text-xs uppercase tracking-widest text-black transition hover:bg-accent/90"
        >
          Visit {resource.title} →
        </Link>
      </div>
    </article>
  )
}
