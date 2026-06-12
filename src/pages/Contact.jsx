import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import ContactForm from '@/components/forms/ContactForm'
import { media } from '@/data/media'

const offices = [
  { name: 'Nashik — HQ & Design Centre', city: 'Nashik, Maharashtra, India' },
  { name: 'Talegaon Plant', city: 'Talegaon, Maharashtra, India' },
  { name: 'Khed City Plant', city: 'Khed City, near Pune, India' },
]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Reach our engineering & procurement teams. Plants in Nashik, Talegaon & Khed City. Response within one business day."
        path="/contact"
      />
      <PageHero
        overline="Contact"
        title="Let’s engineer it together"
        description="Whether it’s an RFQ, a supplier inquiry or a general question, our team responds within one business day."
        crumbs={[{ label: 'Contact' }]}
        image={media.factory}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="text-h3">Send us a message</h2>
            <p className="mt-2 text-steel-500">Fields marked * are required.</p>
            <div className="mt-6">
              <ContactForm variant="contact" />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-md border border-steel-200 bg-bg-muted p-6">
              <h3 className="overline">Offices & Plants</h3>
              <ul className="mt-4 space-y-4">
                {offices.map((o) => (
                  <li key={o.name} className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 flex-shrink-0 text-alf" />
                    <div>
                      <div className="font-semibold text-ink">{o.name}</div>
                      <div className="text-sm text-steel-500">{o.city}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-steel-200 bg-bg-muted p-6 space-y-3 text-sm">
              <div className="flex items-center gap-3"><Phone size={16} className="text-alf" /> +91 00000 00000</div>
              <div className="flex items-center gap-3"><Mail size={16} className="text-alf" /> info@alfengineering.com</div>
              <div className="flex items-center gap-3"><Clock size={16} className="text-alf" /> Mon–Sat, 9:00–18:00 IST</div>
            </div>
            {/* Map placeholder — embed Google Maps iframe with plant markers */}
            <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-dashed border-steel-200 bg-bg-muted text-sm text-steel-500">
              Map embed (Nashik HQ + plant markers)
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
