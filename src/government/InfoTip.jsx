// A small "i" that explains a figure without spelling the explanation out on the page: shown on
// hover with a mouse, on keyboard focus, and toggled by a tap on a touch screen (where there is no
// hover). Escape or a press elsewhere closes it. The bubble is placed in the viewport (fixed), kept
// inside it with a gutter, and drawn above the button when there is no room below. It is rendered
// into the view's root (.gov, for its colours), not beside the button: a size container (container-
// type) between the two would otherwise become the fixed bubble's frame and clip it.
//
// The text is the button's description (aria-describedby), so a screen reader hears it with the
// button; nothing it says is lost to a reader who never opens it, since it only explains.

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const GUTTER = 12

export const InfoTip = ({ label, children, className }) => {
  const id = useId()
  const button = useRef(null)
  const bubble = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [place, setPlace] = useState(null)
  const [host, setHost] = useState(null)
  useLayoutEffect(() => { setHost(button.current?.closest('.gov') ?? document.body) }, [])
  const open = hovered || focused || pinned

  const measure = useCallback(() => {
    const anchor = button.current?.getBoundingClientRect()
    const box = bubble.current?.getBoundingClientRect()
    if (!anchor || !box) return
    const width = globalThis.innerWidth
    const height = globalThis.innerHeight
    const left = Math.min(Math.max(GUTTER, anchor.left + anchor.width / 2 - box.width / 2), width - box.width - GUTTER)
    const below = anchor.bottom + 6
    const top = below + box.height > height - GUTTER && anchor.top - 6 - box.height > GUTTER ? anchor.top - 6 - box.height : below
    setPlace({ left, top })
  }, [])

  useLayoutEffect(() => {
    if (!open) { setPlace(null); return undefined }
    measure()
    globalThis.addEventListener('scroll', measure, true)
    globalThis.addEventListener('resize', measure)
    return () => { globalThis.removeEventListener('scroll', measure, true); globalThis.removeEventListener('resize', measure) }
  }, [open, measure])

  useEffect(() => {
    if (!open) return undefined
    const key = (event) => { if (event.key === 'Escape') { event.stopPropagation(); setHovered(false); setFocused(false); setPinned(false) } }
    const press = (event) => { if (!button.current?.contains(event.target) && !bubble.current?.contains(event.target)) { setPinned(false); setHovered(false) } }
    globalThis.addEventListener('keydown', key, true)
    globalThis.addEventListener('pointerdown', press, true)
    return () => { globalThis.removeEventListener('keydown', key, true); globalThis.removeEventListener('pointerdown', press, true) }
  }, [open])

  return (
    <span className={className ? `gov-tip ${className}` : 'gov-tip'}>
      <button
        ref={button} type="button" className="gov-tip__button" aria-label={label} aria-describedby={id} aria-expanded={open}
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false) }}
        // Keyboard focus shows it; the focus a tap leaves behind does not, so a second tap closes it.
        onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setFocused(true) }}
        onBlur={() => { setFocused(false); setPinned(false) }}
        onClick={(event) => { event.preventDefault(); event.stopPropagation(); setPinned((value) => !value) }}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
          <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8 7.2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="4.9" r="0.95" fill="currentColor" />
        </svg>
      </button>
      {host && createPortal(
        <span
          ref={bubble} id={id} role="tooltip" className="gov-tip__bubble" data-open={open ? '' : undefined}
          style={place ? { left: `${place.left}px`, top: `${place.top}px` } : undefined}
        >
          {children}
        </span>,
        host
      )}
    </span>
  )
}
