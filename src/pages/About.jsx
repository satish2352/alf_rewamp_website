import { Handshake, Leaf, Scale, Users, ShieldCheck, Award, ArrowRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import CTASection from '@/components/shared/CTASection'
import { media } from '@/data/media'

const values = [
  { icon: Handshake, title: 'Respect', text: 'For people, partners and processes.' },
  { icon: Leaf, title: 'Sustainable Development', text: 'Responsible, efficient operations.' },
  { icon: Scale, title: 'Ethics', text: 'Integrity in every decision.' },
  { icon: Users, title: 'Teamwork', text: 'Engineered together, not in isolation.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Doing what we say, consistently.' },
]

const strengths = [
  'Hydroforming expertise', 'Integrated value chain', 'In-house design centre',
  'Multi-plant capacity', 'OEM-validated quality', 'Award-winning supply performance',
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="ALF Engineering is a Tier-1 chassis and assembly partner trusted by India’s largest OEMs — producing 1,400+ frames a day across three plants."
        path="/about"
      />
      <PageHero
        overline="About ALF"
        title="The structural backbone of India’s vehicles"
        description="A Tier-1 chassis and assembly partner trusted by the country’s largest OEMs."
        crumbs={[{ label: 'About' }]}
        image={media.showcase}
      />

      {/* Our Story — text balanced with imagery */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="overline">Our Story</span>
            <h2 className="mt-4 text-h2">From frame fabrication to an integrated ecosystem</h2>
            <p className="mt-5 leading-relaxed text-steel-500">
              Founded to build the structural backbone of India’s vehicles, ALF Engineering has
              grown into a Tier-1 chassis and assembly partner. What began with frame fabrication is
              today an integrated manufacturing ecosystem spanning hydroforming, precision child-part
              preparation, robotic assembly and surface treatment — producing over 1,400 frames every
              day.
            </p>
            <p className="mt-4 leading-relaxed text-steel-500">
              From our hydroforming and design centre in Nashik and plants at Talegaon and Khed City,
              we engineer load-bearing structures for India’s leading OEMs — and hold them to
              OEM-grade quality, repeatability and traceability at every step.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-steel-200 pt-6">
              {[
                { k: '1,400+', v: 'Frames / day' },
                { k: '3', v: 'Plants' },
                { k: '20+', v: 'Years of OE*' },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-3xl font-bold text-alf">{s.k}</dt>
                  <dd className="mt-1 text-sm text-steel-500">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-steel-200 shadow-hover">
              <img src={media.factory} alt="ALF manufacturing operations" loading="lazy"
                className="aspect-[4/3] w-full object-cover duotone" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden items-center gap-3 rounded-lg bg-alf p-5 text-white shadow-hover sm:flex">
              <Award size={30} />
              <div>
                <div className="font-display text-2xl font-bold leading-none">Awarded</div>
                <div className="text-xs text-white/85">OEM Supplier Recognition</div>
              </div>
            </div>
            <div className="absolute -left-5 -top-5 -z-10 h-24 w-24 rounded-lg bg-alf/10" />
          </div>
        </div>
      </Section>

      {/* Vision & Mission band */}
      <Section tone="muted">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border-l-4 border-alf bg-white p-8 shadow-card">
            <span className="overline">Vision</span>
            <p className="mt-4 text-xl font-medium leading-snug text-ink">
              To be the preferred supplier and solution provider of chassis systems and automotive
              assemblies, with the largest market share in India.
            </p>
          </div>
          <div className="rounded-lg border-l-4 border-charcoal bg-white p-8 shadow-card">
            <span className="overline">Mission</span>
            <p className="mt-4 leading-relaxed text-steel-500">
              Deliver OEM-grade structural components through advanced forming technology,
              disciplined quality systems and sustainable operations — engineered with our
              customers, not just for them.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading overline="Core Values" title="What we stand for" align="center" />
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-5">
          {values.map((v) => (
            <div key={v.title} className="rounded-md border border-steel-200 bg-bg-muted p-5 text-center transition-all hover:-translate-y-1 hover:border-alf/40 hover:shadow-hover">
              <v.icon className="mx-auto text-alf" size={26} />
              <h3 className="mt-3 font-semibold">{v.title}</h3>
              <p className="mt-1 text-xs text-steel-500">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading overline="Company Strengths" title="Why OEMs partner with ALF" />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s) => (
            <div key={s} className="flex items-center gap-3 rounded-md border border-steel-200 bg-white p-5 font-semibold text-ink">
              <ArrowRight size={18} className="flex-shrink-0 text-alf" /> {s}
            </div>
          ))}
        </div>
      </Section>

      <CTASection tone="dark" />
    </>
  )
}
