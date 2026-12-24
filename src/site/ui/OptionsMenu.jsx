// A "⋯" at the top right of what it acts on, holding the options most visits never touch, so the
// artwork has the page. What opens is a panel of the site's ordinary controls (Segmented, Checkbox,
// buttons), not a list of commands: it stays open while they are tried, and closes on Escape, on a
// press outside it, or on its button.
//
// It is placed by the nearest positioned ancestor, so a view decides where it opens (plates.css puts
// it under the plate on a phone, to keep the plate in sight).

import { useEffect, useId, useRef, useState } from 'react'
import './ui.css'

/**
 * @param {object} props
 * @param {string} props.label What the options are for: "Plate options".
 * @param {import('react').ReactNode} props.children
 */
export const OptionsMenu = ({ label, className, children }) => {
  const [open, setOpen] = useState(false)
  const id = useId()
  const trigger = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const away = (event) => {
      if (!panel.current?.contains(event.target) && !trigger.current?.contains(event.target)) setOpen(false)
    }
    // Heard before the page under it, which may close on Escape as well; and on the document, since
    // Safari leaves the focus on the page when a button is pressed.
    const escape = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', escape, true)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', escape, true)
    }
  }, [open])

  return (
    <div className={['ui-options', className].filter(Boolean).join(' ')}>
      <button
        ref={trigger}
        type="button"
        className="ui-options__button"
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
          {[4, 10, 16].map((x) => <circle key={x} cx={x} cy="10" r="1.6" fill="currentColor" />)}
        </svg>
      </button>
      {open && <div ref={panel} id={id} className="ui-options__panel" role="group" aria-label={label}>{children}</div>}
    </div>
  )
}
