import { useId, useRef, useState } from 'react'
import './salaryDialog.css'

// The native modal keeps focus inside and returns it to the trigger on close.
// Mount long source lists only while the reader is using them.
export const SalaryDialog = ({ title, label = title, className = '', children }) => {
  const dialog = useRef(null)
  const heading = useId()
  const [open, setOpen] = useState(false)
  const close = () => dialog.current.close()
  return (
    <div className={`salary-dialog ${className}`}>
      <button type="button" className="button" aria-haspopup="dialog" onClick={() => {
        setOpen(true)
        dialog.current.showModal()
      }}>{label}</button>
      <dialog ref={dialog} aria-labelledby={heading} onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === dialog.current) close() }}>
        <div className="salary-dialog__panel">
          <header>
            <h3 id={heading}>{title}</h3>
            <button className="button button--ghost" type="button" onClick={close} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <div className="salary-dialog__body" tabIndex={0}>{open && (typeof children === 'function' ? children(close) : children)}</div>
        </div>
      </dialog>
    </div>
  )
}

export const BackIcon = ({ label, onClick }) => (
  <button className="button salary-back" type="button" onClick={onClick} aria-label={label} title={label}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 12H4m7-7-7 7 7 7" />
    </svg>
  </button>
)
