import { Link, useParams } from 'react-router-dom'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import CTASection from '@/components/shared/CTASection'
import NotFound from '@/pages/NotFound'
import { posts } from '@/data/blog'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />

  const related = posts.filter((p) => p.slug !== slug).slice(0, 2)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    datePublished: post.date,
    articleSection: post.category,
    publisher: { '@type': 'Organization', name: 'ALF Engineering Pvt. Ltd.' },
  }

  return (
    <>
      <Seo title={post.title} description={post.excerpt} path={`/blog/${slug}`} jsonLd={jsonLd} />
      <PageHero
        overline={post.category}
        title={post.title}
        crumbs={[{ label: 'Insights', to: '/blog' }, { label: post.category }]}
        image={post.image}
      />

      <Section>
        <article className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 text-sm text-steel-500">
            <span className="flex items-center gap-1.5"><Calendar size={15} /> {fmt(post.date)}</span>
            <span className="flex items-center gap-1.5"><Clock size={15} /> {post.readTime}</span>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border border-steel-200">
            <img src={post.image} alt={post.title} className="aspect-[16/9] w-full object-cover duotone" />
          </div>
          <div className="prose mt-8 space-y-5 text-lg leading-relaxed text-steel-500">
            {post.body.map((para, i) => (
              <p key={i} className={i === 0 ? 'text-xl font-medium text-ink' : undefined}>{para}</p>
            ))}
          </div>
          <p className="mt-8 text-xs italic text-steel-500">
            Sample article for demonstration. Replace with ALF-approved content before launch.
          </p>
          <Link to="/blog" className="link-arrow mt-8"><ArrowLeft size={16} /> Back to Insights</Link>
        </article>
      </Section>

      {/* Related */}
      <Section tone="muted">
        <h2 className="text-h3">Related insights</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {related.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group flex gap-4 rounded-md border border-steel-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-hover">
              <img src={p.image} alt="" loading="lazy" className="h-24 w-32 flex-shrink-0 rounded object-cover duotone" />
              <div>
                <span className="text-xs font-semibold text-alf">{p.category}</span>
                <h3 className="mt-1 font-semibold text-ink group-hover:text-alf">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  )
}
