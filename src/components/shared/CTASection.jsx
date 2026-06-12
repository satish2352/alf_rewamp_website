import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

/**
 * CTASection — full-width conversion band. Place at the end of every page.
 * Props: heading, text, primaryCta {label,to}, secondaryCta {label,to|href}, tone ('red'|'dark')
 */
export default function CTASection({
  heading = "Have a chassis or assembly program? Let's engineer it together.",
  text = 'Our engineering team responds within one business day. No obligation, drawings kept confidential.',
  primaryCta = { label: 'Request a Quote', to: '/request-quote' },
  secondaryCta = { label: 'Contact Us', to: '/contact' },
  tone = 'red',
  image,
}) {
  const isRed = tone === 'red'
  return (
    <section className={`relative isolate overflow-hidden ${isRed ? 'bg-alf' : 'bg-charcoal'} text-white`}>
      {image && (
        <div className="absolute inset-0 -z-10">
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover duotone" />
          <div className={`absolute inset-0 ${isRed ? 'bg-alf/85' : 'bg-charcoal/85'}`} />
          <div className="absolute inset-0 bg-grid opacity-30" />
        </div>
      )}
      <div className="container py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h2 className="text-h2 text-white">{heading}</h2>
            <p className={`mt-3 text-lg ${isRed ? 'text-white/85' : 'text-steel-200'}`}>{text}</p>
          </div>
          <div className="flex flex-shrink-0 flex-wrap gap-3">
            <Button to={primaryCta.to} variant="invert" size="lg">{primaryCta.label}</Button>
            {secondaryCta && (
              <Button
                to={secondaryCta.to}
                href={secondaryCta.href}
                variant="secondary"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-charcoal"
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
