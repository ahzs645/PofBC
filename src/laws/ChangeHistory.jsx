import { useEffect, useRef } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { byKey } from './laws.js'
import { recordKind } from './directory.js'
import { affectedLaw, changeCaption, indexesFor, nearbyChanges, rowId } from './historyLinks.js'
import { Supplement } from './Publisher.jsx'

function Section({ label, expanded, children }) {
  return expanded ? <section className="law-block">
    <h4>{label}</h4>
    {children}
  </section> : <Supplement label={label}>{children}</Supplement>
}

function ChangeList({ law, table, selected }) {
  const { number, context, heading, rows, note } = table
  const label = changeCaption(table)
  const header = rows[0][2] === 'header' ? rows[0] : null
  const current = selected === rowId(law.key, number)
  const open = current || rows.some((_, i) => selected === rowId(law.key, number, i + 1))
  return <Section label={label} expanded={open}>
    <div className="law-index" data-index-entry={current || undefined} tabIndex={current ? -1 : undefined}>
      {context && heading && context !== heading && <p className="law-note">{context}</p>}
      <p className="law-note">{note}</p>
      <table aria-label={label}>
        <thead>
          <tr>
            <th scope="col">{header?.[0] || 'Section'}</th>
            <th scope="col">{header?.[1][0][0] || 'Affected law'}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([section, names, type], i) => {
            if (type === 'header') return null
            const id = rowId(law.key, number, i + 1)
            if (type === 'subheading') return <tr key={id}><th colSpan={2}>{names[0][0]}</th></tr>
            // Keep blank section cells and multiple titles on one printed row.
            const active = id === selected
            return <tr key={id} data-index-entry={active || undefined} tabIndex={active ? -1 : undefined}>
              <td>{section}</td>
              <td>{names.map(([caption, key, site]) =>
                <div key={caption}>{key ?
                  <SiteLink to={affectedLaw(law.key, number, i + 1, key, site)}>{caption}</SiteLink> : caption}
                </div>)}
              </td>
            </tr>
          })}
        </tbody>
      </table>
    </div>
  </Section>
}

function Mentions({ mentions, selected }) {
  if (!mentions.length) return null
  const label = 'Changes listed by other Acts'
  const open = mentions.some(row => row.id === selected)
  return <Section expanded={open} label={label + ' (' + mentions.length + ')'}>
    <ul className="law-list">
      {mentions.map(({ key, id, to, section, name, table }) => {
        const law = byKey.get(key)
        const active = id === selected
        return <li key={id} data-index-entry={active || undefined} tabIndex={active ? -1 : undefined}>
          <SiteLink to={to}>{law.title}{section && ' · ' + (/[–,-]/.test(section) ? 'ss. ' : 's. ') + section}</SiteLink>
          <span className="law-note">{recordKind(law)} · {table.heading || 'Changes'}</span>
          {active && <span>Listed as “{name}”</span>}
        </li>
      })}
    </ul>
  </Section>
}
export function ChangeHistory({ law, selected }) {
  const { lists, mentions } = indexesFor(law.key)
  const container = useRef(null)
  useEffect(() => {
    if (!selected) return
    const entry = container.current?.querySelector('[data-index-entry]')
    if (!entry) return
    const frame = requestAnimationFrame(() => {
      entry.focus({ preventScroll: true })
      entry.scrollIntoView({ block: entry.tagName === 'DIV' ? 'start' : 'center', inline: 'nearest' })
    })
    return () => cancelAnimationFrame(frame)
  }, [law.key, selected])
  if (!lists.length && !mentions.length) return null
  return <section className="law-block law-history" ref={container}>
    <h3>Index of changes</h3>
    <p className="law-note">These lists identify the laws named in a change. They don’t say whether or when it took effect.</p>
    {lists.map(table => <ChangeList key={table.number} law={law} table={table} selected={selected} />)}
    <Mentions mentions={mentions} selected={selected} />
  </section>
}

export function ChangesNearby({ law, site }) {
  const { lists, schedules } = nearbyChanges(law.key, site)
  if (!lists.length && !schedules.length) return null
  return <section className="law-block">
    <h3>Index of changes</h3>
    <ul className="law-list">
      {lists.map(({ to, table }) => <li key={table.number}>
        <SiteLink to={to}>{changeCaption(table)}</SiteLink>
      </li>)}
      {schedules.map(({ id, to, section }) => <li key={id}>
        <SiteLink to={to}>Where section {section} names this schedule</SiteLink>
      </li>)}
    </ul>
  </section>
}
