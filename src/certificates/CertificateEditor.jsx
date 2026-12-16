import { useEffect, useMemo, useState } from 'react'
import { Segmented } from '../site/Segmented.jsx'
import { downloadBlob, exportSvg } from '../posters/export/exportSvg.js'
import { fillCertificate, SAMPLE } from './certificate.js'

const FORMATS = ['svg', 'png', 'pdf'].map((value) => ({ value, label: value.toUpperCase() }))
export const fontUrl = `${import.meta.env.BASE_URL}certificates/VictoriaPen-Regular.ttf`

async function loadArtwork(templateUrl, signal) {
  const [svg, face, opentype] = await Promise.all([
    fetch(templateUrl, { signal }), fetch(fontUrl, { signal }), import('opentype.js')
  ])
  if (!svg.ok || !face.ok) throw new Error('Could not load the certificate or its font.')
  const template = new DOMParser().parseFromString(await svg.text(), 'image/svg+xml')
  const font = opentype.default.parse(await face.arrayBuffer())
  return { template, font }
}

export function CertificateEditor({ templateUrl, values, setValues }) {
  const [artwork, setArtwork] = useState(null)
  const [url, setUrl] = useState(null)
  const [format, setFormat] = useState('svg')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    loadArtwork(templateUrl, controller.signal).then((art) => {
      if (!controller.signal.aborted) setArtwork(art)
    }).catch(() => {
      if (!controller.signal.aborted) setError('Could not load the certificate or its font. Reload the page to try again.')
    })
    return () => controller.abort()
  }, [templateUrl])

  const { svg, warning } = useMemo(() => {
    if (!artwork) return {}
    try {
      const drawing = fillCertificate(artwork.template, artwork.font, values)
      return { svg: new XMLSerializer().serializeToString(drawing) }
    } catch (err) {
      return { warning: err.message }
    }
  }, [artwork, values])

  useEffect(() => {
    if (!svg) { setUrl(null); return }
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    setUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [svg])

  const download = async () => {
    setBusy(true)
    setError('')
    try {
      const blob = await exportSvg(svg, { format, width: 2888, inches: { w: 722 / 72, h: 550 / 72 } })
      downloadBlob(blob, `certificate-of-training.${format}`)
    } catch {
      setError('The download failed. Try again or choose another format.')
    } finally {
      setBusy(false)
    }
  }

  const field = (key, label, maxLength, placeholder) => (
    <div className="field">
      <label htmlFor={`certificate-${key}`}>{label}</label>
      <input type="text" id={`certificate-${key}`} value={values[key]} maxLength={maxLength}
        placeholder={placeholder} inputMode={key === 'year' ? 'numeric' : undefined}
        onChange={(event) => setValues({ ...values, [key]: event.target.value })} />
    </div>
  )

  return (
    <div className="certificates__layout">
      <figure className="panel certificates__figure">
        <div className="certificates__plate">
          {url ? <img src={url} width="722" height="550" alt={['Certificate of Training', values.recipient,
            [values.day, values.month, values.year].filter(Boolean).join(' '), values.minister && `Minister ${values.minister}`].filter(Boolean).join(', ')} />
            : <p role="status">{warning || error || 'Loading certificate…'}</p>}
        </div>
        <figcaption>Victoria Pen is a new font based on the handwritten name and date on the 1961 certificate.</figcaption>
      </figure>
      <section className="panel certificates__details" aria-labelledby="certificate-editor">
        <h3 id="certificate-editor">Fill in the blanks</h3>
        {field('recipient', 'Recipient', 100, 'Name')}
        <div className="certificates__date">
          {field('day', 'Day', 8, '18th')}
          {field('month', 'Month', 24, 'May')}
          {field('year', 'Year', 4, '1961')}
        </div>
        {field('minister', 'Minister’s name (optional)', 80, 'Leave blank')}
        <div className="certificates__reset">
          <button type="button" className="button button--ghost" onClick={() => setValues({ recipient: '', day: '', month: '', year: '', minister: '' })}>Clear fields</button>
          <button type="button" className="button button--ghost" onClick={() => setValues(SAMPLE)}>Restore example</button>
        </div>
        <Segmented label="Export format" options={FORMATS} value={format} onChange={setFormat} />
        <div className="certificates__actions">
          <button className="button button--primary" type="button" onClick={download} disabled={!svg || busy}>
            {busy ? 'Preparing…' : `Download ${format.toUpperCase()}`}
          </button>
          {(warning || error) && <p role="alert">{warning || error}</p>}
          <a href={fontUrl} download="VictoriaPen-Regular.ttf">Download Victoria Pen (TTF)</a>
        </div>
      </section>
    </div>
  )
}
