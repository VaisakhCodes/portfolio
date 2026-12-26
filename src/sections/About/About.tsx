import { GraduationCap } from 'lucide-react'
import { ScrollReveal, RevealItem } from '@/components/portfolio/ScrollReveal'

export function About() {
  return (
    <section className="band" id="about" aria-labelledby="about-heading">
      <ScrollReveal className="wrap bio" kind="about">
        <div>
          <RevealItem kind="about"><h2 id="about-heading" className="section-eyebrow">About me</h2></RevealItem>
          <RevealItem kind="about"><p className="bio-intro">I'm Vaisakh, a software developer based in Malappuram, Kerala. I build full-stack web applications and AI systems with a focus on clean architecture, grounded retrieval, and dependable user experiences.</p></RevealItem>
          <RevealItem kind="about" className="bio-entry">
            <h3><GraduationCap aria-hidden="true" />Education</h3>
            <p className="bio-title">Master of Computer Applications</p>
            <p>Amrita Vishwa Vidyapeetham, Kochi</p>
            <span className="degree-period">Completed · 2024 – 2026</span>
          </RevealItem>
        </div>
        <RevealItem kind="about" className="bio-portrait"><img src="/portrait.webp" alt="Vaisakh Mohan" width="1024" height="1536" loading="lazy" /></RevealItem>
      </ScrollReveal>
    </section>
  )
}
