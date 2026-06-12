import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import Section from '@/components/ui/Section'
import ProjectCard from '@/components/shared/ProjectCard'
import CTASection from '@/components/shared/CTASection'
import { projects } from '@/data/projects'
import { media } from '@/data/media'

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects & Case Studies"
        description="How ALF Engineering solves OEM chassis and assembly challenges — from lightweighting via hydroforming to corrosion-life improvement."
        path="/projects"
      />
      <PageHero
        overline="Projects"
        title="Programs that prove the process"
        description="Illustrative case studies showing challenge, solution and outcome. Real metrics are confirmed with each customer."
        crumbs={[{ label: 'Projects' }]}
        image={media.projects['lcv-frame-volume-ramp']}
      />
      <Section tone="muted">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  )
}
