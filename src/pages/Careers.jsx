import { Link } from 'react-router-dom'
import { MapPin, Briefcase, ArrowUpRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import CTASection from '@/components/shared/CTASection'
import { jobs, perks } from '@/data/careers'
import { media } from '@/data/media'

export default function Careers() {
  return (
    <>
      <Seo
        title="Careers"
        description="Build the structures that move India. Explore engineering, operations and quality roles across ALF Engineering’s plants in Nashik, Talegaon and Khed City."
        path="/careers"
      />
      <PageHero
        overline="Careers"
        title="Build the structures that move India"
        description="Join a Tier-1 manufacturer where engineering meets scale. We’re hiring across design, manufacturing, quality and operations."
        crumbs={[{ label: 'Careers' }]}
        image={media.careers}
      />

      {/* Why work here + image grid */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="overline">Life at ALF</span>
            <h2 className="mt-3 text-h2">Engineering careers with real impact</h2>
            <p className="mt-5 leading-relaxed text-steel-500">
              From our hydroforming and design centre to high-volume assembly lines, ALF is where
              engineers and technicians shape the chassis beneath millions of vehicles. We invest in
              skills, safety and growth.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {perks.map((p) => (
                <div key={p.title} className="rounded-md border-l-4 border-alf bg-bg-muted p-4">
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm text-steel-500">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {media.careersGrid.map((src, i) => (
              <div key={i} className={`overflow-hidden rounded-md border border-steel-200 ${i === 0 ? 'col-span-2' : ''}`}>
                <img src={src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover duotone transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Open roles */}
      <Section tone="muted">
        <SectionHeading overline="Open Positions" title="Current openings" description="Sample roles — replace with live vacancies." />
        <div className="mt-10 space-y-4">
          {jobs.map((j) => (
            <Link
              key={j.id}
              to={`/careers/${j.id}`}
              className="group flex flex-col gap-3 rounded-md border border-steel-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-alf/40 hover:shadow-hover sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <span className="inline-block rounded-full bg-alf-50 px-3 py-0.5 text-xs font-semibold text-alf">{j.dept}</span>
                <h3 className="mt-2 text-lg font-semibold text-ink group-hover:text-alf">{j.title}</h3>
              </div>
              <div className="flex items-center gap-5 text-sm text-steel-500">
                <span className="flex items-center gap-1.5"><MapPin size={15} className="text-alf" /> {j.location}</span>
                <span className="flex items-center gap-1.5"><Briefcase size={15} className="text-alf" /> {j.type}</span>
                <ArrowUpRight className="text-alf transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <CTASection
        image={media.careers}
        heading="Don’t see the right role?"
        text="Send us your profile — we’re always looking for engineering and manufacturing talent."
        primaryCta={{ label: 'Submit Your Profile', to: '/contact' }}
        secondaryCta={{ label: 'Contact HR', to: '/contact' }}
      />
    </>
  )
}
