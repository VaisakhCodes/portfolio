import { useState } from 'react'
import type { Project } from '@/types/project'

// Vite expands keys only. Files in public keep their original URLs and aren't bundled twice.
const screenshots = new Set(Object.keys(import.meta.glob('/public/images/projects/*.png')))

// Editorial illustrations stay visible until a genuine project screenshot loads.
function Illustration({ id }: { id: string }) {
  const lines = Array.from({ length: 15 }, (_, index) => index)
  return (
    <svg className="illustration" viewBox="0 0 360 200" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      {id === 'citebench' && lines.map(i => (
        <path key={i} d={`M10 ${157-i*4} C84 ${196-i*8} 98 ${15+i*2} 172 ${102+i*3} S270 ${135-i*6} 350 ${24+i*3}`} />
      ))}
      {id === 'slotguard' && lines.map(i => (
        <rect key={i} x={108+i*3} y={28+i*3} width={144-i*6} height={144-i*6} rx="16" transform={`rotate(${i*5} 180 100)`} />
      ))}
      {id === 'receiptlens' && lines.map(i => (
        <path key={i} d={`M${72+15*i} ${55+15*Math.sin(i/2)} v90`} strokeWidth={[2,7,3,9,1][i%5]} />
      ))}
      {id === 'docucite' && lines.map(i => (
        <path key={i} d={`M53 ${43+6*i} Q119 ${22+6*i} 180 ${73+6*i} Q241 ${22+6*i} 307 ${43+6*i}`} />
      ))}
      {id === 'tutorflow' && lines.map(i => (
        <ellipse key={i} cx="180" cy="100" rx="118" ry="41" transform={`rotate(${i*4-28} 180 100)`} />
      ))}
    </svg>
  )
}

export function ProjectMedia({ project }: { project: Project }) {
  const [status, setStatus] = useState<'pending' | 'loaded' | 'missing'>('pending')
  return (
    <div className="project-media">
      {status !== 'loaded' && <Illustration id={project.id} />}
      {screenshots.has('/public' + project.image.src) && status !== 'missing' && (
        <img src={project.image.src} alt={project.image.alt} loading="lazy"
          className={status === 'loaded' ? 'is-loaded' : ''} aria-hidden={status !== 'loaded'}
          onLoad={() => setStatus('loaded')} onError={() => setStatus('missing')} />
      )}
    </div>
  )
}
