import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/**
 * ServiceCard — capability summary tile.
 * Props: icon (lucide component), title, summary, to
 */
export default function ServiceCard({ icon: Icon, title, summary, to }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <Link
        to={to}
        className="group relative flex h-full flex-col rounded-md border border-steel-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-alf/40 hover:shadow-hover"
      >
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 rounded-t-md bg-alf transition-transform duration-200 group-hover:scale-x-100" />
        {Icon && (
          <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-alf-50 text-alf">
            <Icon size={22} />
          </span>
        )}
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-500">{summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-alf">
          Explore <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>
    </motion.div>
  )
}
