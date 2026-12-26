import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ProjectMedia } from '../ProjectMedia'
import type { Project, Metric } from '@/types/project'

export function Metrics({ items }: { items: Metric[] }) {
  return (
    <dl className="metrics">
      {items.map(({ value, label }) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <a className="text-link" aria-label={project.title + ' live demo'} href={project.links.live}
        target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={16} /></a>
      <a className="text-link" aria-label={project.title + ' on GitHub'} href={project.links.github}
        target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} /></a>
    </>
  )
}

interface ProjectCardProps {
  project: Project
  onOpen: () => void
  active: boolean
}

const tagLabels: Record<string, string> = {
  'React.js (Vite)': 'React',
  'Google Gemini API': 'Gemini API',
  'HTML5 Canvas': 'Canvas',
}

export function ProjectCard({ project, onOpen, active }: ProjectCardProps) {
  const highlight = project.metrics[0]
  return (
    <article className="project" inert={!active}>
      <ProjectMedia project={project} />
      <div className="project-info">
        <div className="project-title">
          <h3>{project.title}</h3>
          <span>2026</span>
          <span className="project-stat"><strong>{highlight.value}</strong> {highlight.label}</span>
        </div>
        <p className="summary">{project.summary}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.technologies.slice(0, 3).map(tech => <li key={tech}>{tagLabels[tech] ?? tech}</li>)}
        </ul>
        <div className="project-actions">
          {active ? (
            <>
              <button className="text-link case-trigger" type="button" onClick={event => {
                event.currentTarget.focus({ preventScroll: true })
                onOpen()
              }} aria-haspopup="dialog" aria-label={'Read the ' + project.title + ' case study'}>
                Case Study <ArrowRight size={16} />
              </button>
              <ProjectLinks project={project} />
            </>
          ) : <span className="preview-label">{project.subtitle}</span>}
        </div>
      </div>
    </article>
  )
}
