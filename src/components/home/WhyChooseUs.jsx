import { motion } from 'framer-motion'
import { Layers, Gauge, DraftingCompass, Factory, Award, Leaf } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

const reasons = [
  { icon: Layers, title: 'Hydroforming Specialists', text: 'Complex, lightweight, high-strength sections formed in a single step.' },
  { icon: Gauge, title: 'Volume at OEM Quality', text: '1,400+ frames/day with statistical process control and full traceability.' },
  { icon: DraftingCompass, title: 'In-House Design Centre', text: 'Concept-to-validation engineering with simulation and DVP support.' },
  { icon: Factory, title: 'End-to-End Under One Roof', text: 'Child-part prep, assembly and surface treatment — fully integrated.' },
  { icon: Award, title: 'Proven OEM Trust', text: 'Award-winning supplier to Mahindra, Tata Motors, Ashok Leyland & Isuzu.' },
  { icon: Leaf, title: 'Sustainable Manufacturing', text: 'CED process control, material efficiency and responsible operations.' },
]

export default function WhyChooseUs() {
  return (
    <Section tone="muted">
      <SectionHeading
        overline="Why ALF"
        title="A single-source partner built for OEM-grade programs"
        description="From co-engineering to delivery, ALF combines forming expertise, integrated operations and disciplined quality systems."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="rounded-md border border-steel-200 bg-white p-6"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-alf-50 text-alf">
              <r.icon size={22} />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{r.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-steel-500">{r.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
