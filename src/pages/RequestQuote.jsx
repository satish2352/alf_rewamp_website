import { Check } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import ContactForm from '@/components/forms/ContactForm'

const assurances = [
  'Response within one business day',
  'No obligation',
  'Drawings kept confidential (NDA on request)',
  'Routed directly to engineering & procurement',
]

export default function RequestQuote() {
  return (
    <>
      <Seo
        title="Request a Quote"
        description="Start a chassis or assembly program with ALF Engineering. Share your requirements and our team responds within one business day."
        path="/request-quote"
      />
      <PageHero
        overline="Get a Quote"
        title="Request a quote"
        description="Tell us about your chassis or assembly program. The more detail you share, the faster we can respond."
        crumbs={[{ label: 'Request a Quote' }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[360px_1fr]">
          <aside>
            <div className="rounded-md bg-charcoal p-7 text-white">
              <h2 className="text-h3 text-white">Why request through ALF</h2>
              <ul className="mt-5 space-y-3">
                {assurances.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-steel-200">
                    <Check size={18} className="mt-0.5 flex-shrink-0 text-amber-brand" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div>
            <ContactForm variant="quote" />
          </div>
        </div>
      </Section>
    </>
  )
}
