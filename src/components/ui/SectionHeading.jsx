import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

/** Overline + title + optional description. align: left | center. invert for dark backgrounds. */
export default function SectionHeading({
  overline,
  title,
  description,
  align = 'left',
  invert = false,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}
    >
      {overline && <span className={invert ? 'overline-invert' : 'overline'}>{overline}</span>}
      <h2 className={cn('mt-3 text-h2', invert && 'text-white')}>{title}</h2>
      {description && (
        <p className={cn('mt-4 text-lg leading-relaxed', invert ? 'text-steel-200' : 'text-steel-500')}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
