// The parts every page that lists records is made of: the toolbar of layout switch, search and
// filters, the line that counts the results, and "show more" for a list too long to draw at once.
// The directories (schools, parties, police, fire departments, airports, flags, careers) and the
// shelves (posters, signs, pins, patches, plates, publications) all use these, so a change here
// changes all of them. The order in the toolbar is always the same: switch (Segmented.jsx), search,
// filters, then anything of the page's own.

import { forwardRef, useId, useRef, useState } from 'react'
import { writeHistory } from '../browserHistory.js'
import { Select } from './Select.jsx'
import './directory.css'

/** How many records a directory draws before it asks. */
export const DIRECTORY_PAGE = 36

/** The toolbar over a list. `label` says what it finds; a `ref` to it is what holdScroll holds. */
export const DirectoryTools = forwardRef(({ label, className, children }, ref) => (
  <div ref={ref} className={['panel directory-tools', className].filter(Boolean).join(' ')} role="search" aria-label={label}>{children}</div>
))
DirectoryTools.displayName = 'DirectoryTools'

/** `label` is announced; what is seen is the `placeholder`, which says what the search looks in. */
export const DirectorySearch = ({ label, value, onChange, placeholder }) => (
  <input className="directory-tools__search" type="search" aria-label={label} value={value} placeholder={placeholder}
    onChange={(event) => onChange(event.target.value)} />
)

/** A filter: `children` are the <option>s, as a <select> takes them. */
export const DirectoryFilter = ({ label, value, onChange, children, ...rest }) => {
  const id = useId()
  return (
    <label className="directory-tools__filter"><span id={id}>{label}</span>
      <Select aria-labelledby={id} value={value} onChange={onChange} {...rest}>{children}</Select>
    </label>
  )
}

/** The count of what matches, a way to clear the filters while there are any, and what the page adds. */
export const DirectoryStatus = ({ count, onClear, children }) => (
  <div className="directory-status">
    <p role="status">{count}</p>
    {onClear && <button type="button" className="button button--ghost" onClick={onClear}>Clear filters</button>}
    {children}
  </div>
)

/**
 * A long list a page at a time. How far it has been opened is kept with the history entry, so Back
 * from a record returns to a list of the same length. Call `reset` when the filters change.
 */
export const useShowMore = (items) => {
  const [limit, setLimit] = useState(() => globalThis.history?.state?.directoryLimit ?? DIRECTORY_PAGE)
  const list = useRef(null)
  const keep = (next) => {
    setLimit(next)
    if (globalThis.history?.state?.directoryLimit !== next && globalThis.location) {
      writeHistory(globalThis.location.href, { replace: true, state: { ...globalThis.history?.state, directoryLimit: next } })
    }
  }
  const reset = () => { if (limit !== DIRECTORY_PAGE) keep(DIRECTORY_PAGE) }
  const more = () => {
    const first = limit
    keep(limit + DIRECTORY_PAGE)
    // The keyboard carries on from the first record just added.
    requestAnimationFrame(() => list.current?.children[first]?.querySelector('a, button')?.focus({ preventScroll: true }))
  }
  return { shown: items.slice(0, limit), list, reset, more, total: items.length }
}

/** The button under a list that has more to show. `noun` is plural: "departments". */
export const ShowMore = ({ page, noun }) => page.shown.length < page.total && (
  <p className="directory-more">
    <button type="button" className="button button--ghost" onClick={page.more}>Show more {noun}</button>
    <span>{page.shown.length} of {page.total}</span>
  </p>
)
