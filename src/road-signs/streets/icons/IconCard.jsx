import { useState } from 'react'
import { rasteriseBlob } from '../../../../vendor/brandkit/src/export/render.js'
import { downloadBlob } from '../../../export/download.js'
import { datesInText } from '../../../site/dates.js'
import { Disclosure } from '../../../site/Disclosure.jsx'
import { searchFor } from '../../../site/navigation.jsx'
import { STREET_SIGNS } from '../../catalogue.js'
import { STREET_NAMES } from '../../place.js'
import { drawnIcons, iconByKey } from './index.js'
import { icon } from './marks.js'

const roleText = {
  sign: 'Sign detail', comparison: 'Supporting artwork', extraction: 'Original drawing', fragment: 'Unidentified detail'
}
const surfaces = {
  train: '#edb51e', baskets: '#edb51e',
  duncan: '#fafafa', cowichan: '#fff', 'langford-black': '#fafafa', 'view-royal': '#fff', langford: '#fff',
  sooke: '#fff', douglas: '#e3e8e8', rotary: '#f1b64d', ona: '#465d5b', musqueam: '#803f27',
  'raven-left': '#16af7d', 'raven-right': '#16af7d', 'fan-tan': '#a33627', downtown: '#15181c'
}

export const Evidence = ({ check }) => {
  const { source, role, quality, iou, locator } = check
  return (
    <li>
      <strong>{iou.toFixed(1)}% with SVG</strong> · {roleText[role]} · {quality} clarity
      <p>{datesInText(locator)}</p>
      <a href={source.url} target="_blank" rel="noreferrer">{datesInText(source.title)}</a>
      {source.credit && <span> · {source.credit} · <a href={source.licenceUrl} target="_blank" rel="noreferrer">{source.licence}</a></span>}
    </li>
  )
}

const Uses = ({ entry }) => {
  const links = Object.entries(entry.uses).map(([id, numbers]) => {
    const sign = STREET_SIGNS.find((record) => record.id === id)
    const target = { view: 'road-signs', section: STREET_NAMES, street: id, example: numbers[0] }
    return (
      <a key={id} href={searchFor(target)}>
        {datesInText(sign.name)}{numbers.length > 1 ? ' (' + numbers.length + ' examples)' : ''}
      </a>
    )
  })
  return <p className="street-icon__uses">Used in {links.map((link, i) => <span key={link.key}>{i > 0 && ' · '}{link}</span>)}</p>
}

export const IconPicture = ({ name }) => {
  const { box, body } = icon(name)
  return (
    <svg className="street-icon__picture" style={{ background: surfaces[name] ?? '#203a48' }}
      aria-hidden="true" viewBox={box.join(' ')} dangerouslySetInnerHTML={{ __html: body }} />
  )
}

const SaveIcon = ({ entry }) => {
  const [status, setStatus] = useState(null)
  const save = async (kind) => {
    setStatus({ busy: true })
    try {
      const { svg, box: [, , w, h] } = icon(entry.key)
      const file = kind === 'svg'
        ? new Blob([svg], { type: 'image/svg+xml' })
        : await rasteriseBlob(svg, 2400 * Math.min(1, w / h))
      downloadBlob(file, 'street-icon-' + entry.key + '.' + kind)
      setStatus(null)
    } catch (error) {
      setStatus({ error: error instanceof Error ? error.message : 'The icon export failed.' })
    }
  }
  return (
    <div className="street-icon__files" role="group" aria-label={'Download ' + entry.title}>
      {['svg', 'png'].map((kind) => (
        <button type="button" className="button" key={kind} disabled={status?.busy}
          onClick={() => save(kind)}>{kind.toUpperCase()}</button>
      ))}
      {status && <span role="status">{status.busy ? 'Preparing…' : status.error}</span>}
    </div>
  )
}

export const reading = 'The percentage measures shared area out of all the ink in either shape. Each outline is centred and scaled by its longer side. A similar outline can hide different colours, lettering or symbols. Reuse here does not establish a common supplier.'

export const IconCard = ({ entry, sign }) => {
  const { key, title, note, method, origin, checks } = entry
  const local = checks.filter((item) => item.sign === sign)
  const shown = local.length ? local : checks
  return (
    <article className="street-icon">
      <div className="street-icon__head">
        <IconPicture name={key} />
        <div>
          <h4>{title}</h4>
          <span>{method}{entry.sheet && ' · ImageGen study ' + entry.sheet}</span>
          <SaveIcon key={key} entry={entry} />
        </div>
      </div>
      <p>{datesInText(note)}</p>
      <Uses entry={entry} />
      <ul className="street-icon__checks">{shown.map((check) => <Evidence key={check.id} check={check} />)}</ul>
      {origin && (
        <p className="street-icon__origin">
          {datesInText(origin.method)}{' '}
          <a href={origin.url} target="_blank" rel="noreferrer">{datesInText(origin.title)}</a>
        </p>
      )}
    </article>
  )
}

export const SignIcons = ({ svg, record }) => {
  const keys = drawnIcons(svg)
  if (!keys.length) return null
  return (
    <Disclosure className="street-icons street-icons--sign"
      summary={keys.length === 1 ? 'Icon on this sign' : 'Icons on this sign · ' + keys.length}
      hint="See sources, overlap and individual downloads">
      {() => (
        <>
          <p>{reading}</p>
          {keys.map((key) => <IconCard key={key} entry={iconByKey.get(key)} sign={record.id} />)}
        </>
      )}
    </Disclosure>
  )
}
