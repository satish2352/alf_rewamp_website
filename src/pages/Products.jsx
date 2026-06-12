import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import CTASection from '@/components/shared/CTASection'
import { products } from '@/data/nav'

export default function Products() {
  return (
    <>
      <Seo
        title="Products — Chassis Frames & Suspension Assemblies"
        description="Engineered ladder & hydroformed frames, suspension assemblies, control arms & cradles for pickups, SUVs and commercial vehicles."
        path="/products"
      />
      <PageHero
        overline="Products"
        title="Structural components, OEM-grade"
        description="Chassis frames, suspension assemblies, control arms & links, and cradles — engineered, formed, assembled and protected in-house."
        crumbs={[{ label: 'Products' }]}
      />
      <Section tone="muted">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {products.map((p) => (
            <Link
              key={p.slug}
              to={`/products/${p.slug}`}
              className="group flex items-center justify-between gap-6 rounded-md border border-steel-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-hover"
            >
              <div>
                <h2 className="text-xl font-semibold text-ink group-hover:text-alf">{p.title}</h2>
                <p className="mt-2 text-steel-500">{p.summary}</p>
              </div>
              <ArrowUpRight className="flex-shrink-0 text-alf transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  )
}
