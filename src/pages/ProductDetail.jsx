import { useParams } from 'react-router-dom'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import CTASection from '@/components/shared/CTASection'
import NotFound from '@/pages/NotFound'
import { products } from '@/data/nav'

const extra = {
  'chassis-frames': {
    highlights: ['Ladder & hydroformed frame architectures', 'Weight-optimised, crash-validated', 'For pickups, SUVs, LCV/SCV'],
    materials: ['HSS / AHSS steels', 'Hydroforming, press, CNC bend, laser'],
  },
  'suspension-assemblies': {
    highlights: ['Front & rear assemblies', 'Fully fixtured and gauged', 'Robotic & manual assembly'],
    materials: ['Formed & stamped members', 'Weld-monitored joints'],
  },
  'control-arms-links': {
    highlights: ['Formed arms & links', 'Bushing/joint integration', 'Consistent geometry'],
    materials: ['HSS members', 'CED-protected'],
  },
  cradles: {
    highlights: ['Engine & sub-frame cradles', 'Dimensional & NVH control', 'High-rigidity structures'],
    materials: ['Stamped & welded assemblies', 'CED + ACC finish'],
  },
}

export default function ProductDetail() {
  const { slug } = useParams()
  const meta = products.find((p) => p.slug === slug)
  const detail = extra[slug]
  if (!meta) return <NotFound />

  return (
    <>
      <Seo title={meta.title} description={meta.summary} path={`/products/${slug}`} />
      <PageHero
        overline="Product"
        title={meta.title}
        description={meta.summary}
        crumbs={[{ label: 'Products', to: '/products' }, { label: meta.title }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-h3">Engineering highlights</h2>
            <ul className="mt-5 space-y-3 text-steel-500">
              {detail?.highlights.map((h) => <li key={h}>· {h}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-h3">Materials & processes</h2>
            <ul className="mt-5 space-y-3 text-steel-500">
              {detail?.materials.map((m) => <li key={m}>· {m}</li>)}
            </ul>
          </div>
        </div>
      </Section>
      <CTASection />
    </>
  )
}
