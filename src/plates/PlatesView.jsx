// Licence plates: British Columbia's plates from PlateForge (vendor/plateforge, see README), family by
// family and era by era, each opening on a viewer that redraws it with any serial. The plates, their
// dates and their sources are PlateForge's; this view is the site's chrome around its embed API
// (vendor/plateforge/docs/embed.md), which lays them out with the same grouping PlateForge's own
// gallery uses.
//
// Three ways in. By family lists every design
// family by family and era by era, each family's first few until it is opened or the plates are
// searched or filtered; By year is a timeline of the families on one axis (PlatesTimeline),
// scrubbed or played like the government's, with the plates in use in the chosen year under it;
// Decals lists the yearly renewal decals (DecalsView.jsx).
//
// The place is kept in the address bar (`?view=plates&family=commercial`, `?view=plates&plate=1953`,
// `?view=plates&year=1953`), so a link to a family, a year or one plate opens it there. A plate shown in
// 3D adds `model=made`, or the material it is remade in (`model=porcelain`); `show=dies` shows the dies
// that pressed it, and `press=rubber` or `press=steel` what they pushed it into, when not as made.
// `section=decals` is the decals, `decal=1996-pink` one of them, or, beside `plate`, the one it wears.

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { BRITISH_COLUMBIA, applyDecal } from 'plateforge/bc'
import { formatSearchText, formatsForFamily, regionFamilies, regionSections, regionSubtypes, setupPlates } from 'plateforge'
import { writeHistory } from '../site/browserHistory.js'
import { useCatalogueIndex } from '../site/useCatalogueIndex.js'
import { searchFor } from '../site/navigation.jsx'
import { holdScroll } from '../site/holdScroll.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { readAddressText } from '../site/useAddressText.js'
import { DECALS, DecalIndex, DecalViewer, decalById, findDecals } from './DecalsView.jsx'
import { PlateCard, onPlainClick } from './PlateCard.jsx'
import { PlateViewer } from './PlateViewer.jsx'
import { YearTimeline } from './PlatesTimeline.jsx'
import { dated, inDecade, inUse, lanesOf, spanOf, undash } from './timeline.js'
import { readPlatePlace, plateUrl } from './platePlace.js'
import './plates.css'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowAll, useOpenGroups } from '../site/ui/Directory.jsx'
import { previewSections } from '../site/ui/groupPreview.js'
import { Segmented } from '../site/Segmented.jsx'

const REGION = BRITISH_COLUMBIA
const FAMILIES = regionFamilies(REGION)
const TOTAL = FAMILIES.reduce((n, family) => n + family.formats.length, 0)
const SPAN = spanOf(REGION.formats)
const FIRST_DECADE = Math.floor(SPAN[0] / 10) * 10
const DECADES = Array.from({ length: Math.floor((SPAN[1] - FIRST_DECADE) / 10) + 1 }, (_, i) => FIRST_DECADE + i * 10)

const countOf = (sections) => sections.reduce((count, section) => count + section.cards.length, 0)
const familyOf = (format) => FAMILIES.find((family) => family.formats.includes(format))

const MODES = [
  { value: 'family', label: 'By family', title: 'Every design, family by family and era by era' },
  { value: 'year', label: 'By year', title: 'A timeline of the families, and the plates in use in any year' },
  { value: 'decals', label: 'Decals', title: 'The yearly renewal decals, 1970–2023' }
]
const DECAL_DECADES = DECADES.filter((decade) => DECALS.some(({ year }) => year - (year % 10) === decade))

/** Every design of a family in its timeline's order, with the era it sits in, for stepping. */
const orderOf = (familyId, subtype) => regionSections(REGION, { family: familyId, subtype })
  .flatMap((section) => section.cards.map((card) => ({ format: card.format, section })))

const read = () => readPlatePlace(globalThis.location?.search ?? '', {
  families: FAMILIES, formats: REGION.formats, span: SPAN, decals: DECALS, subtypesForFamily: family => regionSubtypes(REGION, family)
})
const urlFor = place => plateUrl(globalThis.location.href, place)

