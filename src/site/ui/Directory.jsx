// The parts every page that lists records is made of: the toolbar of layout switch, search and
// filters, the line that counts the results, "show more" for a list too long to draw at once, and
// "show all" for a long group on a page of groups.
// The directories (schools, parties, police, fire departments, airports, flags, careers) and the
// shelves (posters, signs, pins, patches, plates, publications) all use these, so a change here
// changes all of them. The order in the toolbar is always the same: switch (Segmented.jsx), search,
// filters, then anything of the page's own.

import { forwardRef, useEffect, useId, useRef, useState } from 'react'
import { writeHistory } from '../browserHistory.js'
import { holdScroll } from '../holdScroll.js'
import { previewCount } from './groupPreview.js'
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
// A worker-backed directory can pass the full count and request only the first `limit` rows.
export const useShowMore = (items, total = items.length) => {
  const [limit, setLimit] = useState(() => globalThis.history?.state?.directoryLimit ?? DIRECTORY_PAGE)
  const list = useRef(null)
  const keep = (next) => {
    setLimit(next)
    if (globalThis.history?.state?.directoryLimit !== next && globalThis.location) {
      writeHistory(globalThis.location.href, { replace: true, state: { ...globalThis.history?.state, directoryLimit: next } })
    }
  }
  const focusAt = useRef(null)
  const reset = () => {
    focusAt.current = null
    if (limit !== DIRECTORY_PAGE) keep(DIRECTORY_PAGE)
  }
  const more = () => {
    focusAt.current = limit
    keep(limit + DIRECTORY_PAGE)
  }
  // The keyboard carries on from the first new record, once it has actually arrived.
  useEffect(() => {
    const first = focusAt.current
    if (first === null || first >= items.length) return
    focusAt.current = null
    list.current?.children[first]?.querySelector('a, button')?.focus({ preventScroll: true })
  }, [limit, items.length])
  return { shown: items.slice(0, limit), list, reset, more, total, limit }
}

/** The button under a list that has more to show. `noun` is plural: "departments". */
export const ShowMore = ({ page, noun }) => page.shown.length < page.total && (
  <p className="directory-more">
    <button type="button" className="button button--ghost" onClick={page.more}>Show more {noun}</button>
    <span>{page.shown.length} of {page.total}</span>
  </p>
)

/**
 * Which of a page's long groups are open, by id. Like the length of a list, it is kept with the
 * history entry, so Back from a record finds its group still open. `reveal` opens a group for a
 * record that is not among the few it shows first. A view that adds a history entry for its own
 * index passes `state` with it.
 */
export const useOpenGroups = () => {
  const [open, setOpen] = useState(() => globalThis.history?.state?.directoryOpen ?? [])
  const keep = (next) => {
    setOpen(next)
    if (globalThis.location) writeHistory(globalThis.location.href, { replace: true, state: { ...globalThis.history?.state, directoryOpen: next } })
  }
  const isOpen = (id) => open.includes(id)
  return {
    isOpen,
    state: { directoryOpen: open },
    reveal: (id) => { if (!isOpen(id)) keep([...open, id]) },
    toggle: (id) => keep(isOpen(id) ? open.filter((other) => other !== id) : [...open, id])
  }
}

/**
 * The button under a group with more than it shows first (groupPreview.js). It goes inside the
 * group's own <section>. `name` is the group's, for a screen reader; `noun` is plural: "plates".
 */
export const ShowAll = ({ groups, id, name, noun, shown, total }) => {
  if (previewCount(total) === total) return null
  const open = groups.isOpen(id)
  const words = open ? 'Show fewer' : `Show all ${total} ${noun}`
  const toggle = (event) => {
    const button = event.currentTarget
    const group = button.closest('section')
    const before = new Set(group.querySelectorAll('a'))
    // Closing takes away what is above the button, so the button is held where it was pressed.
    if (open) holdScroll(button)
    groups.toggle(id)
    // The keyboard carries on from the first record just added.
    if (!open) requestAnimationFrame(() => [...group.querySelectorAll('a')].find((link) => !before.has(link))?.focus({ preventScroll: true }))
  }
  return (
    <p className="directory-more">
      <button type="button" className="button button--ghost" aria-label={`${words}, ${name}`} aria-expanded={open} onClick={toggle}>{words}</button>
      {!open && <span>{shown} of {total}</span>}
    </p>
  )
}
