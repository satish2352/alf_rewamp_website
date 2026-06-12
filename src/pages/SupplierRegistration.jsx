import { ClipboardList, Search, Handshake, BadgeCheck } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import ContactForm from '@/components/forms/ContactForm'
import { media } from '@/data/media'

const lookFor = [
  'Steel, tubes, fasteners & raw material suppliers',
  'Tooling, dies & fixture manufacturers',
  'Machining, surface treatment & finishing partners',
  'Logistics, packaging & equipment providers',
]

const steps = [
  { icon: ClipboardList, title: 'Register', text: 'Submit your company profile and capabilities.' },
  { icon: Search, title: 'Evaluate', text: 'Our SCM team reviews fit, quality systems and capacity.' },
  { icon: Handshake, title: 'Onboard', text: 'Approved suppliers complete onboarding and agreements.' },
  { icon: BadgeCheck, title: 'Develop', text: 'Ongoing supplier development and performance reviews.' },
]

export default function SupplierRegistration() {
  return (
    <>
      <Seo
        title="Supplier Registration"
        description="Join the ALF Engineering supplier network. Register your capabilities for evaluation — materials, tooling, machining, finishing and logistics partners."
        path="/supplier-registration"
      />
      <PageHero
        overline="Suppliers"
        title="Join our supplier network"
        description="We partner with capable, quality-driven suppliers across materials, tooling, processing and logistics. Register to be considered."
        crumbs={[{ label: 'Supplier Registration' }]}
        image={media.capabilities}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[360px_1fr]">
          <aside className="space-y-6">
            <div className="rounded-md border border-steel-200 bg-bg-muted p-6">
              <h2 className="overline">What we look for</h2>
              <ul className="mt-4 space-y-2 text-sm text-steel-500">
                {lookFor.map((l) => (
                  <li key={l} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-alf" /> {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md bg-charcoal p-6 text-white">
              <h2 className="overline-invert">Onboarding process</h2>
              <ol className="mt-4 space-y-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-alf text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-semibold">{s.title}</div>
                      <div className="text-sm text-steel-200">{s.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div>
            <SectionHeading overline="Registration" title="Tell us about your company" />
            <p className="mt-2 text-steel-500">Fields marked * are required. Attach a capability profile if available.</p>
            <div className="mt-6">
              <ContactForm variant="supplier" />
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
