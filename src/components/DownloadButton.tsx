'use client'

import {useEffect, useState} from 'react'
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
  const [unlocked, setUnlocked] = useState(false)

  const downloadLabel = resource.downloadLabel ?? 'Download'
  const downloadHref = resource.downloadFile?.asset?.url ?? resource.downloadUrl ?? '#'
  const isPlaceholder = isPlaceholderResourceLink(downloadHref, downloadLabel)
  const isGated = !isPlaceholder && !unlocked
  const label = isPlaceholder ? WAITLIST_LABEL : downloadLabel
  const href = isPlaceholder ? '#newsletter' : unlocked ? downloadHref : '#'

  useEffect(() => {
    if (!isPlaceholder) {
      setUnlocked(isDownloadUnlocked(resource.slug))
    }
  }, [isPlaceholder, resource.slug])

  function openDownload() {
    window.open(downloadHref, '_blank', 'noopener,noreferrer')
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
    setShowGate(true)
  }

  function handleUnlock() {
    unlockDownload(resource.slug)
    setUnlocked(true)
    setShowGate(false)
    openDownload()
  }

  return (
    <>
      <a
        href={href}
        target={unlocked ? '_blank' : undefined}
        rel={unlocked ? 'noopener noreferrer' : undefined}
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
