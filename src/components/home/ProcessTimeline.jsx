import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

const steps = [
  { n: '01', title: 'Co-Engineer', text: 'DFM, simulation and tooling design together with the OEM.' },
  { n: '02', title: 'Form', text: 'Hydroforming, press, CNC bending, laser cutting and hot stamping.' },
  { n: '03', title: 'Assemble', text: 'Robotic and manual welding with fixturing and gauging.' },
  { n: '04', title: 'Protect', text: 'CED + ACC surface treatment for corrosion life and finish.' },
  { n: '05', title: 'Validate & Deliver', text: 'Dimensional & metallurgical QA, then JIT logistics.' },
]

export default function ProcessTimeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  // Horizontal line fill (desktop) and vertical fill (mobile)
  const widthX = useTransform(progress, [0, 1], ['0%', '100%'])
  const heightY = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <Section tone="dark">
      <SectionHeading
        overline="How We Build"
        title="From co-engineering to just-in-time delivery"
        description="An integrated, five-stage flow that keeps quality, traceability and lead time under control."
        invert
      />
      <div ref={ref} className="relative mt-14">
        {/* connector line — desktop horizontal, fills on scroll */}
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/15 lg:block">
          <motion.div style={{ width: widthX }} className="h-full bg-alf shadow-[0_0_12px_rgba(215,42,40,0.7)]" />
        </div>
        {/* connector line — mobile vertical, fills on scroll */}
        <div className="absolute bottom-6 left-[23px] top-6 w-px bg-white/15 lg:hidden">
          <motion.div style={{ height: heightY }} className="w-full bg-alf" />
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-alf font-display font-bold text-white">
                {s.n}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-200">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
