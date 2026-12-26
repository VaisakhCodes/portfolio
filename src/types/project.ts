export interface Metric {
  label: string
  value: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  category: 'AI Systems & RAG' | 'Full-Stack'
  summary: string
  image: { src: string; alt: string }
  technologies: string[]
  metrics: Metric[]
  links: { github: string; live: string }
  caseStudy: {
    overview: string
    sections: { heading: string; text: string }[]
    results?: Metric[]
  }
}
