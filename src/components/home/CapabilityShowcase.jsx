import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { capabilities } from '@/data/nav'
import { capabilityDetails } from '@/data/capabilityDetails'
import { media } from '@/data/media'

/**
 * CapabilityShowcase — interactive tabbed showcase. Selecting a capability swaps the
 * large duotone image and a detail panel with a crossfade.
 */
export default function CapabilityShowcase() {
  const [active, setActive] = useState(capabilities[0].slug)
  const meta = capabilities.find((c) => c.slug === active)
  const detail = capabilityDetails[active]

  return (
    <Section tone="muted">
      <SectionHeading
        overline="Explore Capabilities"
        title="One integrated shop floor, eight disciplines"
        description="Select a capability to see how it fits into the chassis manufacturing chain."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[300px_1fr]">
        {/* Tab list */}
        <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {capabilities.map((c) => {
            const isActive = c.slug === active
            return (
              <li key={c.slug} className="flex-shrink-0">
                <button
                  onMouseEnter={() => setActive(c.slug)}
                  onFocus={() => setActive(c.slug)}
                  onClick={() => setActive(c.slug)}
                  aria-pressed={isActive}
                  className={`relative w-full whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors lg:whitespace-normal ${
                    isActive ? 'bg-charcoal text-white' : 'bg-white text-charcoal hover:bg-white/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cap-accent"
                      className="absolute inset-y-0 left-0 w-1 rounded-l-lg bg-alf"
                    />
                  )}
                  {c.title}
                </button>
              </li>
            )
          })}
        </ul>

        {/* Display panel */}
        <div className="overflow-hidden rounded-lg border border-steel-200 bg-white shadow-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid md:grid-cols-2"
            >
              <div className="relative min-h-[240px] overflow-hidden bg-charcoal duotone-overlay">
                <img
                  src={media.capShowcase[active]}
                  alt={meta.title}
                  loading="lazy"
                  className="h-full w-full object-cover duotone"
                />
                <span className="absolute bottom-4 left-4 z-10 rounded-full bg-alf px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {meta.title}
                </span>
              </div>
              <div className="p-7">
                <p className="text-steel-500">{detail.overview}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {detail.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm font-medium text-charcoal">
                      <Check size={16} className="mt-0.5 flex-shrink-0 text-alf" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to={`/capabilities/${active}`} className="link-arrow mt-6">
                  View {meta.title} <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
