import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

// The step row scrolls independently. Keep the arrows available through the story,
// including its opening chapter before the first numbered part.
export function Dock({ steps, current, onSelect, onStart, telling, coarse = false }) {
  const i = steps.findIndex((s) => s.id === current)
  const open = i >= 0
  const pad = (n) => String(n).padStart(2, '0')
  const row = useRef(null)

  // When the steps overflow (every label shown, on touch), keep the current one in view. Scrolled
  // by hand: scrollIntoView would also move the stage, which hides its overflow but still scrolls.
  useEffect(() => {
    const el = row.current
    const step = el?.querySelector('.pv-current')
    if (!step) { el?.scrollTo({ left: 0 }); return }
    if (el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: step.offsetLeft - (el.clientWidth - step.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [current])

  return (
    <nav className={'pv-dock' + (open ? ' pv-dock-open' : '')} aria-label="Parts">
      <div className="pv-dock-start">
        {open
          ? <span className="pv-dock-count"><b>{pad(i + 1)}</b> / {pad(steps.length)}</span>
          : <span>{steps.length} {steps.length === 1 ? 'part' : 'parts'}</span>}
      </div>

      <div className="pv-steps" role="tablist" ref={row}>
        {steps.map((s, n) => (
          <motion.button
            key={s.id}
            type="button"
            role="tab"
            layout
            aria-selected={s.id === current}
            aria-label={s.label}
            title={s.label}
            className={'pv-step' + (s.id === current ? ' pv-current' : '')}
            onClick={() => onSelect(s.id)}
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          >
            {/* Every step shows its number, so the row reads as numbered parts rather than blank
                placeholders; the open one, or every one on a touch screen, its name as well. */}
            <motion.span layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <em>{n + 1}</em>{(s.id === current || coarse || steps.length <= 7) && <> {s.label}</>}
            </motion.span>
          </motion.button>
        ))}
      </div>

      <div className="pv-dock-end">
        {open || telling
          ? (
            <>
              <button type="button" className="pv-arrow" aria-label="Previous" disabled={!open} onClick={() => onSelect(i <= 0 ? null : steps[i - 1].id)}>←</button>
              <button type="button" className="pv-arrow" aria-label="Next" onClick={() => onSelect(i >= steps.length - 1 ? null : steps[i + 1].id)}>→</button>
            </>
          )
          : <button type="button" className="pv-ghost pv-solid pv-dock-go" onClick={onStart ?? (() => onSelect(steps[0].id))}>{onStart ? 'Read story' : 'Explore'} →</button>}
      </div>
    </nav>
  )
}
