import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type RevealKind = 'about' | 'projects' | 'contact'

const itemVariants: Record<RevealKind, Variants> = {
  about: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  },
  projects: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  },
  contact: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  },
}

export function ScrollReveal({ children: content, className, kind }: PropsWithChildren<{ className?: string; kind: RevealKind }>) {
  const reduced = useReducedMotion()
  const variants: Variants = kind === 'about'
    ? {
        hidden: { opacity: 0, y: 40, scale: 0.98, filter: 'blur(8px)' },
        visible: {
          opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
          transition: { duration: 0.8, ease: 'easeOut', staggerChildren: 0.12, delayChildren: 0.1 },
        },
      }
    : {
        hidden: { opacity: kind === 'contact' ? 0 : 1 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: kind === 'contact' ? 0.15 : 0.12 },
        },
      }
  return (
    <motion.div className={className} initial={reduced ? false : 'hidden'}
      whileInView="visible" viewport={{ once: true, amount: kind === 'contact' ? 0.1 : 0.2 }}
      variants={variants}>
      {content}
    </motion.div>
  )
}

export function RevealItem({ children, className, kind, delay = 0 }: PropsWithChildren<{ className?: string; kind: RevealKind; delay?: number }>) {
  const reduced = useReducedMotion()
  const variants = kind === 'projects' && delay
    ? {
        ...itemVariants.projects,
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const, delay } },
      }
    : itemVariants[kind]
  return (
    <motion.div className={className} variants={reduced ? undefined : variants}
      initial={kind === 'projects' && !reduced ? 'hidden' : undefined}
      whileInView={kind === 'projects' ? 'visible' : undefined}
      viewport={kind === 'projects' ? { once: true, amount: 0.12 } : undefined}>
      {children}
    </motion.div>
  )
}
