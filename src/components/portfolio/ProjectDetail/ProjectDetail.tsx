import { Modal } from '@/components/ui/Modal'
import { Metrics, ProjectLinks } from '../ProjectCard'
import { ProjectMedia } from '../ProjectMedia'
import type { Project } from '@/types/project'

export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const { overview, sections, results } = project.caseStudy
  return (
    <Modal title={project.title} onClose={onClose}>
      <p className="meta">{project.subtitle} · 2026</p>
      <p>{overview}</p>
      <Metrics items={project.metrics} />
      <ProjectMedia project={project} />
      {sections.map(({ heading, text }) => (
        <div key={heading}>
          <h3>{heading}</h3>
          <p>{text}</p>
        </div>
      ))}
      {results && <Metrics items={results} />}
      <h3>Technology stack</h3>
      <p>{project.technologies.join(' · ')}</p>
      <div className="project-actions"><ProjectLinks project={project} /></div>
    </Modal>
  )
}
