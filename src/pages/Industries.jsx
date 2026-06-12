import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import IndustryCard from '@/components/shared/IndustryCard'
import CTASection from '@/components/shared/CTASection'
import { industries } from '@/data/industries'
import { media } from '@/data/media'

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries We Serve"
        description="Chassis frames and assemblies engineered for SUVs, MPVs, pickups, light & small commercial vehicles, three-wheelers and EV platforms."
        path="/industries"
      />
      <PageHero
        overline="Industries"
        title="Engineered for every vehicle segment"
        description="From passenger SUVs to last-mile commercial vehicles and EV-ready platforms, ALF builds the structures that carry them."
        crumbs={[{ label: 'Industries' }]}
        image={media.industries['suv-mpv']}
      />
      <Section tone="muted">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <IndustryCard key={ind.slug} name={ind.name} blurb={ind.blurb} image={ind.image} />
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  )
}
