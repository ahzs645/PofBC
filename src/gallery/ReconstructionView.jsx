import { datesInText } from '../site/dates.js'
import { useState } from 'react'
import { HydroDownload } from '../hydro/HydroDownload.jsx'
import { BRAND_COLORS, TRANSPARENT, contrastRatio } from '../logo/logoColors.js'
import { ColourField } from '../site/ColourField.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { renderReconstructionSvg } from './renderSupplied.js'

// Include the print's own ink so it can be restored after a custom colour.
const paletteFor = (entry) => {
  const colours = new Map(['white', 'gold', 'red', 'green', 'blue', 'black'].map((name) => [name, BRAND_COLORS[name]]))
  for (const { label, ink } of entry.variants) if (ink) colours.set(label.toLowerCase(), ink)
  return Array.from(colours, ([name, value]) => ({ name, value }))
}

// Keep a user's ink choice with the drawing it belongs to. Switching from
// the black Centenary print to the gold outline should still show gold.
export const ReconstructionView = ({ entry }) => {
  const [variant, setVariant] = useState(entry.variants[0])
  const [inks, setInks] = useState({})
  const [background, setBackground] = useState(TRANSPARENT)
  const [clearSpace, setClearSpace] = useState(0)
  const ink = inks[variant.id] ?? variant.ink
  const palette = paletteFor(entry)
  const title = `${entry.label} — ${variant.label}`
  const draw = ({ width }) => renderReconstructionSvg(variant, { ink, background, clearSpace, width, title })

  return (
    <div className="hydro">
      <div className="gallery__head hydro__head">
        <div>
          <h2>{entry.label} <span className="gallery__years">{datesInText(entry.years)}</span></h2>
          <p className="gallery__note">{datesInText(entry.note)}</p>
        </div>
      </div>
      <div className="layout">
        <section className="stage" aria-label="Preview">
          <div
            className="stage__frame gallery__reconstruction"
            data-backdrop={ink && contrastRatio(ink, 'white') < 3 ? 'dark' : 'light'}
            data-transparent={background === TRANSPARENT || undefined}
            role="img"
            aria-label={title}
            dangerouslySetInnerHTML={{ __html: draw({ width: 1200 }).svg }}
          />
        </section>
        <div className="controls">
          <section className="panel">
            <h2>Artwork</h2>
            <Segmented
              label="Version"
              options={entry.variants.map(({ id, label }) => ({ value: id, label }))}
              value={variant.id}
              onChange={(id) => setVariant(entry.variants.find((each) => each.id === id))}
              hint={variant.hint}
            />
            {variant.ink && (
              <ColourField
                label="Ink"
                value={ink}
                palette={palette}
                onChange={(value) => setInks({ ...inks, [variant.id]: value })}
              />
            )}
            <ColourField label="Background" value={background} onChange={setBackground} palette={palette} allowTransparent />
            <Segmented
              label="Clear space"
              options={[{ value: 0, label: 'None' }, { value: 0.1, label: '10%' }, { value: 0.25, label: '25%' }]}
              value={clearSpace}
              onChange={setClearSpace}
            />
          </section>
          <HydroDownload fileName={(ext) => `${entry.id}-${variant.id}.${ext}`} draw={draw} />
        </div>
      </div>
    </div>
  )
}
