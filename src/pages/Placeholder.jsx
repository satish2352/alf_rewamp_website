import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import CTASection from '@/components/shared/CTASection'

/**
 * Placeholder — scaffolds a route with on-brand structure pending final content.
 * Reuse for Sustainability, Careers, Blog, Supplier, Privacy, Terms, etc.
 */
export default function Placeholder({ overline, title, description, path, body }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <PageHero overline={overline} title={title} description={description} crumbs={[{ label: title }]} />
      <Section>
        {body || (
          <div className="mx-auto max-w-2xl rounded-md border border-dashed border-steel-200 bg-bg-muted p-8 text-center text-steel-500">
            <p className="font-semibold text-ink">Content in preparation</p>
            <p className="mt-2 text-sm">
              This section is scaffolded and ready for final, ALF-approved content. Structure,
              SEO and components are in place.
            </p>
          </div>
        )}
      </Section>
      <CTASection />
    </>
  )
}
