import { ShieldCheck, Microscope, ClipboardCheck, Gauge, Recycle, FileCheck } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import CTASection from '@/components/shared/CTASection'
import { media } from '@/data/media'

const certs = [
  { code: 'IATF 16949', label: 'Automotive Quality Management' },
  { code: 'ISO 9001', label: 'Quality Management System' },
  { code: 'ISO 14001', label: 'Environmental Management' },
  { code: 'ISO 45001', label: 'Occupational Health & Safety' },
]

const pillars = [
  { icon: ClipboardCheck, title: 'Statistical Process Control', text: 'SPC across forming and assembly lines keeps every batch within tolerance.' },
  { icon: Microscope, title: 'Dimensional & Metallurgical Labs', text: 'In-house inspection — CMM, gauging and material verification.' },
  { icon: Gauge, title: 'Full Traceability', text: 'Weld and process parameters captured per part for end-to-end traceability.' },
  { icon: FileCheck, title: 'PPAP & APQP Discipline', text: 'Structured product approval and advanced quality planning with each OEM.' },
  { icon: Recycle, title: 'Corrosion Validation', text: 'Salt-spray testing validates CED coverage and corrosion life.' },
  { icon: ShieldCheck, title: 'Supplier Quality', text: 'Incoming material control and supplier development programs.' },
]

export default function Quality() {
  return (
    <>
      <Seo
        title="Quality & Certifications — IATF 16949"
        description="ALF’s quality systems, certifications and validation for OEM-grade automotive chassis manufacturing — SPC, traceability, PPAP/APQP and corrosion validation."
        path="/quality"
      />
      <PageHero
        overline="Quality Assurance"
        title="OEM-grade quality, engineered in"
        description="Disciplined quality systems, in-house labs and full traceability — the foundation of every ALF program."
        crumbs={[{ label: 'Quality' }]}
        image={media.quality}
      />

      {/* Certifications */}
      <Section>
        <SectionHeading
          overline="Certifications"
          title="Certified to global automotive standards"
          description="Certifications subject to confirmation with ALF before publication."
        />
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {certs.map((c) => (
            <div key={c.code} className="group rounded-md border border-steel-200 bg-white p-6 text-center transition-all hover:-translate-y-1 hover:border-alf/40 hover:shadow-hover">
              <ShieldCheck className="mx-auto text-alf" size={34} />
              <div className="mt-3 font-display text-lg font-bold text-ink">{c.code}</div>
              <div className="mt-1 text-xs text-steel-500">{c.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Quality pillars */}
      <Section tone="muted">
        <SectionHeading overline="How We Assure Quality" title="Six pillars of quality assurance" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-md border border-steel-200 bg-white p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-alf-50 text-alf">
                <p.icon size={22} />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-500">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        tone="dark"
        image={media.quality}
        heading="Need documented quality evidence for your program?"
        text="We share PPAP packages, capability studies and validation reports on request."
      />
    </>
  )
}
