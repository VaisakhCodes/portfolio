import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { SocialLinks } from '@/components/portfolio/SocialLinks'
import { TypewriterEffect } from '@/components/ui/TypewriterEffect'
import { profile } from '@/data/profile'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="name" data-enter="">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="greeting">Hi, I’m</p>
          <h1 id="name">{profile.name}</h1>
          <p className="role"><TypewriterEffect text={profile.role} /></p>
          <div className="hero-actions">
            <a className="action solid" href="#projects">View Projects <ArrowDown size={18} /></a>
            <a className="action outlined" href="#contact">Get in Touch <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-connect">
            <span>Connect</span>
            <SocialLinks githubUrl={profile.githubUrl} linkedinUrl={profile.linkedinUrl} />
          </div>
        </div>
        <div className="keyboard">
          <img src="/iso-tech-sculpture-graphite.webp" width="1536" height="1024"
            fetchPriority="high" alt="Graphite keyboard with programming language and design tool keycaps" />
        </div>
      </div>
    </section>
  )
}
