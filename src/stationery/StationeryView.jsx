// The 1977 stationery, filled in: a calling card, letterhead and No. 10 envelope in the B.C.
// Visual Identity Program's General Use format, for any ministry.
//
// The templates are data (bcStationery.js) drawn by brandkit's template engine, in the site's own
// Helvetica (helveticaFonts.js); the studio around them is brandkit's too. What is here is the
// Province's part: the ministry list, and the symbol's two printings.

import { useEffect, useMemo, useState } from 'react'
import { TemplateStudio } from 'brandkit/studio'
import { ALL_GROUPS } from '../site/MinistryField.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { createStationeryBrand, ministryLines, PANTONE_462 } from './bcStationery.js'
import { createHelveticaProvider, loadHelveticaProvider } from './helveticaFonts.js'
import './stationery.css'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { Select } from '../site/ui/Select.jsx'

const STORE = 'pofbc-stationery'
const INKS = [
  { id: 'brown', label: 'Pantone 462', colour: PANTONE_462, title: 'The specification’s colour for the symbol, as Pantone converts it for screens' },
  { id: 'black', label: 'Black', colour: '#000000', title: 'One colour, for a black-only printing' }
]

const read = () => {
  try { return JSON.parse(localStorage.getItem(STORE) ?? 'null') ?? {} } catch { return {} }
}

export const StationeryView = () => {
  const [saved] = useState(read)
  const [values, setValues] = useState(saved.values ?? {})
  const [ministry, setMinistry] = useState(saved.ministry ?? '')
  const [ink, setInk] = useState(saved.ink ?? 'brown')
  // Measurement works from the committed metrics straight away; the outlines arrive after.
  const [fonts, setFonts] = useState(() => createHelveticaProvider(null))
  useEffect(() => { loadHelveticaProvider().then(setFonts) }, [])
  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify({ values, ministry, ink })) } catch { /* not kept */ } }, [values, ministry, ink])

  const brand = useMemo(() => createStationeryBrand({ symbolColour: INKS.find((entry) => entry.id === ink).colour }), [ink])
  const chooseMinistry = (name) => {
    setMinistry(name)
    setValues((current) => ({ ...current, ministry: name ? ministryLines(name) : undefined }))
  }

  return (
    <section className="stationery" aria-label="Stationery">
      <div className="stationery__intro">
        <div className="ui-titled">
          <h2>1977 stationery</h2>
          <InfoDialog title="Type and ink">
            <p>Bold type stands in for Helvetica Medium. Italics use slanted regular type. Confirm Pantone 462 with your printer.</p>
          </InfoDialog>
        </div>
        <SiteLink to={{ view: 'guides', guide: 'reproduction', page: 'R08' }}>Original specifications</SiteLink>
      </div>
      <TemplateStudio
        brand={brand}
        fonts={fonts}
        values={values}
        onValuesChange={setValues}
        fileName={(template, fieldValues) => ['bc-1977', template.id, (fieldValues.name ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')].filter(Boolean).join('-')}
      >
        <label className="field">
          {/* Fills the Ministry field below from the list; the field itself stays editable. */}
          <span className="field__label">Choose a ministry</span>
          <Select value={ministry} onChange={(value) => chooseMinistry(value)}>
            <option value="">Type it below</option>
            {ALL_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (typeof option === 'string'
                  ? <option key={option} value={option}>{option}</option>
                  : <option key={option.value} value={option.value}>{option.label}</option>))}
              </optgroup>
            ))}
          </Select>
        </label>
        <div className="field">
          <span className="field__label" id="stationery-ink">Symbol</span>
          <div className="stationery__inks" role="group" aria-labelledby="stationery-ink">
            {INKS.map((entry) => (
              <button key={entry.id} type="button" className="button button--quiet" aria-pressed={ink === entry.id} title={entry.title} onClick={() => setInk(entry.id)}>
                <span className="stationery__swatch" style={{ background: entry.colour }} />{entry.label}
              </button>
            ))}
          </div>
        </div>
      </TemplateStudio>
    </section>
  )
}
