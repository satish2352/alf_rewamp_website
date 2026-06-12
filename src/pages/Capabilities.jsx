import {
  Waves, Hammer, Spline, Scissors, Flame, Bot, Wrench, SprayCan,
} from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import ServiceCard from '@/components/shared/ServiceCard'
import CTASection from '@/components/shared/CTASection'
import { capabilities } from '@/data/nav'
import { media } from '@/data/media'

const icons = {
  hydroforming: Waves, 'press-shop': Hammer, 'cnc-bending': Spline, 'laser-cutting': Scissors,
  'hot-stamping': Flame, 'robotic-assembly': Bot, 'manual-assembly': Wrench, 'surface-treatment': SprayCan,
}

export default function Capabilities() {
  return (
    <>
      <Seo
        title="Manufacturing Capabilities"
        description="Hydroforming, press shop, CNC bending, laser cutting, hot stamping, robotic & manual assembly and CED/ACC surface treatment — an integrated chain under one roof."
        path="/capabilities"
      />
      <PageHero
        overline="Capabilities"
        title="Integrated manufacturing, end to end"
        description="From forming and assembly to surface treatment, ALF delivers OEM-grade chassis and assemblies through eight tightly integrated capabilities."
        crumbs={[{ label: 'Capabilities' }]}
        image={media.capabilities}
      />
      <Section tone="muted">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <ServiceCard key={c.slug} icon={icons[c.slug]} title={c.title} summary={c.summary} to={`/capabilities/${c.slug}`} />
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  )
}
