'use client'

import Image from 'next/image'
import Link from 'next/link'
import {motion} from 'framer-motion'
import type {Category, Resource} from '@/sanity/types'
import {urlFor} from '@/sanity/image'

type HeroProductShowcaseProps = {
  resources: Resource[]
  categories: Category[]
}

const cardTransforms = [
  {rotate: -4, x: -12, y: 8, zIndex: 1, delay: 0},
  {rotate: 0, x: 0, y: 0, zIndex: 2, delay: 0.1},
  {rotate: 3, x: 16, y: -6, zIndex: 3, delay: 0.2},
]

function pickShowcaseResources(resources: Resource[]): Resource[] {
  const withImages = resources.filter((r) => r.image)
  const featured = withImages.filter((r) => r.featured || r.cardVariant === 'featured-product')
  const pool = featured.length >= 3 ? featured : withImages.length >= 3 ? withImages : resources
  return pool.slice(0, 3)
}

function fallbackCards(categories: Category[], resources: Resource[]) {
  return categories.slice(0, 3).map((cat) => ({
    title: cat.title,
    badge: cat.sectionTitle ?? cat.title,
    description: `${resources.filter((r) => r.category?.slug === cat.slug).length} resources`,
    href: `/${cat.slug}`,
    image: undefined as Resource['image'],
  }))
}

export function HeroProductShowcase({resources, categories}: HeroProductShowcaseProps) {
  const showcase = pickShowcaseResources(resources)
  const cards =
    showcase.length >= 3
      ? showcase.map((r) => ({
          title: r.title,
          badge: r.resourceType,
          description: r.shortDescription,
          href: `/resource-library/${r.slug}`,
          image: r.image,
        }))
      : fallbackCards(categories, resources)

  return (
    <div className="relative mx-auto h-[420px] w-full max-w-md md:mx-0 md:h-[480px]">
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-50 blur-3xl"
        style={{background: 'radial-gradient(circle at 60% 40%, var(--accent-glow), transparent 65%)'}}
      />
      {cards.map((card, i) => {
        const t = cardTransforms[i] ?? cardTransforms[0]
        return (
          <motion.div
            key={card.title}
            className="absolute left-1/2 top-1/2 w-[88%] max-w-[300px] -translate-x-1/2 -translate-y-1/2"
            style={{zIndex: t.zIndex, rotate: t.rotate, x: t.x, y: t.y}}
            initial={{opacity: 0, y: t.y + 24}}
            animate={{opacity: 1, y: [t.y, t.y - 6, t.y]}}
            transition={{
              opacity: {duration: 0.5, delay: t.delay},
              y: {duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: t.delay},
            }}
            whileHover={{scale: 1.02, y: t.y - 8, zIndex: 10}}
          >
            <Link
              href={card.href}
              className="block overflow-hidden rounded-2xl border border-white/15 bg-[#0d1117]/95 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm transition hover:border-accent/40"
            >
              {card.image ? (
                <div className="relative aspect-[16/10] bg-white/5">
                  <Image
                    src={urlFor(card.image).width(600).height(375).url()}
                    alt={card.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />
                </div>
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-accent/10 to-white/5">
                  <span className="font-mono text-3xl font-semibold text-accent/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
              <div className="p-4">
                <span className="inline-flex rounded-full border border-accent/30 bg-accent/5 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-accent">
                  {card.badge}
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-semibold text-white">{card.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/45">
                  {card.description}
                </p>
              </div>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
