import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

/**
 * PageHero — inner-page header with breadcrumb.
 * Props: overline, title, description, crumbs [{label, to}]
 */
export default function PageHero({ overline, title, description, crumbs = [], image }) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      {image && (
        <div className="absolute inset-0 -z-10">
          <img src={image} alt="" className="h-full w-full object-cover duotone" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/60" />
        </div>
      )}
      <div className="absolute inset-0 bg-grid opacity-[0.5]" />
      <div className="absolute -right-32 -top-20 h-72 w-72 rounded-full bg-alf/20 blur-[120px]" />
      <div className="container relative py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-steel-200">
          <Link to="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight size={14} className="text-steel-500" />
              {c.to ? (
                <Link to={c.to} className="hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-5 max-w-3xl"
        >
          {overline && <span className="overline-invert">{overline}</span>}
          <h1 className="mt-3 text-hero text-white">{title}</h1>
          {description && <p className="mt-5 text-lg text-steel-200">{description}</p>}
        </motion.div>
      </div>
    </section>
  )
}
