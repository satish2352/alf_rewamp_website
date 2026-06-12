import { ArrowRight, Award } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import HeroBanner from '@/components/home/HeroBanner'
import CapabilityShowcase from '@/components/home/CapabilityShowcase'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import ProcessTimeline from '@/components/home/ProcessTimeline'
import IndustryCard from '@/components/shared/IndustryCard'
import ProjectCard from '@/components/shared/ProjectCard'
import TestimonialCard from '@/components/shared/TestimonialCard'
import StatsCounter from '@/components/shared/StatsCounter'
import Gallery from '@/components/shared/Gallery'
import CTASection from '@/components/shared/CTASection'
import { industries } from '@/data/industries'
import { projects } from '@/data/projects'
import { testimonials } from '@/data/testimonials'
import { stats } from '@/data/stats'
import { media } from '@/data/media'

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Corporation',
  name: 'ALF Engineering Pvt. Ltd.',
  url: 'https://www.alfengineering.com',
  description:
    'Tier-1 manufacturer of automotive chassis frames and assemblies — hydroforming, robotic assembly and surface treatment.',
  address: { '@type': 'PostalAddress', addressLocality: 'Nashik', addressRegion: 'Maharashtra', addressCountry: 'IN' },
}

export default function Home() {
  return (
    <>
      <Seo
        title="Automotive Chassis & Assembly OEM"
        description="Tier-1 manufacturer of chassis frames & automotive assemblies. Hydroforming, robotic assembly & CED — 1,400+ frames/day for leading OEMs."
        path="/"
        jsonLd={orgJsonLd}
      />

      <HeroBanner />

      {/* Company overview with framed imagery */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="overline">Who We Are</span>
            <h2 className="mt-3 text-h2">
              Load-bearing structures, engineered <span className="text-alf">with</span> our customers
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel-500">
              ALF Engineering is a Tier-1 original-equipment manufacturer of chassis frames and
              automotive assemblies. From our hydroforming and design centre in Nashik and plants
              at Talegaon and Khed City, we engineer the structures that carry pickups, SUVs,
              commercial vehicles and three-wheelers.
            </p>
            <p className="mt-4 leading-relaxed text-steel-500">
              Our integrated shop floor — press, CNC bending, laser cutting, hot forming, robotic
              welding and electro-deposition coating — delivers OEM-grade strength, repeatability
              and traceability at scale.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {['Hydroforming-led forming', 'In-house design centre', 'Robotic & manual assembly', 'CED + ACC protection'].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm font-medium text-charcoal">
                  <span className="h-1.5 w-1.5 rounded-full bg-alf" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/about" variant="ghost">
                About ALF <ArrowRight size={18} />
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-steel-200 shadow-hover">
              <img src={media.factory} alt="ALF manufacturing floor" loading="lazy"
                className="aspect-[4/3] w-full object-cover duotone" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden items-center gap-3 rounded-lg bg-alf p-5 text-white shadow-hover sm:flex">
              <Award size={30} />
              <div>
                <div className="font-display text-2xl font-bold leading-none">Awarded</div>
                <div className="text-xs text-white/85">OEM Supplier Recognition</div>
              </div>
            </div>
            <div className="absolute -left-5 -top-5 -z-10 h-24 w-24 rounded-lg bg-amber-brand/20" />
          </div>
        </div>
      </Section>

      {/* Stats band */}
      <section className="relative isolate overflow-hidden bg-charcoal py-16 text-white grain">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
        <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-alf/20 blur-[120px]" />
        <div className="container grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-white">
              <StatsCounter value={s.value} suffix={s.suffix} label={s.label} />
            </div>
          ))}
        </div>
      </section>

      {/* Interactive capability showcase */}
      <CapabilityShowcase />

      {/* Industries */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading overline="Industries We Serve" title="Engineered for every vehicle segment" />
          <Button to="/industries" variant="ghost" className="mb-2">
            View industries <ArrowRight size={18} />
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {industries.map((ind) => (
            <IndustryCard key={ind.slug} name={ind.name} blurb={ind.blurb} image={ind.image} />
          ))}
        </div>
      </Section>

      <WhyChooseUs />
      <ProcessTimeline />

      {/* Featured projects */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            overline="Projects"
            title="Programs that prove the process"
            description="Illustrative case studies — real metrics confirmed with each customer."
          />
          <Button to="/projects" variant="ghost" className="mb-2">
            All projects <ArrowRight size={18} />
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      {/* Facility gallery */}
      <Section>
        <SectionHeading
          overline="Inside Our Plants"
          title="Where engineering meets scale"
          description="A look inside ALF’s forming, assembly and inspection operations."
        />
        <div className="mt-12">
          <Gallery items={media.gallery} />
        </div>
      </Section>

      {/* Testimonials */}
      <Section tone="dark" className="relative isolate grain">
        <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
        <SectionHeading overline="What Partners Say" title="Trusted across OEM programs" invert />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </Section>

      <CTASection image={media.cta} />
    </>
  )
}
