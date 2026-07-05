'use client'

import Link from 'next/link'
import {motion} from 'framer-motion'
import type {Resource} from '@/sanity/types'

type ProductShowcaseSectionProps = {
  resources: Resource[]
}

const codeLines = [
  {text: '// XAUUSD HighRR — live MT5', color: 'text-white/30'},
  {text: 'void OnTick() {', color: 'text-accent/80'},
  {text: '  if (!PassVolatilityFilter()) return;', color: 'text-white/70'},
  {text: '  double sl = CenterLineSL();', color: 'text-amber-300/80'},
  {text: '  ManageRecoveryLadder(sl);', color: 'text-white/70'},
  {text: '  // backtest: 3yr XAUUSD, realistic slip', color: 'text-white/30'},
  {text: '}', color: 'text-accent/80'},
]

export function ProductShowcaseSection({resources}: ProductShowcaseSectionProps) {
  const highlight =
    resources.find((r) => r.featured) ?? resources.find((r) => r.image) ?? resources[0]

  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[900px] -translate-x-1/2 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, var(--accent-glow), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">
          Every tool ships with the backtest and the reasoning
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg">
          I document what I build on live accounts — no black boxes, no upsell.
        </p>

        <div className="relative mx-auto mt-16 max-w-4xl md:mt-20">
          <motion.div
            className="relative z-10 mx-auto w-full max-w-lg md:absolute md:left-0 md:top-8 md:mx-0 md:max-w-md"
            initial={{opacity: 0, x: -24}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.5}}
            whileHover={{y: -4}}
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 font-mono text-[10px] text-white/30">ExpertAdvisor.mq5</span>
              </div>
              <pre className="overflow-x-auto p-5 text-left font-mono text-xs leading-relaxed">
                {codeLines.map((line) => (
                  <div key={line.text} className={line.color}>
                    {line.text}
                  </div>
                ))}
              </pre>
            </div>
          </motion.div>

          <motion.div
            className="relative z-20 mx-auto mt-8 w-full max-w-sm md:absolute md:right-0 md:top-0 md:mt-0"
            initial={{opacity: 0, x: 24}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.5, delay: 0.15}}
            whileHover={{y: -6, scale: 1.01}}
          >
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] shadow-[0_24px_80px_rgba(34,211,238,0.08)] backdrop-blur-md">
              <div className="border-b border-white/10 px-5 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Resource library
                </p>
              </div>
              <div className="p-5 text-left">
                {highlight ? (
                  <>
                    <span className="inline-flex rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                      {highlight.resourceType}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-white">{highlight.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/50">
                      {highlight.shortDescription}
                    </p>
                    {highlight.whyIBuiltThis && (
                      <p className="mt-3 text-sm italic text-white/35">{highlight.whyIBuiltThis}</p>
                    )}
                    <Link
                      href={`/resource-library/${highlight.slug}`}
                      className="mt-5 inline-flex font-mono text-xs uppercase tracking-widest text-accent transition hover:text-accent/80"
                    >
                      View in library →
                    </Link>
                  </>
                ) : (
                  <p className="text-sm text-white/50">Browse bots, research, and utilities.</p>
                )}
              </div>
            </div>
          </motion.div>

          <div className="hidden h-[340px] md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
