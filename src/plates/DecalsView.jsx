// The renewal decals: a sticker a year on the plate's corner, in place of a new plate, from 1970 to the
// end of decals. The list is a third way into the plates (PlatesView.jsx holds its toolbar and its
// place in the address); each decal opens on a page of its own, with BCpl8s's photograph beside the
// drawing and the plates that take it. The records, drawings and photographs are PlateForge's
// (vendor/plateforge/src/embed/decals.ts).

import { useEffect, useState } from 'react'
import { BC_DECAL_SOURCE, BRITISH_COLUMBIA, DecalDrawing, applyDecal, decalPhoto, renewalDecals, wornBy } from 'plateforge/bc'
import { formatPeriod, makePlate, samplePlate } from 'plateforge'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { searchFor } from '../site/navigation.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { PlateCard, onPlainClick } from './PlateCard.jsx'

export const DECALS = renewalDecals
export const decalById = (id) => DECALS.find((decal) => decal.id === id) ?? null

const FIRST_PLATES = 6
const decadeOf = (decal) => Math.floor(decal.year / 10) * 10

/** The decals of a decade (or of all) whose year, variant or colours have every word searched for. */
export const findDecals = (query, decade) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return DECALS.filter((decal) => (!decade || decadeOf(decal) === decade) &&
    words.every((word) => `${decal.label} ${decal.colours}`.toLowerCase().includes(word)))
}

const AboutDecals = () => (
  <>
    <p>
      Passenger renewal decals, 1970–2023. PlateForge has none for 1973 or 1979. Colours are read from
      photographs of aged decals and sizes are estimated from them, so both are approximate.
    </p>
    <p>Source: <a href={BC_DECAL_SOURCE.url} target="_blank" rel="noreferrer">{BC_DECAL_SOURCE.title}</a></p>
  </>
)

/** The list, by decade. `decals` is what findDecals found. */
export const DecalIndex = ({ decals, place, onOpen, cards }) => {
  const decades = [...new Set(decals.map(decadeOf))]
  return (
    <section className="plates__family" aria-labelledby="plates-decals">
      <header className="plates__family-head">
        <div className="ui-titled">
          <h3 id="plates-decals">Renewal decals</h3>
          <InfoDialog title="About the decals"><AboutDecals /></InfoDialog>
        </div>
        <p>A sticker for each year on the plate, in place of a new plate.</p>
      </header>
      {decades.map((decade) => (
        <section key={decade} className="plates__era" aria-label={`${decade}s`}>
          <div className="plates__era-head"><h4>{decade}s</h4></div>
          <div className="plates__grid">
            {decals.filter((decal) => decadeOf(decal) === decade).map((decal) => (
              <a
                key={decal.id}
                ref={(element) => { cards.current[decal.id] = element }}
                className="plates__card"
                href={searchFor({ view: 'plates', section: 'decals', decade: place.decade, decal: decal.id })}
                onClick={onPlainClick(() => onOpen(decal))}
              >
                <span className="plates__thumb plates__thumb--decal"><DecalDrawing decal={decal} className="plates__decal" /></span>
                <span className="plates__card-text">
                  <span className="plates__title">{decal.label}</span>
                  <span className="plates__meta">{decal.colours}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </section>
  )
}

/** One decal. `onPlate` opens a plate with it on. */
export const DecalViewer = ({ decal, order, onOpen, onClose, onPlate }) => {
  const [all, setAll] = useState(false)
  const at = order.indexOf(decal)
  const previous = order[at - 1]
  const next = order[at + 1]
  const formats = wornBy(BRITISH_COLUMBIA.formats, decal)
  const photo = decalPhoto(decal)
  const { specimen } = decal

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.target.closest?.('input, select, textarea, dialog') || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && previous) onOpen(previous)
      else if (event.key === 'ArrowRight' && next) onOpen(next)
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [onClose, onOpen, previous, next])

  return (
    <section className="plate" aria-label={`${decal.label} renewal decal`}>
      <div className="plate__bar">
        <Breadcrumbs label="Renewal decals"
          steps={[{ label: 'All decals', onClick: onClose }, { label: decal.label }]}
          after={<span className="patch__position">{at + 1} of {order.length}</span>} />
        <span className="plate__steps">
          <button type="button" className="button" disabled={!previous} onClick={() => onOpen(previous)} title={previous?.label} aria-label="Previous">
            <span aria-hidden="true">‹</span><span className="plate__step-label"> Previous</span>
          </button>
          <button type="button" className="button" disabled={!next} onClick={() => onOpen(next)} title={next?.label} aria-label="Next">
            <span className="plate__step-label">Next </span><span aria-hidden="true">›</span>
          </button>
        </span>
      </div>

      <div className="plate__decal">
        <div className="ui-titled">
          <h2>{decal.label}</h2>
          <InfoDialog title="About this decal">
            {specimen?.reviewNote && <p>{specimen.reviewNote}</p>}
            <p><a href={decal.image} target="_blank" rel="noreferrer">The photograph on BCpl8s</a></p>
            <h3>The decals</h3>
            <AboutDecals />
          </InfoDialog>
        </div>
        <p className="plate__meta">{decal.colours}</p>
        <div className="plate__decal-pair">
          <figure>
            <DecalDrawing decal={decal} className="plates__decal" />
            <figcaption>Drawing</figcaption>
          </figure>
          {photo && (
            <figure>
              <img src={photo} alt={`Photograph of a ${decal.label} decal`} />
              <figcaption>Photograph · BCpl8s</figcaption>
            </figure>
          )}
        </div>
      </div>

      <section className="plate__decal-plates" aria-labelledby="decal-plates">
        <div className="plates__era-head">
          <h3 id="decal-plates">Plates it goes on</h3>
          <span className="plates__count">{formats.length}</span>
        </div>
        <div className="plates__grid">
          {(all ? formats : formats.slice(0, FIRST_PLATES)).map((format) => (
            <PlateCard
              key={format.id}
              format={format}
              plate={() => makePlate(BRITISH_COLUMBIA, format, applyDecal(format, samplePlate(BRITISH_COLUMBIA, format).parts, decal))}
              meta={format.period && formatPeriod(format.period)}
              href={searchFor({ view: 'plates', plate: format.id, decal: decal.id })}
              onOpen={() => onPlate(format)}
            />
          ))}
        </div>
        {!all && formats.length > FIRST_PLATES && (
          <p className="directory-more"><button type="button" className="button button--ghost" onClick={() => setAll(true)}>Show all {formats.length} plates</button></p>
        )}
      </section>
    </section>
  )
}
