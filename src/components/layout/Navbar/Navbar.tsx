import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { sections } from '@/data/navigation'

export function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 0)
      const ids = sections.map(label => label.toLowerCase())
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : ids.reverse().find(id =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 140
      ) ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="masthead" data-scrolled={scrolled} onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <nav className="wrap flex items-center justify-end" aria-label="Main">
        <button ref={toggle} type="button" className="icon-action md:hidden" aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul id="navigation" className={open ? 'nav-links is-open' : 'nav-links'}>
          {sections.map(label => {
            const id = label.toLowerCase()
            return (
              <li key={id}>
                <a href={'#' + id} aria-current={active === id ? 'location' : undefined}
                  onClick={() => setOpen(false)}>{label}</a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