const periodText = ([from, to]) => (from === to ? String(from) : `${from}–${to}`)

export const PlatesView = () => {
  const [place, setPlace] = useState(read)
  const { query, setQuery, cards, openCard, closeCard } = useCatalogueIndex('plates')
  const groups = useOpenGroups()
  const [playing, setPlaying] = useState(false)
  const deferredQuery = useDeferredValue(query)
  const timeline = useRef(null)
  const tools = useRef(null)
  const mode = place.section ?? (place.year === null ? 'family' : 'year')

  useEffect(() => { setupPlates() }, [])

  const go = useCallback((next, card) => {
    setPlace(next)
    const url = urlFor(next)
    if (card) openCard(url, card)
    else writeHistory(url, { replace: true })
  }, [openCard])

  // Playing steps a year at a time to today, from the start again if it is already there.
  const placeRef = useRef(place)
  placeRef.current = place
  useEffect(() => {
    if (!playing) return undefined
    const timer = setInterval(() => {
      const current = placeRef.current
      if (current.year === null || current.year >= SPAN[1]) { setPlaying(false); return }
      go({ ...current, year: current.year + 1 })
    }, 280)
    return () => clearInterval(timer)
  }, [playing, go])
  const play = () => {
    if (playing) { setPlaying(false); return }
    if (place.year >= SPAN[1]) go({ ...place, year: SPAN[0] })
    setPlaying(true)
  }
  const setYear = (year) => { setPlaying(false); go({ ...place, year }) }

  const families = useMemo(() => FAMILIES
    .filter((family) => !place.family || family.id === place.family)
    .map((family) => {
      const sections = regionSections(REGION, { family: family.id, query: deferredQuery, subtype: place.subtype, includeRelated: !!place.family })
      if (!place.decade) return { family, sections }
      const matching = sections.map((section) => ({
        ...section, cards: section.cards.filter(({ format }) => inDecade(format, place.decade))
      })).filter((section) => section.cards.length)
      return { family, sections: matching }
    })
    .filter(({ sections }) => sections.some((section) => section.cards.length || section.gap)),
  [place.family, place.subtype, place.decade, deferredQuery])
  const shown = families.reduce((n, { sections }) => n + countOf(sections), 0)

  const open = place.plate ? REGION.formats.find((f) => f.id === place.plate) : null
  const openFamilyId = open && place.family && formatsForFamily(REGION, place.family).includes(open) ? place.family : open ? familyOf(open)?.id : null
  const openSubtype = open?.subtype === place.subtype ? place.subtype : null
  const openFamily = useMemo(() => openFamilyId ? {...FAMILIES.find(f => f.id === openFamilyId), formats: formatsForFamily(REGION, openFamilyId, {subtype: openSubtype})} : null, [openFamilyId, openSubtype])
  const order = useMemo(() => {
    const entries = openFamily ? orderOf(openFamily.id, openSubtype) : []
    return place.decade && open && inDecade(open, place.decade)
      ? entries.filter(({ format }) => inDecade(format, place.decade))
      : entries
  }, [openFamily, openSubtype, open, place.decade])

  // Unfiltered, a long family shows its first few until it is opened.
  const filtering = Boolean(place.family || place.subtype || place.decade || deferredQuery.trim())
  const shownOf = (family, sections) => (filtering || groups.isOpen(family.id) ? sections : previewSections(sections))

  // The year timeline: a strip per family, or, with one family chosen, a lane per design.
  const chosen = FAMILIES.find((family) => family.id === place.family)
  const subtypes = useMemo(() => regionSubtypes(REGION, place.family || undefined), [place.family])
  const scopedFamilies = useMemo(() => FAMILIES.filter(family => !chosen || family === chosen)
    .map(family => ({...family, formats: formatsForFamily(REGION, family.id, {subtype: place.subtype, includeRelated: !!chosen})}))
    .filter(family => family.formats.length), [chosen, place.subtype])
  const rows = useMemo(() => (chosen
    ? lanesOf(scopedFamilies[0]?.formats ?? []).map((formats, index) => ({ id: `lane-${index}`, label: '', formats }))
    : scopedFamilies.map((family) => ({ id: family.id, label: family.label, formats: dated(family.formats) }))), [chosen, scopedFamilies])
  const using = useMemo(() => {
    if (mode !== 'year') return []
    const words = deferredQuery.toLowerCase().split(/\s+/).filter(Boolean)
    return scopedFamilies
      .map((family) => ({
        family,
        formats: family.formats
          .filter((format) => inUse(format, place.year))
          .filter((format) => words.every((word) => `${formatSearchText(format)} ${family.label}`.toLowerCase().includes(word)))
          .sort((a, b) => a.period[0] - b.period[0] || a.period[1] - b.period[1])
      }))
      .filter(({ formats }) => formats.length)
  }, [mode, scopedFamilies, place.year, deferredQuery])
  const usingCount = using.reduce((n, { formats }) => n + formats.length, 0)

  const decals = useMemo(() => (mode === 'decals' ? findDecals(deferredQuery, place.decade) : []), [mode, deferredQuery, place.decade])
  const openDecal = place.section ? decalById(place.decal) : null

  // Back from a plate, or a decal, lands on its card. A plate opened from a link may be one its
  // family does not show at first.
  const close = () => {
    closeCard(place.plate, () => {
      go({ ...place, plate: null, specimen: null, decal: null })
      const listed = families.find(({ family }) => family === familyOf(open))
      if (listed && !shownOf(listed.family, listed.sections).some(({ cards: some }) => some.some(({ format }) => format === open))) groups.reveal(listed.family.id)
    })
  }
  const closeDecal = useCallback(() => closeCard(place.decal, () => go({ ...place, decal: null })), [closeCard, go, place])
  const stepDecal = useCallback((decal) => go({ ...place, decal: decal.id }), [go, place])
  const dress = useCallback((format, parts) => (place.decal ? applyDecal(format, parts, decalById(place.decal)) : parts), [place.decal])

  useEffect(() => { if (!open && !openDecal) return; globalThis.scrollTo?.({ top: 0 }) }, [open, openDecal])

  const missing = !open && Boolean(readAddressText('plate'))
  const missingDecal = Boolean(place.section && !openDecal && readAddressText('decal'))
  usePageTitle(open ? [open.label, openFamily?.label] : openDecal ? [openDecal.label, 'Renewal decals'] : missing ? 'Plate not found' : missingDecal ? 'Decal not found' : mode === 'decals' ? 'Renewal decals' : [mode === 'year' && String(place.year), chosen?.label])

  if (open) {
    const at = order.findIndex((entry) => entry.format === open)
    return (
      <PlateViewer
        key={`${open.id}/${place.specimen ?? ''}`}
        region={REGION}
        format={open}
        family={openFamily}
        section={order[at]?.section}
        position={{ index: at, count: order.length }}
        previous={order[at - 1]?.format ?? null}
        next={order[at + 1]?.format ?? null}
        specimenId={place.specimen}
        dress={dress}
        onSpecimen={(specimen) => go({ ...place, specimen: specimen.id })}
        model={place.model ?? null}
        press={place.press ?? null}
        show={place.show ?? 'plate'}
        onModel={(change) => go({ ...place, ...change })}
        onOpen={(format) => go({ ...place, plate: format.id, specimen: null, press: null, decal: null })}
        onClose={close}
      />
    )
  }

  if (openDecal) {
    const order = findDecals('', place.decade)
    return (
      <DecalViewer
        key={openDecal.id}
        decal={openDecal}
        order={order.includes(openDecal) ? order : DECALS}
        onOpen={stepDecal}
        onClose={closeDecal}
        // Its own step in the history, so Back from the plate is to the decal.
        onPlate={(format) => { const next = { ...place, section: null, decade: null, plate: format.id }; setPlace(next); writeHistory(urlFor(next)) }}
      />
    )
  }

  const arrange = (value) => {
    if (value === mode) return
    setPlaying(false)
    go(value === 'decals'
      ? { family: null, subtype: null, plate: null, specimen: null, year: null, section: 'decals', ...(DECAL_DECADES.includes(place.decade) ? { decade: place.decade } : {}) }
      : { ...place, section: null, decal: null, year: value === 'year' ? Math.max(place.decade ?? SPAN[1], SPAN[0]) : null, decade: value === 'family' && mode === 'decals' ? place.decade : null })
  }

  return (
    <section className="plates" aria-label="Licence plates">
      {missing && <RecordNotFound noun="Plate" />}
      {missingDecal && <RecordNotFound noun="Decal" />}
      <DirectoryTools label="Find licence plates" ref={tools}>
        <Segmented compact ariaLabel="Arrange the plates" options={MODES} value={mode}
          onChange={arrange} />
        <DirectorySearch label={mode === 'decals' ? 'Search the decals' : 'Search the plates'} value={query} placeholder={mode === 'decals' ? '1996, pink, blue…' : '1953, flag, totem, Expo…'} onChange={setQuery} />
        {mode !== 'decals' && <DirectoryFilter label="Family" keepPlace value={place.family ?? ''} onChange={(value) => go({ ...place, family: value || null, subtype: null, plate: null, specimen: null })}>
          <option value="">All</option>
          {FAMILIES.map((family) => <option key={family.id} value={family.id}>{family.label}</option>)}
        </DirectoryFilter>}
        {mode !== 'decals' && subtypes.length > 0 && <DirectoryFilter label="Subtype" keepPlace value={place.subtype ?? ''} onChange={value => go({...place, subtype: value || null, plate: null, specimen: null})}>
          <option value="">All</option>
          {subtypes.map(subtype => <option key={subtype.id} value={subtype.id}>{subtype.label}</option>)}
        </DirectoryFilter>}
        {mode !== 'year' && <DirectoryFilter label="Decade" keepPlace value={place.decade ?? ''} onChange={(value) => go({ ...place, decade: value ? Number(value) : null })}>
          <option value="">All</option>
          {(mode === 'decals' ? DECAL_DECADES : DECADES).map((decade) => <option key={decade} value={decade}>{decade}s</option>)}
        </DirectoryFilter>}
      </DirectoryTools>
      <DirectoryStatus
        count={mode === 'decals' ? `${decals.length < DECALS.length ? `${decals.length} of ` : ''}${DECALS.length} decals` : `${mode === 'year' || filtering ? `${mode === 'family' ? shown : usingCount} of ${TOTAL}` : TOTAL} plates`}
        onClear={(place.family || place.subtype || place.decade || query) && (() => { holdScroll(tools.current); setQuery(''); go({ ...place, family: null, subtype: null, decade: null }) })} />

      <h2 className="visually-hidden">Licence plates</h2>
      {mode === 'year' && (
        <>
          <section className="plates__family plates__timeline" aria-label="Timeline" ref={timeline}>
            <YearTimeline
              rows={rows}
              span={SPAN}
              year={place.year}
              onYear={setYear}
              playing={playing}
              onPlay={play}
              // Following a family turns its strip into a lane per design, a taller timeline: it stays
              // where it is on screen (holdScroll.js).
              onRow={chosen ? undefined : (id) => { holdScroll(timeline.current); go({ ...place, family: id, subtype: null }) }}
              note={chosen
                ? `${chosen.label} designs in use in ${place.year} are highlighted.`
                : `Highlighted bars show plates in use in ${place.year}. Select a family for individual designs.`}
            />
          </section>
          <section className="plates__family" aria-labelledby="plates-in-use">
            <header className="plates__family-head">
              <h3 id="plates-in-use">In use in {place.year}</h3>
              <span className="plates__count">{usingCount}</span>
              <p>
                {usingCount === 0
                  ? (deferredQuery ? `No plates in use in ${place.year} match “${deferredQuery}”.` : `PlateForge has no ${chosen ? chosen.label.toLowerCase() + ' ' : ''}plates dated to ${place.year}.`)
                  : 'Includes older designs renewed with tabs or decals.'}
              </p>
            </header>
            {using.map(({ family, formats }) => (
              <section key={family.id} className="plates__era" aria-label={family.label}>
                <div className="plates__era-head">
                  <h4>{family.label}</h4>
                  <span className="plates__count">{formats.length}</span>
                </div>
                <div className="plates__grid">
                  {formats.map((format) => (
                    <PlateCard
                      key={format.id}
                      format={format}
                      meta={periodText(format.period)}
                      href={searchFor({ view: 'plates', family: place.family, subtype: place.subtype, year: place.year, plate: format.id })}
                      onOpen={() => { setPlaying(false); go({ ...place, plate: format.id, specimen: null }, format.id) }}
                      cardRef={(element) => { cards.current[format.id] = element }}
                    />
                  ))}
                </div>
              </section>
            ))}
          </section>
        </>
      )}

      {mode === 'decals' && (decals.length > 0
        ? <DecalIndex decals={decals} place={place} cards={cards} onOpen={(decal) => go({ ...place, decal: decal.id }, decal.id)} />
        : <p className="plates__empty" role="status">No decals match {query.trim() ? `“${query}”` : 'these filters'}.</p>)}

      {mode === 'family' && shown === 0 && <p className="plates__empty" role="status">No plates match {query.trim() ? `“${query}”` : 'these filters'}.</p>}

      {mode === 'family' && families.map(({ family, sections }) => {
        const total = countOf(sections)
        const listed = shownOf(family, sections)
        return (
          <section key={family.id} className="plates__family" aria-labelledby={`plates-${family.id}`}>
            <header className="plates__family-head">
              <h3 id={`plates-${family.id}`}>
                <a
                  href={searchFor({ view: 'plates', family: family.id, subtype: place.subtype, decade: place.decade })}
                  // Narrows the plates to this family: the ones above it go, and its heading stays under
                  // the finger as far as the page allows (holdScroll.js).
                  onClick={onPlainClick((event) => { holdScroll(event.currentTarget); go({ ...place, family: family.id, plate: null, specimen: null }) })}
                >
                  {family.label}
                </a>
              </h3>
              <span className="plates__count">{total}</span>
              {family.summary && <p>{undash(family.summary)}</p>}
            </header>
            {listed.map((section) => (
              <section key={section.id} className="plates__era" aria-label={section.label}>
                <div className="plates__era-head">
                  {section.period && <span className="plates__period">{section.period}</span>}
                  <h4>{section.label}</h4>
                  {section.summary && <p>{undash(section.summary)}</p>}
                </div>
                {section.gap ? (
                  <p className="plates__gap">
                    Documented, but not reconstructed yet.{' '}
                    {section.gap.sources.map((source, index) => (
                      <span key={source.url}>{index > 0 && ' · '}<a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></span>
                    ))}
                  </p>
                ) : (
                  <div className="plates__grid">
                    {section.cards.map(({ format, meta }) => (
                      <PlateCard
                        key={format.id}
                        format={format}
                        meta={meta}
                        href={searchFor({ view: 'plates', family: place.family, subtype: place.subtype, decade: place.decade, plate: format.id })}
                        onOpen={() => go({ ...place, plate: format.id, specimen: null }, format.id)}
                        cardRef={(element) => { cards.current[format.id] = element }}
                      />
                    ))}
                  </div>
                )}
              </section>
            ))}
            {!filtering && <ShowAll groups={groups} id={family.id} name={family.label} noun="plates" shown={countOf(listed)} total={total} />}
          </section>
        )
      })}
    </section>
  )
}
