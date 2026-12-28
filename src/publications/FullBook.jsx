// A book filling the window: the same 3D model as its record page, at the largest size the screen
// allows. Opened by selecting a book that is already off the shelf, or the model on its page.
// Where a book is held in several printings, they are switched here without closing the view.

import { Suspense, lazy, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { datesInText } from '../site/dates.js'
import { useSiteTheme } from '../site/useTheme.js'
import { surfacesOf } from './catalogue.js'
import { Printings } from './Printings.jsx'

const BookStage = lazy(() => import('./BookStage.jsx'))

/**
 * @param {object} props
 * @param {object} props.record        The printing to open on.
 * @param {object} [props.surfaces]    Its surfaces as chosen on its page; its primary artwork otherwise.
 * @param {object[]} [props.printings] Every printing that can be switched to, this one included.
 * @param {(id: string) => void} props.onClose  Given the printing last shown.
 */
export const FullBook = ({ record, surfaces: chosen, printings = [record], onClose }) => {
  const theme = useSiteTheme()
  const dialog = useRef(null)
  const heading = useId()
  const [shown, setShown] = useState(record)
  const surfaces = useMemo(() => (shown === record && chosen) || surfacesOf(shown), [shown, record, chosen])
  useLayoutEffect(() => { dialog.current.showModal() }, [])
  return (
    <dialog ref={dialog} className="pub-full" aria-labelledby={heading} onClose={() => onClose(shown.id)}>
      <div className="pub-full__panel">
        <header className="pub-full__bar">
          <h3 id={heading}>{shown.title}{shown.edition && <span className="pub__small">{datesInText(shown.edition)}</span>}</h3>
          <button type="button" className="pub-full__close" aria-label="Close full screen" title="Close full screen" onClick={() => dialog.current.close()}>×</button>
        </header>
        <Suspense fallback={<div className="pub-stage"><div className="pub-stage__frame"><p className="pub-stage__status" role="status">Loading the 3D view…</p></div></div>}>
          <BookStage record={shown} surfaces={surfaces} theme={theme.name} />
        </Suspense>
        <Printings printings={printings} current={shown} onChoose={(id) => setShown(printings.find((item) => item.id === id))} />
      </div>
    </dialog>
  )
}
