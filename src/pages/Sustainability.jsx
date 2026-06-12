import { Leaf, Recycle, Droplets, Zap, Users, ShieldCheck } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import CTASection from '@/components/shared/CTASection'
import { media } from '@/data/media'

const pillars = [
  { icon: Zap, title: 'Energy Efficiency', text: 'Optimised forming and electro-deposition processes to reduce energy intensity per part.' },
  { icon: Recycle, title: 'Material Efficiency', text: 'Hydroforming and nesting reduce scrap; steel offcuts are recycled back into the supply chain.' },
  { icon: Droplets, title: 'Responsible Chemistry', text: 'Controlled CED bath chemistry with treatment and reuse of process water where feasible.' },
  { icon: ShieldCheck, title: 'Safe Operations', text: 'ISO 45001-aligned health & safety practices across every plant.' },
  { icon: Users, title: 'People & Community', text: 'Skill development, fair labour practices and engagement with local communities.' },
  { icon: Leaf, title: 'Cleaner Mobility', text: 'EV-ready chassis platforms supporting the transition to lower-emission vehicles.' },
]

const esg = [
  { tag: 'Environmental', points: ['Energy & material efficiency', 'Process water management', 'Scrap reduction & recycling'] },
  { tag: 'Social', points: ['Workplace safety (ISO 45001)', 'Skills & training', 'Community engagement'] },
  { tag: 'Governance', points: ['Ethics & integrity', 'Quality systems (IATF 16949)', 'Responsible supply chain'] },
]

export default function Sustainability() {
  return (
    <>
      <Seo
        title="Sustainability & ESG"
        description="ALF Engineering’s approach to sustainable manufacturing — energy and material efficiency, responsible process chemistry, safety and EV-ready platforms."
        path="/sustainability"
      />
      <PageHero
        overline="Sustainability"
        title="Building responsibly, at scale"
        description="Efficient processes, safe operations and EV-ready platforms — sustainability engineered into how we manufacture."
        crumbs={[{ label: 'Sustainability' }]}
        image={media.sustainability}
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="overline">Our Commitment</span>
            <h2 className="mt-3 text-h2">Sustainable development is one of our core values</h2>
            <p className="mt-5 leading-relaxed text-steel-500">
              As a high-volume manufacturer, the most meaningful sustainability gains come from how
              we form, assemble and finish parts. Hydroforming reduces weight and material, robotic
              processes improve consistency and yield, and disciplined CED chemistry protects both
              the product and the environment.
            </p>
            <p className="mt-4 leading-relaxed text-steel-500">
              We pair this with safe, people-first operations and chassis platforms ready for the
              shift to electric mobility.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg border border-steel-200 shadow-hover">
            <img src={media.sustainability} alt="Sustainable operations" loading="lazy" className="aspect-[4/3] w-full object-cover duotone" />
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading overline="Focus Areas" title="Where we make a difference" align="center" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-md border border-steel-200 bg-white p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-alf-50 text-alf">
                <p.icon size={22} />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-500">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark" className="relative isolate grain">
        <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
        <SectionHeading overline="ESG Framework" title="Environmental · Social · Governance" invert />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {esg.map((e) => (
            <div key={e.tag} className="glass rounded-md p-7">
              <h3 className="font-display text-xl font-bold text-amber-brand">{e.tag}</h3>
              <ul className="mt-4 space-y-2 text-steel-200">
                {e.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-alf" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs italic text-steel-500">
          Framework shown for structure — confirm specific metrics and targets with ALF before publication.
        </p>
      </Section>

      <CTASection tone="red" />
    </>
  )
}
