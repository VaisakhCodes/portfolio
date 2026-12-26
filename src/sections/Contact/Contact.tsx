import { useState, type FormEvent } from 'react'
import { Mail, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { profile } from '@/data/profile'
import { ScrollReveal, RevealItem } from '@/components/portfolio/ScrollReveal'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        values,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="band" id="contact" aria-labelledby="contact-heading">
      <ScrollReveal className="wrap contact" kind="contact">
        <RevealItem kind="contact" className="contact-header">
        <header>
          <span className="section-eyebrow">Get in touch</span>
          <h2 id="contact-heading">Let's Connect</h2>
          <p>I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
        </header>
        </RevealItem>
        <RevealItem kind="contact">
        <div>
          <h3>Contact Information</h3>
          <p>Feel free to reach out to me directly through email or connect with me on professional networks.</p>
          <h3>Follow My Work</h3>
          <div className="contact-links">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 22v-4a4 4 0 0 1 1-3c-4-.5-7-2-7-7a5 5 0 0 1 1.5-3.5A5 5 0 0 1 5 1a9 9 0 0 1 3.5 1.5 14 14 0 0 1 7 0A9 9 0 0 1 19 1a5 5 0 0 1 .5 3.5A5 5 0 0 1 21 8c0 5-3 6.5-7 7a4 4 0 0 1 1 3v4" />
                <path d="M9 19c-4.5 1.5-4.5-2.5-7-3" />
              </svg>
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href={'mailto:' + profile.email} aria-label="Email"><Mail size={20} aria-hidden="true" /></a>
          </div>
        </div>
        </RevealItem>
        <RevealItem kind="contact">
        <form onSubmit={handleSubmit} onInput={() => { if (status !== 'sending') setStatus('idle') }}>
          <fieldset disabled={status === 'sending'}>
            <div className="grid gap-5 md:grid-cols-2">
              <label>Name<input name="name" autoComplete="name" placeholder="What's your name?" required /></label>
              <label>Email Address<input type="email" name="email" autoComplete="email" placeholder="What's your email?" required /></label>
            </div>
            <label>Subject<input name="subject" placeholder="How can I help you?" required /></label>
            <label>Message<textarea name="message" rows={5} placeholder="Write your message here..." required /></label>
            <button className="action solid" type="submit">
              {status === 'sending' ? 'Sending…' : 'Send Message'} <Send size={18} aria-hidden="true" />
            </button>
          </fieldset>
          <p role="status">
            {status === 'sent' && 'Message sent. Thanks for getting in touch.'}
            {status === 'error' && 'Your message could not be sent. Please retry or email me directly.'}
          </p>
        </form>
        </RevealItem>
      </ScrollReveal>
    </section>
  )
}
