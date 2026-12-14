import { useEffect, useLayoutEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'

/**
 * A floating glass panel over the stage: from the right on wide screens, as a sheet from the
 * bottom on narrow ones. Contents keyed by `contentKey` swap at once and fade in, so stepping
 * quickly never leaves the panel empty while the old contents leave; the scroll resets.
 */
export const Panel = ({ open, narrow = false, contentKey, onClose, onInset, className = '', children }) => {
  const ref = useRef(null)
  useEffect(() => { ref.current?.scrollTo({ top: 0 }) }, [contentKey])

  // Keep both the SVG zoom and the 3D canvas clear of the actual panel, including after
  // rotating a phone or wrapping a long title onto another line.
  useLayoutEffect(() => {
    const el = ref.current
    if (!open || !el) return
    const measure = () => {
      const margin = parseFloat(getComputedStyle(el).right) || 0
      onInset(narrow ? { right: 0, bottom: el.offsetHeight } : { right: el.offsetWidth + 2 * margin, bottom: 0 })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [open, narrow, onInset])

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          key="panel"
          className={`pv-panel ${className}`.trim()}
          ref={ref}
          initial={narrow ? { opacity: 0, y: 60 } : { opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={narrow ? { opacity: 0, y: 60 } : { opacity: 0, x: 48 }}
          transition={{ type: 'spring', stiffness: 520, damping: 44 }}
          onClick={(e) => e.stopPropagation()}
        >
          {onClose && <button type="button" className="pv-panel-close" aria-label="Close" onClick={onClose}>×</button>}
          <motion.div
            key={contentKey}
            className="pv-panel-body"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {children}
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
