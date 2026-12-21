// A body's relationships that are not accountability (bodyLinks.js): who holds its vote and its
// other shares, who regulates it, who it contracts with, whose assets it runs; and the relations the
// diagram never draws, such as board appointments and funding. Each with its terms, its dates and
// the evidence for it, the way the Evidence card lists a claim.

import { datesInText } from '../site/dates.js'
import { useState } from 'react'
import { EVIDENCE_KINDS } from './bodyLinks.js'
import { SourceLink, plainLocator } from './AtlasCards.jsx'

/** When a link holds, in words: a period, a period seen only so far, or the years it was seen. */
const when = (link) => {
  if (link.start) {
    const from = `from ${link.start}`
    if (link.end) return `${from} to ${link.end}`
    return link.lastSeen ? `${from}; last shown ${link.lastSeen}, its end not traced` : from
  }
  return `seen ${link.observed.join(' and ')} only; not shown for the years between`
}

const Evidence = ({ items }) => (
  <ul className="gov-links-card__evidence">
    {items.map((item, index) => (
      <li key={index} className={item.kind === 'proposal' ? 'gov-links-card__proposal' : undefined}>
        <span className="gov-muted">{EVIDENCE_KINDS[item.kind] ?? 'Source'}{item.observedOn ? `, as at ${item.observedOn}` : ''}: </span>
        <SourceLink source={item.source} />
        {item.locator && <span className="gov-muted"> · {plainLocator(item.locator)}</span>}
        {item.quote && <q className="gov-links-card__quote">{item.quote}</q>}
        {item.note && <span className="gov-muted"> {datesInText(item.note)}</span>}
      </li>
    ))}
  </ul>
)

const Link = ({ link, onSelect }) => {
  const [open, setOpen] = useState(false)
  return (
    <li className="gov-links-card__item">
      <p className="gov-links-card__claim">
        <span>{link.asProvince ? 'As the Province: ' : ''}{link.label} </span>
        {link.other.drawn && link.other.id
          ? <button type="button" className="gov-link-button" onClick={() => onSelect(link.other.id)}>{link.other.name}</button>
          : <strong>{link.other.name}</strong>}
        <span className="gov-muted"> · {datesInText(link.years)}{link.drawnAs ? '' : ' · listed, not drawn'}</span>
      </p>
      {link.terms && <p className="gov-links-card__terms">{link.terms}</p>}
      <button type="button" className="gov-show-more" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? 'Hide evidence' : `Evidence (${link.evidence.length})`}
      </button>
      {open && (
        <>
          <p className="gov-muted">
            {when(link)}
            {link.startMeaning ? `. The start is ${link.startMeaning}` : ''}
            {link.endMeaning ? `. The end is ${link.endMeaning}` : ''}.
            {link.note ? ` ${link.note}` : ''}
          </p>
          <Evidence items={link.evidence} />
        </>
      )}
    </li>
  )
}

/**
 * @param {{node: object, year: number, onSelect: (id: string) => void}} props
 */
export const BodyLinksCard = ({ node, year, onSelect }) => {
  const [others, setOthers] = useState(false)
  const links = node.links ?? []
  if (!links.length) return null
  const standing = links.filter((link) => link.standing)
  const elsewhere = links.filter((link) => !link.standing)
  return (
    <section className="gov-card gov-links-card">
      <h2 className="gov-card__heading">Control and relationships <span className="gov-muted">{standing.length} in {year}</span></h2>
      <p className="gov-muted">
        Who holds its vote and its shares, who regulates it, who it contracts with, who appoints its
        board and who pays for it. None of these is a line of accountability.
      </p>
      {standing.length > 0
        ? <ul className="gov-links-card__list">{standing.map((link) => <Link key={link.id} link={link} onSelect={onSelect} />)}</ul>
        : <p className="gov-muted">No relationship recorded here holds in {year}.</p>}
      {elsewhere.length > 0 && (
        <>
          <button type="button" className="gov-show-more" aria-expanded={others} onClick={() => setOthers((value) => !value)}>
            {others ? 'Hide other years' : `At other times (${elsewhere.length})`}
          </button>
          {others && <ul className="gov-links-card__list">{elsewhere.map((link) => <Link key={link.id} link={link} onSelect={onSelect} />)}</ul>}
        </>
      )}
    </section>
  )
}
