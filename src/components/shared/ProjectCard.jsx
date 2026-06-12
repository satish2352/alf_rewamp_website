import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/** ProjectCard — case-study teaser with duotone imagery. */
export default function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group overflow-hidden rounded-md border border-steel-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hover"
    >
      <Link to={`/projects/${project.slug}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover duotone transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-steel-800 to-charcoal" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-charcoal backdrop-blur">
            {project.segment}
          </span>
          <span className="absolute bottom-3 left-3 inline-block rounded-full bg-alf px-3 py-1 text-xs font-bold text-white">
            {project.metric}
          </span>
        </div>
        <div className="p-5">
          <h3 className="flex items-start justify-between gap-2 text-lg font-semibold text-ink group-hover:text-alf">
            {project.title}
            <ArrowUpRight size={18} className="mt-0.5 flex-shrink-0 text-alf transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-steel-500">{project.outcome}</p>
        </div>
      </Link>
    </motion.article>
  )
}
