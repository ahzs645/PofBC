// One road or street sign: drawn large by sheetmetalsigns, with whatever wording it leaves to be filled
// in, how closely the drawing matches its source, and what in it is not the original's. In the licence
// plate page's frame (plates.css).

import { useCallback, useEffect, useMemo, useState } from 'react'
import { rasteriseBlob } from '../../vendor/brandkit/src/export/render.js'
import { downloadBlob } from '../export/download.js'
import { datesInText } from '../site/dates.js'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { OptionsMenu } from '../site/ui/OptionsMenu.jsx'
import { Select } from '../site/ui/Select.jsx'
import { embedFonts, showFonts } from './signFonts.js'

/** The longer side of a saved PNG, in pixels. */
const PNG_EDGE = 2400

const percent = (share) => `${Math.round(share * 100)}%`
const EVIDENCE = { drawing: 'a published drawing', photograph: 'photographs', text: 'a written specification' }

/** The sign as an SVG, or why these words cannot be set. */
const attempt = (record, values) => {
  if (record.kind === 'street' && !String(values.name ?? '').trim()) return { problem: 'Type a street name.' }
  try {
    return { svg: record.draw(values), fonts: record.fonts(values), size: record.size(values) }
  } catch {
    return { problem: 'This sign’s lettering has no shape for one of those characters. Try plain letters and figures.' }
  }
}

const About = ({ record }) => (
  <>
    {record.description && <p>{datesInText(record.description)}</p>}
    {record.kind === 'sign' ? (
      <>
        <h3>This drawing</h3>
        <p>
          Redrawn, not copied. Sizes, borders, colours, wording and plain shapes were measured from the ministry’s catalogue. The
          lettering is Highway Gothic, or our own alphabet where the ministry uses Clearview, a licensed typeface.
        </p>
        {record.standIns.length > 0 && (
          <>
            <h3>Pictograms</h3>
            <p>These stand in for the ministry’s own, which are not copied here, so they differ from the real sign:</p>
            <ul>{record.standIns.map(({ name, from }) => <li key={name}>{name}: {from}</li>)}</ul>
          </>
        )}
      </>
    ) : (
      <>
        <h3>This drawing</h3>
        <p>Redrawn from {EVIDENCE[record.evidence]}{record.observed?.length ? ` (${record.observed.join(', ')})` : ''}. {datesInText(record.limitations)}</p>
      </>
    )}
    {record.match && (
      <>
        <h3>Overlap</h3>
        <p>
          The drawing was laid over its source. {percent(record.match.overlap)} is the ink the two share, of all the ink in either, with nothing
          moved to fit.{record.match.letters ? ` Letter by letter, each moved onto its counterpart, it is ${percent(record.match.letters)}.` : ''} Thin
          lettering and stand-in pictograms score low even where the sign reads the same.
        </p>
      </>
    )}
    <h3>Use</h3>
    <p>
      The designs belong to those who put up the signs. This is a picture for reference, not a pattern for making a sign for a road.
    </p>
  </>
)

/**
 * @param {object} props
 * @param {object} props.record  The sign (catalogue.js).
 * @param {object} props.group   Its section or family ({ id, label }).
 * @param {{ index: number, count: number }} props.position  Where it sits in its group.
 * @param {object|null} props.previous
 * @param {object|null} props.next
 * @param {(record: object) => void} props.onOpen
 * @param {() => void} props.onClose
 */
