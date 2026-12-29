import { lazy, Suspense } from 'react'
import { Disclosure } from '../../../site/Disclosure.jsx'
import { icons } from './index.js'

const IconCompare = lazy(() => import('./IconCompare.jsx'))

export const IconDirectory = ({ records }) => {
  const ids = new Set(records.map(({ id }) => id))
  const entries = icons.filter(({ uses }) => Object.keys(uses).some((id) => ids.has(id)))
  if (!entries.length) return null
  const count = entries.length
  return (
    <Disclosure className="street-icons street-icons--compare"
      summary={'Compare street icons · ' + count + (count === 1 ? ' drawing' : ' drawings')}
      hint="Compare shapes, check shared artwork and download files">
      {() => (
        <Suspense fallback={<p role="status">Loading outlines…</p>}>
          <IconCompare key={entries.map(({ key }) => key).join('/')} entries={entries} />
        </Suspense>
      )}
    </Disclosure>
  )
}
