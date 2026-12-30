// One road or street sign: drawn large by sheetmetalsigns, with whatever wording it leaves to be filled
// in, how closely the drawing matches its source, and what in it is not the original's. In the licence
// plate page's frame (plates.css).

import { useCallback, useEffect, useMemo, useState } from 'react'
import { rasteriseBlob } from '../../vendor/brandkit/src/export/render.js'
import { downloadBlob } from '../export/download.js'
import { datesInText, formatDate } from '../site/dates.js'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { OptionsMenu } from '../site/ui/OptionsMenu.jsx'
import { Select } from '../site/ui/Select.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { useArtwork } from './useArtwork.js'
import { RelatedSigns } from './RoadHistory.jsx'
import { Difference, MarkScores, percent } from './Overlap.jsx'
import { embedFonts, showFonts } from './signFonts.js'
import { SignIcons } from './streets/icons/IconCard.jsx'

/** The longer side of a saved PNG, in pixels. */
const PNG_EDGE = 2400

const DISPLAY = [{ value: 'sign', label: 'Sign' }, { value: 'overlap', label: 'Overlap' }]
const MARU_FACES = [{ value: 'installed', label: 'Installed' }, { value: 'city', label: 'City drawing' }]

const treatment = (record) => {
  if (record.year) return record.native ? 'Archive vector' : 'Historical reconstruction'
  if (record.kind === 'street') return 'Street sign'
  if (record.method === 'trace') return 'Earlier tracing'
  return record.method === 'vector' ? 'Catalogue vector' : 'Vector reconstruction'
}
const EVIDENCE = { drawing: 'Published drawing', photograph: 'Photographic evidence', text: 'Written specification' }

/** The sign as an SVG, or why these words cannot be set. */
const attempt = (record, values, renderer) => {
  if (record.kind === 'street' && !String(values.name ?? '').trim()) return { problem: 'Type a street name.' }
  try {
    const wording = record.fields.map(({ key }) => values[key]).filter((value) => String(value ?? '').trim()).join(', ')
    return { svg: renderer.draw(values), fonts: renderer.fonts(values), size: renderer.size(values), wording }
  } catch {
    return { problem: 'This sign’s lettering has no shape for one of those characters. Try plain letters and figures.' }
  }
}

// Never report the previous drawing’s measurements as a score for a new one.
const hasComparison = record => record.match && (!record.method || record.match.method === record.method)
const About = ({ record }) => (
  <>
    {record.description && <p>{datesInText(record.description)}</p>}
    {record.kind === 'sign' && <h3>This drawing</h3>}
    {record.year ? (
      <p>{record.native ? 'The paths and colours come from the printed manual.' : 'The shapes and letters were reconstructed from the archive illustrations. Line weights and colours are approximate.'} A manual shows the design in print. It cannot establish when crews installed it.</p>
    ) : record.kind === 'sign' ? (
      <p>
        {record.method === 'trace'
          ? 'This example still uses the earlier traced illustration. A new drawing is pending.'
          : record.method === 'vector'
          ? 'This drawing preserves the outlines of the ministry’s vector artwork.'
          : 'This sign was rebuilt from the catalogue illustration using shaped panels, symbols and outlined lettering. Type, colour and fine details may differ from the printed example.'}
        {record.fields.length > 0 && ' Custom wording uses the sign library’s matching alphabet. The blank fields restore the printed example.'}
      </p>
    ) : (
      <>
        <h3>Reading the evidence</h3>
        <p>
          {record.evidence === 'photograph'
            ? 'Photographs show the sign at a particular place and time. They seldom establish exact dimensions, the adoption date or the extent of use.'
            : 'A drawing or specification records what was proposed or required. Individual installations can differ.'}
        </p>
        <p>{datesInText(record.limitations)}</p>
        <p>Changing the text sets your words in this layout. It does not verify a name or translate it.</p>
      </>
    )}
    {hasComparison(record) && (
      <>
        <h3>Overlap</h3>
        <p>
          The reference example shares {percent(record.match.overlap)} of the ink in either image.
          {record.match.file && ' Both drawings use the same crop at 200 dpi. The score counts ink of the same colour at the same position. Printing outlines and antialiasing can lower it.'}
          {record.match.letters ? ` After aligning individual letters, the shape match is ${percent(record.match.letters)}.` : ''}
          {record.fields.length > 0 && ' The score applies to the measured example only.'}
        </p>
      </>
    )}
    <h3>Use</h3>
    <p>
      These drawings are for reference. Use the ministry’s current specifications for signs on a road.
    </p>
  </>
)

