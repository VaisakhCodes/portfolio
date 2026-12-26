import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const TYPE_SPEED = 280
const DELETE_SPEED = 200
const PAUSE_DURATION = 2800
const PAUSE_EMPTY_DURATION = 1300

export function TypewriterEffect({ text: title }: { text: string }) {
  const reduced = useReducedMotion()
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const delay = deleting
      ? text ? DELETE_SPEED : 0
      : text === title ? PAUSE_DURATION : text ? TYPE_SPEED : PAUSE_EMPTY_DURATION
    const timer = window.setTimeout(() => {
      if (deleting) {
        if (text) setText(title.substring(0, text.length - 1))
        else setDeleting(false)
      } else if (text === title) {
        setDeleting(true)
      } else {
        setText(title.substring(0, text.length + 1))
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, deleting, title, reduced])

  return (
    <span className="relative inline-block text-left">
      <span className="invisible" aria-hidden="true">{title}<span className="inline-block ml-1">|</span></span>
      <span className="absolute top-0 left-0 w-full h-full" style={{ color: 'var(--color-primary)', opacity: 0.8 }}>
        {reduced ? title : text}
        {!reduced && (
          <motion.span aria-hidden="true" animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            className="inline-block font-light ml-1" style={{ color: 'var(--color-primary)' }}>|</motion.span>
        )}
      </span>
    </span>
  )
}
