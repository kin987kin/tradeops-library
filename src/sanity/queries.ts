import {resolveSiteSettings} from '@/lib/site-settings-defaults'
import {client} from './client'
import type {Category, Resource, ResourceWithNeighbors, SiteSettings} from './types'

const resourceFields = `
  _id,
  title,
  "slug": slug.current,
  resourceType,
  shortDescription,
  whyIBuiltThis,
  image,
  downloadLabel,
  downloadGate,
  downloadFile{asset->{url}},
  downloadUrl,
  externalUrl,
  cardVariant,
  featured,
  sortOrder,
  publishedAt,
  category->{_id, title, "slug": slug.current}
`

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const raw = await client.fetch<SiteSettings | null>(`*[_type == "siteSettings"][0]{
    siteTitle,
    heroTitle,
    heroSubtitle,
    heroImage,
    heroPrimaryCta,
    heroSecondaryCta,
    libraryIndexLabel,
    libraryIndexStatus,
    originStory{
      textEn,
      textZh,
      founderName,
      image
    },
    ctaSection,
    newsletter,
    defaultDownloadGate,
    footerText,
    footerContactLine,
    instagramUrl,
    socialLinks,
    disclaimerText,
    navLinks
  }`)
  return resolveSiteSettings(raw)
}

export async function getCategories(): Promise<Category[]> {
  return client.fetch(`*[_type == "category"] | order(sortOrder asc) {
    _id,
    title,
    "slug": slug.current,
    sectionTitle,
    sectionDescription,
    sectionImage,
    pageIntro,
    sortOrder
  }`)
}

export async function getResources(): Promise<Resource[]> {
  return client.fetch(`*[_type == "resource"] | order(sortOrder asc) {${resourceFields}}`)
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return client.fetch(
    `*[_type == "category" && slug.current == $slug][0]{
      _id,
      title,
      "slug": slug.current,
      sectionTitle,
      sectionDescription,
      sectionImage,
      pageIntro,
      sortOrder
    }`,
    {slug},
  )
}

export async function getResourcesByCategory(slug: string): Promise<Resource[]> {
  return client.fetch(
    `*[_type == "resource" && category->slug.current == $slug] | order(sortOrder asc) {${resourceFields}}`,
    {slug},
  )
}

export async function getDownloadableResources(): Promise<Resource[]> {
  return client.fetch(
    `*[_type == "resource" && (defined(downloadUrl) || defined(downloadFile))] | order(sortOrder asc) {
      _id,
      title,
      "slug": slug.current,
      resourceType,
      shortDescription,
      whyIBuiltThis,
      image,
      downloadLabel,
      downloadGate,
      downloadFile{asset->{url}},
      downloadUrl,
      externalUrl,
      cardVariant,
      category->{_id, title, "slug": slug.current}
    }`,
  )
}

export async function getResourceBySlug(slug: string): Promise<ResourceWithNeighbors | null> {
  return client.fetch(
    `*[_type == "resource" && slug.current == $slug][0]{
      ${resourceFields},
      body,
      "prev": *[_type == "resource" && category._ref == ^.category._ref && sortOrder < ^.sortOrder] | order(sortOrder desc)[0]{title, "slug": slug.current},
      "next": *[_type == "resource" && category._ref == ^.category._ref && sortOrder > ^.sortOrder] | order(sortOrder asc)[0]{title, "slug": slug.current}
    }`,
    {slug},
  )
}

export const CATEGORY_SLUGS = ['bots', 'research', 'utilities'] as const

export function isCategorySlug(slug: string): slug is (typeof CATEGORY_SLUGS)[number] {
  return (CATEGORY_SLUGS as readonly string[]).includes(slug)
}