export const SignViewer = ({ record, group, position, previous, next, onOpen, onClose }) => {
  const [values, setValues] = useState(record.example)
  const [status, setStatus] = useState(null)
  const drawn = useMemo(() => attempt(record, values), [record, values])
  // While the words cannot be set, the sign keeps the last ones that could.
  const [last, setLast] = useState(drawn)
  if (drawn.svg && drawn !== last) setLast(drawn)
  const { svg, fonts, size } = drawn.svg ? drawn : last

  useEffect(() => { showFonts(fonts) }, [fonts])

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.target.closest?.('input, select, textarea, dialog, .ui-options') || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && previous) onOpen(previous)
      else if (event.key === 'ArrowRight' && next) onOpen(next)
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [onClose, onOpen, previous, next])

  const save = useCallback(async (kind) => {
    setStatus({ busy: true, text: `Preparing the ${kind.toUpperCase()}…` })
    try {
      const file = await embedFonts(svg, fonts)
      const blob = kind === 'svg'
        ? new Blob([file], { type: 'image/svg+xml' })
        : await rasteriseBlob(file, PNG_EDGE * Math.min(1, size.width / size.height))
      downloadBlob(blob, `${record.id.replace(/[^\w-]+/g, '-').replace(/-$/, '')}.${kind}`)
      setStatus(null)
    } catch (error) {
      console.error(error)
      setStatus({ text: error instanceof Error ? error.message : 'The export failed.' })
    }
  }, [svg, fonts, size, record])

  const blocked = Boolean(drawn.problem || status?.busy)
  const example = record.examples?.findIndex((one) => Object.keys({ ...one, ...values }).every((key) => one[key] === values[key])) ?? -1

  return (
    <section className="plate road-sign" aria-label={record.name}>
      <div className="plate__bar">
        <Breadcrumbs label="Road signs" steps={[{ label: 'All signs', onClick: onClose }, { label: group.label }, { label: record.name }]}
          after={<span className="patch__position">{position.index + 1} of {position.count}</span>} />
        <span className="plate__steps">
          <button type="button" className="button" disabled={!previous} onClick={() => onOpen(previous)} title={previous?.name} aria-label="Previous">
            <span aria-hidden="true">‹</span><span className="plate__step-label"> Previous</span>
          </button>
          <button type="button" className="button" disabled={!next} onClick={() => onOpen(next)} title={next?.name} aria-label="Next">
            <span className="plate__step-label">Next </span><span aria-hidden="true">›</span>
          </button>
        </span>
      </div>

      <div className="plate__body">
        <div className="plate__stage">
          <div className="plate__stage-inner">
            <div className="plate__shown">
              <div className="plate__tools">
                <OptionsMenu label="Sign options">
                  <div className="field plate__downloads" role="group" aria-label="Download">
                    <span className="field__label">Download</span>
                    <button type="button" className="button" disabled={blocked} onClick={() => save('png')}>PNG</button>
                    <button type="button" className="button" disabled={blocked} onClick={() => save('svg')}>SVG</button>
                    {status && <p className="plate__note" role="status">{status.text}</p>}
                  </div>
                </OptionsMenu>
              </div>
              <div className="plate__art-frame">
                <div className="plate__art" role="img" aria-label={`${record.name}, redrawn`} dangerouslySetInnerHTML={{ __html: svg }} />
              </div>
            </div>
          </div>
        </div>

        <aside className="plate__panel">
          <div className="ui-titled">
            <h2>{record.name}</h2>
            <InfoDialog title="About this sign">{() => <About record={record} />}</InfoDialog>
          </div>
          <p className="plate__meta">
            {[record.kind === 'sign' && record.number, group.label, record.kind === 'street' && record.number].filter(Boolean).join(' · ')}
            <span className="plates__status">{record.standIns?.length ? 'Redrawn, stand-in pictograms' : 'Redrawn'}</span>
          </p>
          {record.note && <p className="plate__note">{record.note}</p>}

          {(record.fields.length > 0 || record.examples?.length > 1) && (
            <div className="plate__fields">
              {record.examples?.length > 1 && (
                <div className="plate__field">
                  <label htmlFor="sign-example">Example</label>
                  <Select id="sign-example" value={example < 0 ? '' : String(example)} onChange={(value) => value && setValues(record.examples[Number(value)])}>
                    {example < 0 && <option value="">Your own</option>}
                    {record.examples.map((one, index) => <option key={one.name} value={String(index)}>{one.name}</option>)}
                  </Select>
                </div>
              )}
              {record.fields.map(({ key, label, placeholder, maxLength }) => (
                <div key={key} className="plate__field">
                  <label htmlFor={`sign-field-${key}`}>{label}</label>
                  <span className="plate__input">
                    <input id={`sign-field-${key}`} type="text" value={values[key] ?? ''} placeholder={placeholder} maxLength={maxLength} spellCheck={false} autoComplete="off"
                      onChange={(event) => { const { value } = event.target; setValues((current) => ({ ...current, [key]: value })) }} />
                  </span>
                </div>
              ))}
            </div>
          )}
          {drawn.problem && <p className="plate__invalid" role="alert">{drawn.problem}</p>}

          <dl className="road-sign__facts">
            <div><dt>Size</dt><dd>{size.width} × {size.height} mm</dd></div>
            {record.sizes?.length > 1 && (
              <div><dt>Also made</dt><dd>{record.sizes.slice(1).map(({ code, width, height }) => <span key={code}>{width} × {height} mm ({code})</span>)}</dd></div>
            )}
            {record.match && <div><dt>Overlap</dt><dd>{percent(record.match.overlap)} of the ink matches the source</dd></div>}
          </dl>

          <div>
            <h3>{record.sources.length > 1 ? 'Sources' : 'Source'}</h3>
            <ul className="road-sign__sources">
              {record.sources.map(({ title, url }) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{datesInText(title)}</a></li>)}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
