import { useParams } from 'react-router-dom'
import { MapPin, Briefcase, Check } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CTASection from '@/components/shared/CTASection'
import NotFound from '@/pages/NotFound'
import { jobs } from '@/data/careers'

const generic = {
  responsibilities: [
    'Own day-to-day engineering/operations for your area on live OEM programs.',
    'Drive quality, safety and throughput against defined targets.',
    'Collaborate with design, quality and production teams.',
    'Support continuous improvement and root-cause problem solving.',
  ],
  requirements: [
    'Relevant engineering diploma/degree or trade qualification.',
    'Automotive or high-volume manufacturing exposure preferred.',
    'Familiarity with quality systems (IATF 16949) is a plus.',
    'Strong ownership, teamwork and communication.',
  ],
}

export default function JobDetail() {
  const { jobId } = useParams()
  const job = jobs.find((j) => j.id === jobId)
  if (!job) return <NotFound />

  return (
    <>
      <Seo title={job.title} description={`${job.title} at ALF Engineering — ${job.location}.`} path={`/careers/${job.id}`} />
      <PageHero
        overline={job.dept}
        title={job.title}
        crumbs={[{ label: 'Careers', to: '/careers' }, { label: job.title }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="space-y-10">
            <Block title="About the role" items={generic.responsibilities} />
            <Block title="What you bring" items={generic.requirements} />
            <p className="text-xs italic text-steel-500">
              This is a sample description. Final role details are confirmed by ALF HR.
            </p>
          </div>
          <aside>
            <div className="sticky top-24 rounded-md border border-steel-200 bg-bg-muted p-6">
              <ul className="space-y-3 text-sm text-steel-500">
                <li className="flex items-center gap-2"><MapPin size={16} className="text-alf" /> {job.location}</li>
                <li className="flex items-center gap-2"><Briefcase size={16} className="text-alf" /> {job.type}</li>
              </ul>
              <Button to="/contact" className="mt-5 w-full">Apply Now</Button>
            </div>
          </aside>
        </div>
      </Section>
      <CTASection tone="dark" />
    </>
  )
}

function Block({ title, items }) {
  return (
    <div>
      <h2 className="text-h3">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-steel-500">
            <Check size={18} className="mt-0.5 flex-shrink-0 text-alf" /> {i}
          </li>
        ))}
      </ul>
    </div>
  )
}
