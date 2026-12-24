// Sources, credits, methods and caveats behind an "i" beside the heading they belong to: there when
// they are wanted, and not a page of prose under every record until then.
//
//   <h2>1917 · tin</h2> <InfoDialog title="About this plate">…</InfoDialog>
//
// What a reader needs before using what is on screen (a warning, an error, what a number leaves out
// in a few words) stays on the page; this is for the rest. A native modal: it keeps the focus inside,
// closes on Escape, on its × and on a press outside, and gives the focus back to the "i".

import { useId, useRef, useState } from 'react'
import './ui.css'

export const InfoIcon = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
    <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 9.2v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="10" cy="6.2" r="1.1" fill="currentColor" />
  </svg>
)

/**
 * @param {object} props
 * @param {string} props.title The dialog's heading, and what the button is called: "About this plate".
 * @param {string} [props.label] Words shown beside the "i", where nothing next to it says what it is about.
 * @param {string} [props.className] For the button.
 * @param {import('react').ReactNode | (() => import('react').ReactNode)} props.children Built only while open.
 */
export const InfoDialog = ({ title, label, className, children }) => {
  const dialog = useRef(null)
  const heading = useId()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className={['ui-info', label && 'ui-info--labelled', className].filter(Boolean).join(' ')}
        aria-haspopup="dialog"
        aria-label={label ? undefined : title}
        title={label ? undefined : title}
        onClick={() => { setOpen(true); dialog.current.showModal() }}
      >
        <InfoIcon />{label}
      </button>
      <dialog
        ref={dialog}
        className="ui-dialog"
        aria-labelledby={heading}
        onClose={() => setOpen(false)}
        // Escape closes the dialog and the arrows scroll it; the page's own shortcuts wait.
        onKeyDown={(event) => event.stopPropagation()}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close() }}
      >
        <div className="ui-dialog__panel">
          <header className="ui-dialog__head">
            <h2 id={heading}>{title}</h2>
            <button type="button" className="ui-info" aria-label="Close" onClick={() => dialog.current.close()}>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <div className="ui-dialog__body">{open && (typeof children === 'function' ? children() : children)}</div>
        </div>
      </dialog>
    </>
  )
}
