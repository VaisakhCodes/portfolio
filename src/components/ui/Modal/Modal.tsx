import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  title: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  // Native modality makes the page inert, but Tab can still reach browser chrome.
  function keepFocusInside(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const controls = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:enabled, a[href], [tabindex="0"]',
    )
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const next = event.shiftKey ? last : first
      next.focus()
    }
  }

  useEffect(() => {
    const node = dialog.current!
    const previous = document.activeElement
    const overflow = document.documentElement.style.overflow
    node.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      node.close()
      document.documentElement.style.overflow = overflow
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title"
      onKeyDown={keepFocusInside}
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="case-layout">
        <header className="case-header">
          <h2 id="case-title">{title}</h2>
          <button className="icon-action" type="button" aria-label="Close case study" onClick={onClose}>
            <X size={22} />
          </button>
        </header>
        <div className="case-body" role="region" aria-label="Case study details" tabIndex={0}>
          {children}
        </div>
      </div>
    </dialog>
  )
}
