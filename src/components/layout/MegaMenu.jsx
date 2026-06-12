import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { capabilities, products } from '@/data/nav'

const datasets = { capabilities, products }
const headings = {
  capabilities: { title: 'Manufacturing Capabilities', href: '/capabilities', cta: 'All capabilities' },
  products: { title: 'Our Products', href: '/products', cta: 'All products' },
}

/** MegaMenu — two-column link grid + featured promo tile. */
export default function MegaMenu({ type, onNavigate }) {
  const items = datasets[type] || []
  const head = headings[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="absolute left-0 right-0 top-full z-40 border-t border-steel-200 bg-white shadow-hover"
    >
      <div className="container grid grid-cols-1 gap-8 py-8 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="overline mb-4">{head.title}</div>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/${type}/${item.slug}`}
                  onClick={onNavigate}
                  className="group flex flex-col rounded-lg p-3 transition-colors hover:bg-bg-muted"
                >
                  <span className="flex items-center gap-1 font-semibold text-ink group-hover:text-alf">
                    {item.title}
                    {item.featured && (
                      <span className="rounded-full bg-alf-50 px-2 py-0.5 text-[10px] font-bold uppercase text-alf">
                        Flagship
                      </span>
                    )}
                  </span>
                  <span className="text-sm text-steel-500">{item.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link
          to={head.href}
          onClick={onNavigate}
          className="group relative flex flex-col justify-end overflow-hidden rounded-md bg-gradient-to-br from-steel-800 to-charcoal p-6 text-white"
        >
          <div className="overline-invert">Featured</div>
          <div className="mt-2 text-xl font-semibold">{head.cta}</div>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">
            Explore <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </motion.div>
  )
}
