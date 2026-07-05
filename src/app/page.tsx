import {SiteHeader} from '@/components/SiteHeader'
import {BrandStrip} from '@/components/BrandStrip'
import {Hero} from '@/components/Hero'
import {OriginStory} from '@/components/OriginStory'
import {CategorySection} from '@/components/CategorySection'
import {SiteFooter} from '@/components/SiteFooter'
import {
  getCategories,
  getResources,
  getSiteSettings,
} from '@/sanity/queries'

export const revalidate = 60

export default async function HomePage() {
  const [settings, categories, resources] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getResources(),
  ])

  return (
    <>
      <SiteHeader settings={settings} />
      <BrandStrip />
      <main className="flex-1">
        <Hero settings={settings} categories={categories} resources={resources} />
        <OriginStory settings={settings} />
        {categories.map((category) => (
          <CategorySection
            key={category._id}
            category={category}
            resources={resources.filter((r) => r.category?.slug === category.slug)}
            consentText={settings?.newsletter?.consentText}
          />
        ))}
      </main>
      <SiteFooter settings={settings} />
    </>
  )
}
