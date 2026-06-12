import { useParams } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import CTASection from '@/components/shared/CTASection'
import NotFound from '@/pages/NotFound'
import { capabilities } from '@/data/nav'
import { capabilityDetails } from '@/data/capabilityDetails'
import { media } from '@/data/media'

export default function CapabilityDetail() {
  const { slug } = useParams()
  const meta = capabilities.find((c) => c.slug === slug)
  const detail = capabilityDetails[slug]
  if (!meta || !detail) return <NotFound />

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: detail.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <Seo
        title={`${meta.title} Services`}
        description={detail.overview.slice(0, 155)}
        path={`/capabilities/${slug}`}
        jsonLd={faqJsonLd}
      />
      <PageHero
        overline="Capability"
        title={meta.title}
        description={detail.overview}
        crumbs={[{ label: 'Capabilities', to: '/capabilities' }, { label: meta.title }]}
        image={media.capabilities}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <Block title="Key Features" items={detail.features} />
            <Block title="Benefits" items={detail.benefits} />
            <div>
              <h2 className="text-h3">Process</h2>
              <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
                {detail.process.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="rounded-full bg-alf-50 px-4 py-2 text-sm font-semibold text-alf">{step}</span>
                    {i < detail.process.length - 1 && <ChevronRight size={16} className="text-steel-500" />}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="space-y-6">
            <Panel title="Technologies & Equipment" items={detail.technologies} />
            <Panel title="Industries Served" items={detail.industries} />
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading overline="FAQs" title="Frequently asked questions" />
        <div className="mt-8 max-w-3xl divide-y divide-steel-200 rounded-md border border-steel-200 bg-white">
          {detail.faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                {f.q}
              </summary>
              <p className="mt-2 text-steel-500">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CTASection heading={`Planning a ${meta.title.toLowerCase()} program?`} />
    </>
  )
}

function Block({ title, items }) {
  return (
    <div>
      <h2 className="text-h3">{title}</h2>
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-steel-500">
            <Check size={18} className="mt-0.5 flex-shrink-0 text-alf" /> {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Panel({ title, items }) {
  return (
    <div className="rounded-md border border-steel-200 bg-bg-muted p-6">
      <h3 className="overline">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-steel-500">
        {items.map((i) => <li key={i}>· {i}</li>)}
      </ul>
    </div>
  )
}
