// Pieces the light Laws pages share: rows of laws, the disclosure button and the heading a page opens on.
import { useCallback, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { areas, count } from './lawIndex.js'
import { lawLink } from './links.js'

/**
 * The heading a page opens on. After a link inside this view (LawsView.jsx) the link is gone and the
 * focus with it, so the keyboard and a screen reader carry on from here.
 */
export const LawHeading = ({ children, level: Level = 'h2', ...rest }) => {
  const heading = useCallback((node) => {
    if (node?.closest('.laws')?.dataset.moved && (!document.activeElement || document.activeElement === document.body)) node.focus({ preventScroll: true })
  }, [])
  return <Level ref={heading} tabIndex={-1} {...rest}>{children}</Level>
}

export const actNote = (act) => [areas[act.area].name, count(act.sections, 'section'), act.regs > 0 && count(act.regs, 'regulation')].filter(Boolean).join(' · ')

export const LawRow = ({ to, title, note, children }) => <li className="law-line">
  <SiteLink to={to}><span>{title}</span>{note && <small>{note}</small>}</SiteLink>
  {children}
</li>
export const ActRow = ({ act, note = actNote(act) }) => <LawRow to={lawLink(act.key)} title={act.title} note={note} />

/** The first few of a list, and a button for the rest. */
export const Few = ({ items, first = 8, noun, className = 'law-lines', as: List = 'ul', children, ...rest }) => {
  const [open, setOpen] = useState(false)
  const shown = open || items.length <= first + 2 ? items : items.slice(0, first)
  return <>
    <List className={className} {...rest}>{shown.map(children)}</List>
    {shown.length < items.length && <p className="law-rest"><button type="button" className="button button--ghost" onClick={(event) => {
      const list = event.currentTarget.parentElement.previousElementSibling
      setOpen(true)
      requestAnimationFrame(() => list?.children[first]?.querySelector('a, button')?.focus({ preventScroll: true }))
    }}>Show all {items.length} {noun}</button></p>}
  </>
}
