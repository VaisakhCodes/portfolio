import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useTransform,
  type MotionValue,
} from 'framer-motion'
import { ProjectCard } from '@/components/portfolio/ProjectCard'
import { ProjectDetail } from '@/components/portfolio/ProjectDetail'
import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { ScrollReveal, RevealItem } from '@/components/portfolio/ScrollReveal'
import { projects } from '@/data/projects'
import type { Project } from '@/types/project'

const count = projects.length
const isCardAction = (target: EventTarget) =>
  target instanceof Element && !!target.closest('.project-actions :is(button, a)')
const wrap = (value: number) => ((value % count) + count) % count
const distance = (value: number) => wrap(value + count / 2) - count / 2

interface SlideProps {
  index: number
  active: number
  position: MotionValue<number>
  onSelect: () => void
  onOpen: () => void
}

function Slide({ index, active, position, onSelect, onOpen }: SlideProps) {
  const project = projects[index]
  const slot = distance(index - active)
  // Every card follows the same continuous position. At ±2.5 the card changes
  // sides, already invisible since ±2, even on a two-step pagination jump.
  const offset = useTransform(position, value => distance(index - value))
  const depth = useTransform(offset, Math.abs)
  const x = useTransform(offset, [-2, -1, 0, 1, 2], ['-200%', '-105%', '0%', '105%', '200%'])
  const scale = useTransform(depth, [0, 1, 2], [1, 0.9, 0.8])
  const opacity = useTransform(depth, [0, 1, 2], [1, 0.75, 0])
  const zIndex = useTransform(depth, value => Math.max(0, Math.round(10 - value * 5)))

  return (
    <motion.div className="project-slide" style={{ x, scale, opacity, zIndex }}
      data-slot={slot} inert={Math.abs(slot) > 1}>
      <ProjectCard project={project} active={slot === 0} onOpen={onOpen} />
      {Math.abs(slot) === 1 && (
        <button type="button" className="project-peek" tabIndex={-1}
          aria-label={'Show ' + project.title} onClick={onSelect} />
      )}
    </motion.div>
  )
}

export function Projects() {
  const [target, setTarget] = useState(0)
  const [selected, setSelected] = useState<Project | null>(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const gesture = useRef<{ id: number; x: number; y: number; start: number; time: number } | null>(null)
  const position = useMotionValue(0)
  const reduced = useReducedMotion()
  const visible = useInView(stage, { amount: 0.25 })
  const active = wrap(target)
  const paused = reduced || !visible || hovered || focused || dragging || !!selected

  useEffect(() => {
    if (dragging) return
    if (reduced) {
      position.jump(target)
      return
    }
    const glide = animate(position, target, { duration: 1.1, ease: 'easeInOut' })
    return () => glide.stop()
  }, [position, target, reduced, dragging])

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => setTarget(current => current + 1), 3400)
    return () => window.clearTimeout(timer)
  }, [paused, target])

  function move(steps: number) {
    if (dragging) return
    // Don't leave keyboard focus inside a card that's about to become inert.
    if (stage.current?.contains(document.activeElement)) stage.current.focus({ preventScroll: true })
    setTarget(current => current + steps)
  }

  function beginSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      start: position.get(), time: event.timeStamp,
    }
  }

  function swipe(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    if (!dragging) {
      if (Math.abs(dx) < 8) return
      if (Math.abs(dx) < Math.abs(event.clientY - start.y)) {
        gesture.current = null
        return
      }
      event.currentTarget.setPointerCapture(start.id)
      position.stop()
      setDragging(true)
    }
    if (!reduced) {
      const delta = Math.max(-1, Math.min(1, dx / event.currentTarget.clientWidth))
      position.set(start.start - delta)
    }
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    // On touch, taking capture from an image or SVG bubbles its own loss event.
    if (event.type === 'lostpointercapture' && event.target !== event.currentTarget) return
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    gesture.current = null
    if (!dragging) return
    const dx = event.clientX - start.x
    const speed = Math.abs(dx) / Math.max(1, event.timeStamp - start.time)
    const advance = Math.abs(dx) > 45 || (Math.abs(dx) > 16 && speed > 0.4)
    if (advance && event.type === 'pointerup') setTarget(current => current - Math.sign(dx))
    setDragging(false)
  }

  return (
    <section id="projects" className="band" aria-label="Projects" aria-roledescription="carousel">
      <ScrollReveal kind="projects">
        <RevealItem kind="projects"><SectionHeading eyebrow="Featured Work" title="Projects" align="center" className="md:mb-16" /></RevealItem>
      </ScrollReveal>
      <ScrollReveal kind="projects">
      <div className="project-carousel"
        onKeyDown={event => {
          if (event.altKey || event.metaKey || event.ctrlKey) return
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            move(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}>
        <RevealItem kind="projects"><div className="project-track">
          <div className="project-stage" ref={stage} tabIndex={-1}
            onPointerOver={event => {
              if (event.pointerType !== 'touch') setHovered(isCardAction(event.target))
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={event => setFocused(isCardAction(event.target))}
            onBlur={() => setFocused(false)}
            onPointerDown={beginSwipe} onPointerMove={swipe}
            onPointerUp={endSwipe} onPointerCancel={endSwipe} onLostPointerCapture={endSwipe}
            onDragStart={event => event.preventDefault()}>
            {projects.map((project, index) => (
              <Slide key={project.id} index={index} active={active} position={position}
                onSelect={() => move(distance(index - active))}
                onOpen={() => setSelected(project)} />
            ))}
          </div>
        </div></RevealItem>
        <RevealItem kind="projects" delay={0.12}><div className="project-controls">
          {projects.map((project, index) => (
            <button key={project.id} type="button" className="project-dot"
              aria-label={`Go to project ${index + 1}: ${project.title}`}
              aria-current={active === index ? 'true' : undefined}
              onClick={() => move(distance(index - active))} />
          ))}
        </div></RevealItem>
        <span className="sr-only" aria-live={paused ? 'polite' : 'off'}>
          {projects[active].title}, {active + 1} of {count}
        </span>
      </div>
      </ScrollReveal>
      {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
