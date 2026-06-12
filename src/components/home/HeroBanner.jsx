import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, Gauge, Factory, Layers } from 'lucide-react'
import Button from '@/components/ui/Button'
import Marquee from '@/components/shared/Marquee'
import { media } from '@/data/media'

const trustLogos = ['Mahindra', 'Tata Motors', 'Ashok Leyland', 'Isuzu', 'Leyland Nissan']

const floatStats = [
  { icon: Gauge, k: '1,400+', v: 'Frames / day' },
  { icon: Factory, k: '3', v: 'Plants' },
  { icon: Layers, k: '8', v: 'Capabilities' },
]

export default function HeroBanner() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Background drifts down and fades as the user scrolls past the hero
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-charcoal text-white">
      {/* Cinematic background image with brand duotone + parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-10 will-change-transform">
        <img
          src={media.heroBg}
          alt=""
          className="h-[120%] w-full object-cover duotone"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/60" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-alf/30 blur-[140px]" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container relative grid items-center gap-12 py-24 lg:grid-cols-12 lg:py-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-brand backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-brand" />
            Tier-1 OE Manufacturer · Hydroforming Specialists
          </span>

          <h1 className="mt-6 text-hero text-white">
            Engineering the Frame <br className="hidden md:block" />
            Beneath India&rsquo;s <span className="text-gradient">Vehicles.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-steel-200">
            Tier-1 chassis systems and automotive assemblies — 1,400+ frames a day, built to OEM
            precision with hydroforming, robotic assembly and CED-grade protection.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/request-quote" size="lg" className="shadow-[0_8px_30px_rgba(215,42,40,0.35)]">
              Request a Quote
            </Button>
            <Button href="#" variant="secondary" size="lg" className="border-white/30 text-white backdrop-blur hover:bg-white hover:text-charcoal">
              <Download size={18} /> Capability Deck
            </Button>
          </div>
        </motion.div>

        {/* Floating glass stat stack */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="hidden lg:col-span-5 lg:block"
        >
          <div className="relative ml-auto max-w-sm">
            <div className="overflow-hidden rounded-lg border border-white/10 shadow-2xl">
              <img src={media.showcase} alt="ALF manufacturing" className="h-72 w-full object-cover duotone" loading="eager" />
            </div>
            <div className="absolute -bottom-6 -left-6 space-y-3">
              {floatStats.map((s, i) => (
                <motion.div
                  key={s.v}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.12 }}
                  className="glass flex items-center gap-3 rounded-lg px-4 py-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-alf text-white">
                    <s.icon size={18} />
                  </span>
                  <div>
                    <div className="font-display text-lg font-bold leading-none text-white">{s.k}</div>
                    <div className="text-xs text-steel-200">{s.v}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* OEM trust marquee */}
      <div className="relative border-t border-white/10 py-6">
        <div className="container mb-3 text-center text-xs font-semibold uppercase tracking-wider text-steel-500">
          Trusted by India&rsquo;s leading OEMs
        </div>
        <Marquee items={trustLogos} />
      </div>
    </section>
  )
}
