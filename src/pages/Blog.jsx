import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowUpRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import CTASection from '@/components/shared/CTASection'
import { posts } from '@/data/blog'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function Blog() {
  const [featured, ...rest] = posts
  return (
    <>
      <Seo
        title="Insights & Blog"
        description="Engineering perspectives on chassis manufacturing, hydroforming, CED coating, robotic assembly and automotive quality from ALF Engineering."
        path="/blog"
      />
      <PageHero
        overline="Insights"
        title="Engineering insights from the shop floor"
        description="Perspectives on hydroforming, surface treatment, assembly and quality — from the team building India’s chassis."
        crumbs={[{ label: 'Insights' }]}
        image={featured.image}
      />

      {/* Featured post */}
      <Section>
        <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-lg border border-steel-200 shadow-card transition-shadow hover:shadow-hover lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden bg-charcoal lg:aspect-auto">
            <img src={featured.image} alt={featured.title} className="h-full w-full object-cover duotone transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute left-4 top-4 rounded-full bg-alf px-3 py-1 text-xs font-bold text-white">Featured · {featured.category}</span>
          </div>
          <div className="flex flex-col justify-center p-8">
            <div className="flex items-center gap-4 text-xs text-steel-500">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {fmt(featured.date)}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {featured.readTime}</span>
            </div>
            <h2 className="mt-3 text-h3 group-hover:text-alf">{featured.title}</h2>
            <p className="mt-3 text-steel-500">{featured.excerpt}</p>
            <span className="link-arrow mt-5">Read article <ArrowUpRight size={16} /></span>
          </div>
        </Link>
      </Section>

      {/* Grid */}
      <Section tone="muted" className="pt-0">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group overflow-hidden rounded-md border border-steel-200 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-hover"
            >
              <Link to={`/blog/${p.slug}`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover duotone transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-charcoal">{p.category}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-steel-500">
                    <span className="flex items-center gap-1"><Calendar size={13} /> {fmt(p.date)}</span>
                    <span className="flex items-center gap-1"><Clock size={13} /> {p.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-ink group-hover:text-alf">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-500">{p.excerpt}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  )
}
