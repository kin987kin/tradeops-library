import type {SiteSettings} from '@/sanity/types'
import {INSTAGRAM_URL, OWNED_SENTENCE, SITE_NAME} from '@/lib/brand'
import {DEFAULT_CONSENT_TEXT} from '@/lib/newsletter-shared'

export const SCAFFOLD_PATTERNS: RegExp[] = [
  /ready to add your real files/i,
  /download placeholders/i,
  /swap the sample resources/i,
  /a trading resource library for bots/i,
  /add downloads/i,
  /curated library of trading bots/i,
  /until your real files are connected/i,
  /tradeops/i,
  /stress-tested on live accounts/i,
  /the reasoning behind it/i,
]

export const PRODUCTION_SITE_SETTINGS: Partial<SiteSettings> = {
  siteTitle: SITE_NAME,
  heroTitle:
    'Free EAs and research, documented as I go.',
  heroSubtitle:
    `${OWNED_SENTENCE} Every tool here comes with the backtest, the bug fixes, and the reasoning.`,
  heroPrimaryCta: {label: 'Browse library', href: '/bots'},
  heroSecondaryCta: {label: 'View papers', href: '/research'},
  libraryIndexLabel: 'LIBRARY INDEX',
  libraryIndexStatus: 'LIVE',
  originStory: {
    textEn: `When I started trading, I didn't have anyone to learn from — just paid courses, vague signals, and tools that never showed their backtest.

I wished someone would just teach, for free, without an upsell at the end.

Now that I know how to build these things myself, this is me doing that.`,
    founderName: '',
  },
  ctaSection: {
    title: 'Get notified when I ship something new',
    body: 'Subscribe for updates when I add new EAs, research, and utilities. No daily spam — just the library.',
    primaryLabel: 'Browse library',
    primaryHref: '/bots',
    secondaryLabel: 'View downloads',
    secondaryHref: '/downloads',
    showNewsletterForm: true,
  },
  newsletter: {
    title: 'Stay updated',
    description: 'New EAs, research, and tools — when I add them.',
    promise: 'No daily spam. Unsubscribe anytime.',
    consentText: DEFAULT_CONSENT_TEXT,
    showInHero: false,
    showInFooter: true,
  },
  footerText: `© 2026 ${SITE_NAME}`,
  footerContactLine: 'Questions or suggestions? DM me on Instagram — I reply myself.',
  instagramUrl: INSTAGRAM_URL,
  socialLinks: [{label: `Instagram — ${SITE_NAME}`, href: INSTAGRAM_URL}],
}

function isScaffoldText(value: string | undefined | null): boolean {
  if (!value?.trim()) return false
  return SCAFFOLD_PATTERNS.some((pattern) => pattern.test(value))
}

function pickString(
  cmsValue: string | undefined | null,
  defaultValue: string,
): string {
  if (!cmsValue?.trim() || isScaffoldText(cmsValue)) return defaultValue
  return cmsValue
}

function pickCtaSection(
  cms: SiteSettings['ctaSection'],
  defaults: NonNullable<SiteSettings['ctaSection']>,
): NonNullable<SiteSettings['ctaSection']> {
  if (!cms) return defaults
  return {
    title: pickString(cms.title, defaults.title),
    body: pickString(cms.body, defaults.body),
    primaryLabel: pickString(cms.primaryLabel, defaults.primaryLabel),
    primaryHref: cms.primaryHref || defaults.primaryHref,
    secondaryLabel: pickString(cms.secondaryLabel, defaults.secondaryLabel),
    secondaryHref: cms.secondaryHref || defaults.secondaryHref,
    showNewsletterForm: cms.showNewsletterForm ?? defaults.showNewsletterForm,
  }
}

function pickNewsletter(
  cms: SiteSettings['newsletter'],
  defaults: NonNullable<SiteSettings['newsletter']>,
): NonNullable<SiteSettings['newsletter']> {
  if (!cms) return defaults
  return {
    title: pickString(cms.title, defaults.title),
    description: pickString(cms.description, defaults.description),
    promise: pickString(cms.promise, defaults.promise),
    consentText: pickString(cms.consentText, defaults.consentText),
    showInHero: cms.showInHero ?? defaults.showInHero,
    showInFooter: cms.showInFooter ?? defaults.showInFooter,
  }
}

export function resolveSiteSettings(raw: SiteSettings | null): SiteSettings | null {
  if (!raw) return PRODUCTION_SITE_SETTINGS as SiteSettings

  const defaults = PRODUCTION_SITE_SETTINGS

  return {
    ...raw,
    siteTitle: pickString(raw.siteTitle, defaults.siteTitle!),
    heroTitle: pickString(raw.heroTitle, defaults.heroTitle!),
    heroSubtitle: pickString(raw.heroSubtitle, defaults.heroSubtitle!),
    heroPrimaryCta: {
      label: pickString(
        raw.heroPrimaryCta?.label,
        defaults.heroPrimaryCta!.label,
      ),
      href: raw.heroPrimaryCta?.href || defaults.heroPrimaryCta!.href,
    },
    heroSecondaryCta: {
      label: pickString(
        raw.heroSecondaryCta?.label,
        defaults.heroSecondaryCta!.label,
      ),
      href: raw.heroSecondaryCta?.href || defaults.heroSecondaryCta!.href,
    },
    libraryIndexLabel:
      raw.libraryIndexLabel || defaults.libraryIndexLabel!,
    libraryIndexStatus:
      raw.libraryIndexStatus || defaults.libraryIndexStatus!,
    originStory: raw.originStory?.textEn
      ? raw.originStory
      : defaults.originStory,
    ctaSection: pickCtaSection(
      raw.ctaSection,
      defaults.ctaSection!,
    ),
    newsletter: pickNewsletter(raw.newsletter, defaults.newsletter!),
    footerText: pickString(raw.footerText, defaults.footerText!),
    footerContactLine:
      raw.footerContactLine || defaults.footerContactLine,
    instagramUrl: pickInstagramUrl(raw.instagramUrl, defaults.instagramUrl!),
    socialLinks: pickSocialLinks(raw.socialLinks, defaults.socialLinks!),
  }
}

function isLegacyInstagram(href: string | undefined | null): boolean {
  if (!href?.trim() || href === '#') return true
  return /propfirmradar|tradeops_library/i.test(href)
}

function pickInstagramUrl(cmsValue: string | undefined, defaultValue: string): string {
  if (isLegacyInstagram(cmsValue)) return defaultValue
  return cmsValue!.trim()
}

function pickSocialLinks(
  cms: SiteSettings['socialLinks'],
  defaults: NonNullable<SiteSettings['socialLinks']>,
): NonNullable<SiteSettings['socialLinks']> {
  if (!cms?.length) return defaults
  const looksLegacy = cms.some(
    (link) =>
      /tradeops|propfirmradar/i.test(`${link.label} ${link.href}`) ||
      isLegacyInstagram(link.href),
  )
  return looksLegacy ? defaults : cms
}
