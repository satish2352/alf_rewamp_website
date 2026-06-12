import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { mainNav, capabilities, products } from '@/data/nav'
import Button from '@/components/ui/Button'

const megaData = { capabilities, products }

export default function MobileDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState(null)
  const toggle = (label) => setExpanded((p) => (p === label ? null : label))

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div className="absolute inset-0 bg-charcoal/60" onClick={onClose} />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-white"
          >
            <div className="flex items-center justify-between border-b border-steel-200 p-4">
              <span className="font-display text-xl font-bold text-alf">ALF</span>
              <button onClick={onClose} aria-label="Close menu" className="p-1 text-steel-500">
                <X size={22} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-2">
              {mainNav.map((item) => {
                const sub = item.mega ? megaData[item.mega] : item.children
                const hasSub = sub && sub.length > 0
                return (
                  <div key={item.label} className="border-b border-steel-200/60">
                    {hasSub ? (
                      <>
                        <button
                          onClick={() => toggle(item.label)}
                          className="flex w-full items-center justify-between px-3 py-3 text-left font-semibold text-ink"
                          aria-expanded={expanded === item.label}
                        >
                          {item.label}
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${expanded === item.label ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <AnimatePresence>
                          {expanded === item.label && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pb-2"
                            >
                              {sub.map((c) => (
                                <li key={c.slug || c.to}>
                                  <Link
                                    to={c.to || `/${item.mega}/${c.slug}`}
                                    onClick={onClose}
                                    className="block rounded-md px-6 py-2 text-sm text-steel-500 hover:bg-bg-muted hover:text-alf"
                                  >
                                    {c.label || c.title}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className="block px-3 py-3 font-semibold text-ink hover:text-alf"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                )
              })}
            </nav>

            <div className="border-t border-steel-200 p-4">
              <Button to="/request-quote" onClick={onClose} className="w-full">
                Request a Quote
              </Button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
