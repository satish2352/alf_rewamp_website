import { useParams } from 'react-router-dom'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import CTASection from '@/components/shared/CTASection'
import NotFound from '@/pages/NotFound'
import { projects } from '@/data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <NotFound />

  const blocks = [
    { label: 'Challenge', text: p.challenge },
    { label: 'Solution', text: p.solution },
    { label: 'Outcome', text: p.outcome },
  ]

  return (
    <>
      <Seo title={p.title} description={p.outcome} path={`/projects/${slug}`} />
      <PageHero
        overline={p.segment}
        title={p.title}
        crumbs={[{ label: 'Projects', to: '/projects' }, { label: p.title }]}
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-10">
          <div className="inline-block rounded-full bg-alf-50 px-4 py-1.5 text-sm font-semibold text-alf">
            {p.metric}
          </div>
          {blocks.map((b) => (
            <div key={b.label} className="border-l-4 border-alf pl-6">
              <h2 className="overline">{b.label}</h2>
              <p className="mt-2 text-lg leading-relaxed text-steel-500">{b.text}</p>
            </div>
          ))}
          <div>
            <h2 className="overline">Technologies</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <span key={t} className="rounded-full border border-steel-200 bg-bg-muted px-3 py-1 text-sm text-steel-500">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs italic text-steel-500">
            Metrics shown are illustrative placeholders pending customer confirmation.
          </p>
        </div>
      </Section>
      <CTASection />
    </>
  )
}
