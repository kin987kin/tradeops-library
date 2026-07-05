export function isPlaceholderResourceLink(href: string, label?: string): boolean {
  if (!href || href === '#') return true
  if (/example\.com/i.test(href)) return true
  if (label && /coming soon/i.test(label)) return true
  return false
}

export const WAITLIST_LABEL = 'Join waitlist'

export function scrollToNewsletter() {
  document.getElementById('newsletter')?.scrollIntoView({behavior: 'smooth'})
}
