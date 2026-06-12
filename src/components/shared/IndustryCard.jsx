import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/** IndustryCard — segment tile with duotone imagery + hover reveal. */
export default function IndustryCard({ name, blurb, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group relative aspect-[3/4] overflow-hidden rounded-md border border-steel-200/10 bg-charcoal text-white"
    >
      {image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover duotone transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-steel-800 to-charcoal" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
          <h3 className="flex items-center gap-1 text-lg font-semibold">
            {name}
            <ArrowUpRight size={16} className="text-alf opacity-0 transition-opacity group-hover:opacity-100" />
          </h3>
          <p className="mt-1 max-h-0 overflow-hidden text-sm text-steel-200 opacity-0 transition-all duration-300 group-hover:max-h-24 group-hover:opacity-100">
            {blurb}
          </p>
        </div>
      </div>
      <span className="absolute left-0 top-0 h-1 w-0 bg-alf transition-all duration-300 group-hover:w-full" />
    </motion.div>
  )
}
