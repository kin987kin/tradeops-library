'use client'

import {useState} from 'react'
import type {Resource} from '@/sanity/types'
import {DownloadGateModal} from './DownloadGateModal'
import {DEFAULT_CONSENT_TEXT, isDownloadUnlocked, unlockDownload} from '@/lib/newsletter-shared'
import {
  isPlaceholderResourceLink,
  scrollToNewsletter,
  WAITLIST_LABEL,
} from '@/lib/resource-links'

type DownloadButtonProps = {
  resource: Resource
  consentText?: string
  className?: string
}

export function DownloadButton({
  resource,
  consentText = DEFAULT_CONSENT_TEXT,
  className = '',
}: DownloadButtonProps) {
  const [showGate, setShowGate] = useState(false)

  const downloadLabel = resource.downloadLabel ?? 'Download'
  const href = resource.downloadFile?.asset?.url ?? resource.downloadUrl ?? '#'
  const isPlaceholder = isPlaceholderResourceLink(href, downloadLabel)
  const isGated = resource.downloadGate === 'email' && !isPlaceholder
  const label = isPlaceholder ? WAITLIST_LABEL : downloadLabel

  function openDownload() {
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  function handleClick(e: React.MouseEvent) {
    if (isPlaceholder) {
      e.preventDefault()
      scrollToNewsletter()
      return
    }

    if (!isGated) {
      return
    }

    e.preventDefault()

    if (isDownloadUnlocked(resource.slug)) {
      openDownload()
      return
    }

    setShowGate(true)
  }

  function handleUnlock() {
    unlockDownload(resource.slug)
    setShowGate(false)
    openDownload()
  }

  return (
    <>
      <a
        href={isPlaceholder ? '#newsletter' : href}
        target={isPlaceholder || isGated ? undefined : '_blank'}
        rel={isPlaceholder || isGated ? undefined : 'noopener noreferrer'}
        className={`inline-flex items-center font-mono text-xs uppercase tracking-widest text-accent transition hover:text-accent/80 ${className}`}
        onClick={handleClick}
      >
        {label} →
      </a>

      {showGate && (
        <DownloadGateModal
          resourceTitle={resource.title}
          resourceSlug={resource.slug}
          consentText={consentText}
          onClose={() => setShowGate(false)}
          onUnlock={handleUnlock}
        />
      )}
    </>
  )
}