/**
 * @param {object} props
 * @param {object} props.record  The sign (catalogue.js).
 * @param {object} props.initialExample  The example named by the address or matched by the search.
 * @param {boolean} props.initialMeasured  Show the separate original sample used for whole-sign measurements.
 * @param {(example: object|'measured') => void} props.onExample
 * @param {object} props.group   Its section or family ({ id, label }).
 * @param {{ index: number, count: number }} props.position  Where it sits in its group.
 * @param {object|null} props.previous
 * @param {object|null} props.next
 * @param {(record: object) => void} props.onOpen
 * @param {() => void} props.onClose
 */
export const SignViewer = (props) => {
  const { ready, failed } = useArtwork(props.record)
  if (failed) return <p role="alert">This sign could not load. <button className="button" onClick={props.onClose}>All signs</button></p>
  return ready ? <LoadedSign {...props} /> : <p role="status">Loading sign…</p>
}

function LoadedSign({ record, initialExample, initialMeasured, onExample, group, position, previous, next, onOpen, onClose }) {
  const [display, setDisplay] = useState('sign')
  const [area, setArea] = useState(null)
  const [showSample, setShowSample] = useState(initialMeasured)
  const [values, setValues] = useState(initialMeasured ? record.match.sample : initialExample)
  const chooseExample = (value) => {
    const sample = value === 'measured'
    const example = sample ? record.match.sample : record.examples[Number(value)]
    if (!value || !example) return
    setShowSample(sample)
    setValues(example)
    onExample(sample ? 'measured' : example)
  }
  const restoreMeasured = () => {
    if (record.kind === 'sign') setValues(record.example)
    else chooseExample(record.extraSample ? 'measured' : String(record.examples.findIndex(record.fitsSample)))
  }
  const [status, setStatus] = useState(null)
  const renderer = showSample ? record.match.renderer : record
  const isMaru = record.id === 'vancouver-maru' || record.id === 'vancouver-maru-passengers'
  const [face, setFace] = useState('installed')
  const published = isMaru && face === 'city'
  const drawn = useMemo(() => attempt(record, published ? { ...values, published } : values, renderer), [record, values, renderer, published])
  // While the words cannot be set, the sign keeps the last ones that could.
  const [last, setLast] = useState(drawn)
  if (drawn.svg && drawn !== last) setLast(drawn)
  const { svg, fonts, size, wording } = drawn.svg ? drawn : last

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
      downloadBlob(blob, `${record.id.replace(/[^\w-]+/g, '-').replace(/-$/, '')}${published ? '-city' : ''}.${kind}`)
      setStatus(null)
    } catch (error) {
      console.error(error)
      setStatus({ text: error instanceof Error ? error.message : 'The export failed.' })
    }
  }, [svg, fonts, size, record, published])

  const measured = record.kind === 'street' ? showSample || (!record.extraSample && record.fitsSample?.(values)) : record.fields.every(field => {
    const value = String(values[field.key] ?? '').trim()
    return !value || value === field.placeholder
  })
  const difference = display === 'overlap' && measured
  const blocked = Boolean(drawn.problem || status?.busy)
  const hasChoices = record.extraSample || record.examples?.length > 1
  const example = record.examples?.findIndex((one) => record.fields.every(({ key }) => String(one[key] ?? '') === String(values[key] ?? ''))) ?? -1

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
                {hasComparison(record) && record.match.file && measured && <Segmented compact ariaLabel="Show sign or overlap" options={DISPLAY} value={display} onChange={value => { setArea(null); setDisplay(value) }} />}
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
                {difference ? <Difference record={record} active={area} onSelect={setArea} /> :
                  <div className="plate__art" role="img" aria-label={[record.name, wording].filter(Boolean).join(', ')} dangerouslySetInnerHTML={{ __html: svg }} />}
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
            <span className="plates__status">{treatment(record)}</span>
          </p>
          {record.description && <p className={record.year ? 'plate__note' : 'road-sign__description'}>{datesInText(record.description)}</p>}
          {record.note && <p className="plate__note">{record.note}</p>}

          {(record.fields.length > 0 || hasChoices) && (
            <div className="plate__fields">
              {isMaru && <div className="plate__field">
                <Segmented compact ariaLabel="Artwork orientation" options={MARU_FACES} value={face} onChange={setFace} />
                <p className="plate__note">The illustration and waves face opposite ways in the installation photos and the City drawing. The lettering reads the same way in both.</p>
              </div>}
              {hasChoices && (
                <div className="plate__field">
                  <label htmlFor="sign-example">Example</label>
                  <Select id="sign-example" value={showSample ? 'measured' : example < 0 ? '' : String(example)} onChange={chooseExample}>
                    {!showSample && example < 0 && <option value="">Your own</option>}
                    {record.examples.map((one, index) => <option key={index} value={String(index)}>{[one.name, one.district, one.name2].filter(Boolean).join(' · ')}</option>)}
                    {record.extraSample && <option value="measured">Measured example · {record.match.sample.name}</option>}
                  </Select>
                </div>
              )}
              {record.fields.map(({ key, label, placeholder, maxLength }) => (
                <div key={key} className="plate__field">
                  <label htmlFor={`sign-field-${key}`}>{label}</label>
                  <span className="plate__input">
                    <input id={`sign-field-${key}`} type="text" value={values[key] ?? ''} placeholder={placeholder} maxLength={maxLength} spellCheck={false} autoComplete="off"
                      onChange={(event) => {
                        const { value } = event.target
                        if (showSample) {
                          setShowSample(false)
                          onExample(initialExample)
                        }
                        setValues((current) => ({ ...current, [key]: value }))
                      }} />
                  </span>
                </div>
              ))}
            </div>
          )}
          {drawn.problem && <p className="plate__invalid" role="alert">{drawn.problem}</p>}

          {(record.measured !== false || record.match) && <dl className="road-sign__facts">
            {record.measured !== false && <div><dt>{record.kind === 'street' ? 'Drawing size' : 'Size'}</dt><dd>{size.width} × {size.height} mm</dd></div>}
            {record.evidence && <div><dt>Based on</dt><dd>{EVIDENCE[record.evidence]}{record.observed?.length ? ` (${record.observed.map((year) => formatDate(year)).join(', ')})` : ''}</dd></div>}
            {record.sizes?.length > 1 && (
              <div><dt>Also made</dt><dd>{record.sizes.slice(1).map(({ code, width, height }) => <span key={code}>{width} × {height} mm ({code})</span>)}</dd></div>
            )}
            {hasComparison(record) && measured && <div><dt>Overlap</dt><dd>{percent(record.match.overlap)} of the ink matches the source</dd></div>}
          </dl>}
          {record.limitations && <p className="plate__note">{datesInText(record.limitations)}</p>}
          {record.match && !measured && <button className="button button--ghost" onClick={restoreMeasured}>Show measured example</button>}
          {difference && <MarkScores match={record.match} active={area} onSelect={setArea} />}
          {record.kind === 'street' && <SignIcons record={record} svg={svg} />}

          <div>
            <h3>{record.sources.length > 1 ? 'Sources' : 'Source'}</h3>
            <ul className="road-sign__sources">
              {record.sources.map(({ title, url }) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{datesInText(title)}</a></li>)}
            </ul>
          </div>
        </aside>
      </div>
      {record.kind === 'sign' && <RelatedSigns record={record} />}
    </section>
  )
}
