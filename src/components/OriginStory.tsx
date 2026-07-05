'use client'

import {useState} from 'react'
import Image from 'next/image'
import type {SiteSettings} from '@/sanity/types'
import {urlFor} from '@/sanity/image'

const DEFAULT_TEXT_EN = `When I started trading, I didn't have anyone to learn from — just paid courses, vague signals, and tools that never showed their backtest.

I wished someone would just teach, for free, without an upsell at the end.

Now that I know how to build these things myself, this is me doing that.`

const DEFAULT_TEXT_ZH = `啱啱開始trade嗰陣,冇人教,想搵免費、信得過嘅resource都難搵——得返啲paid course同唔清唔楚嘅signal。

嗰陣好想有人肯免費教,唔使最後仲要upsell你。

而家識整返呢啲嘢,就係想做返呢件事,俾緊喺起步嗰個人。`

type OriginStoryProps = {
  settings: SiteSettings | null
}

export function OriginStory({settings}: OriginStoryProps) {
  const [lang, setLang] = useState<'en' | 'zh'>('en')

  const origin = settings?.originStory
  const textEn = origin?.textEn ?? DEFAULT_TEXT_EN
  const textZh = origin?.textZh ?? DEFAULT_TEXT_ZH
  const founderName = origin?.founderName
  const text = lang === 'en' ? textEn : textZh

  return (
    <section className="border-b border-white/10 px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent/60">
              Origin story
            </p>
            <div className="flex rounded-full border border-white/10 p-0.5">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition ${
                  lang === 'en'
                    ? 'bg-accent/20 text-accent'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('zh')}
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition ${
                  lang === 'zh'
                    ? 'bg-accent/20 text-accent'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                中
              </button>
            </div>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-white/60">
            {text.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          {founderName && (
            <p className="mt-8 font-mono text-sm text-white/40">— {founderName}</p>
          )}
        </div>
        {origin?.image && (
          <div className="relative aspect-square w-full max-w-xs overflow-hidden rounded-2xl border border-white/10 md:max-w-sm">
            <Image
              src={urlFor(origin.image).width(480).height(480).url()}
              alt={founderName ? `${founderName} trading setup` : 'Founder'}
              fill
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
