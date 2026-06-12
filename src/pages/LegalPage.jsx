import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'

/**
 * LegalPage — shared layout for Privacy / Terms.
 * Props: overline, title, path, updated, sections [{ heading, body: string[] }]
 */
export default function LegalPage({ overline = 'Legal', title, path, updated, sections }) {
  return (
    <>
      <Seo title={title} description={`${title} for ALF Engineering Pvt. Ltd.`} path={path} />
      <PageHero overline={overline} title={title} crumbs={[{ label: title }]} />
      <Section>
        <div className="mx-auto max-w-3xl">
          {updated && <p className="text-sm text-steel-500">Last updated: {updated}</p>}
          <p className="mt-4 rounded-md border border-dashed border-steel-200 bg-bg-muted p-4 text-sm text-steel-500">
            Template wording for development. Replace with ALF’s legally reviewed policy before launch.
          </p>
          <div className="mt-8 space-y-8">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-h3">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-steel-500">{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
