// A former department, ministry or government branch, or one of the Province's own programs and
// services (the BC mark's one-offs among them), in Departmental Logos.
//
// The marks are the gallery's own records (collections.js), drawn and opened by the gallery's own
// components, so a mark here and the same mark anywhere else in the gallery cannot drift apart. The
// gallery no longer lists these collections; its links to them open here (movedGalleryPlaces.js).
//
// The pages are the gallery's pages, in the gallery's order: the trail, the collection's head, its
// links and history, its timeline and eras, and its account; a mark's page has the trail, the
// timeline with the mark's era marked, the mark, its links, its history and its account. Only the
// trail's first step differs: Departmental Logos, not All logos.

import { useEffect, useRef, useState } from 'react'
import { ProvincialHistory } from '../gallery/DesignHistory.jsx'
import { AboutCollection, AboutMark, CollectionHead, EraSection, GalleryHistory, OpenMark, Tile, Timeline } from '../gallery/GalleryView.jsx'
import { IdentityCollectionLinks } from '../gallery/IdentityCoverage.jsx'
import { collectionById, entriesOf, findGalleryEntry } from '../gallery/collections.js'
import { galleryHistoryOf } from '../gallery/galleryHistory.js'
import { tileArt } from '../gallery/tileArt.js'
import { DEPARTMENTAL_ROOT, departmentalArtwork, departmentalPlace, FOREST_SERVICE_COLLECTION } from '../gallery/movedGalleryPlaces.js'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { usePageTitle } from '../site/pageTitle.js'
import { EventLinks } from '../events/EventLinks.jsx'
import { searchFor, SiteLink, useNavigate } from '../site/navigation.jsx'
import { useSiteTheme } from '../site/useTheme.js'

/** A department's cover on the first page of Departmental Logos, as the gallery draws it. */
export function DepartmentCover({ id }) {
  const { name: theme } = useSiteTheme()
  const collection = collectionById(id)
  const cover = findGalleryEntry(collection.cover) ?? entriesOf(collection)[0]
  return (
    <span
      className="internal-logos__cover"
      // Built by this project's own renderers; every value is escaped where written.
      dangerouslySetInnerHTML={{ __html: tileArt(cover, theme, { cover: true }) }}
    />
  )
}

// Gallery collections that hold copies of a department's marks under their own ids.
const SHARED_WITH = {
  'recreation-conservation': [['royal-bc-museum', 'Royal BC Museum'], ['bc-parks', 'BC Parks']]
}
// Departments in this section that share marks with each other: the department and its branch.
const SHARED_HERE = {
  'recreation-conservation': [['fish-wildlife-branch', 'Fish and Wildlife Branch']],
  'fish-wildlife-branch': [['recreation-conservation', 'Department of Recreation and Conservation']]
}

// A collection whose marks open under another department's page: the Forest Service's published
// marks are shown on Forests' page, so their trail leads back to Forests.
const TRAIL_LABEL = { [FOREST_SERVICE_COLLECTION]: 'Forests' }

/** A department's marks as the gallery's tiles, each opening its page in Departmental Logos. */
export function DepartmentTiles({ id }) {
  const { name: theme } = useSiteTheme()
  const navigate = useNavigate()
  const collection = collectionById(id)
  return (
    <div className="gallery__tiles">
      {entriesOf(collection).map((entry) => (
        <Tile key={entry.id} entry={entry} theme={theme} href={searchFor(departmentalPlace(collection.id, entry.id))}
          onOpen={() => navigate(departmentalPlace(collection.id, entry.id))} />
      ))}
    </div>
  )
}

export default function DepartmentCollection({ id, markId, onOpenInGenerator }) {
  const { name: theme } = useSiteTheme()
  const navigate = useNavigate()
  const heading = useRef(null)
  // An era picked on a mark's timeline opens the collection's page at that era.
  const eraWanted = useRef(null)
  const collection = collectionById(id)
  const entries = entriesOf(collection)
  // Another layout or colour chosen on a mark's page; the page stays where it is and its address follows.
  const [setup, setSetup] = useState(null)
  const file = new URLSearchParams(globalThis.location?.search).get('mark-file')
  const requested = file && findGalleryEntry(file)?.id === markId ? file : null
  const shownId = setup?.from === markId ? setup.id : requested ?? markId
  const held = shownId ? findGalleryEntry(shownId) : null
  const open = held && entries.some((entry) => entry.id === held.id) ? held : null
  const place = departmentalPlace(collection.id)
  const openMark = (mark) => navigate(departmentalPlace(collection.id, mark))
  const asFile = setup?.from === markId ? setup.asFile : file === '1' || Boolean(requested)
  const chooseSetup = (chosen, asFile) => {
    setSetup({ from: markId, id: chosen, asFile })
    const destination = departmentalArtwork(collection.id, findGalleryEntry(chosen).id, { mark: chosen, asFile })
    const url = new URL(globalThis.location.href)
    url.searchParams.set('internal-logo', destination['internal-logo'])
    if (destination['mark-file']) url.searchParams.set('mark-file', destination['mark-file'])
    else url.searchParams.delete('mark-file')
    writeHistory(url, { replace: true })
  }
  const markHref = (mark) => searchFor(departmentalPlace(collection.id, mark))
  const historyId = collection.historyId ?? collection.graphNode
  // Marks grouped as the gallery groups them: a guide's set, a family of lockups, secondary marks.
  const sections = (collection.artworkSections ?? []).filter((section) => section.entries.length)
  const grouped = new Set(sections.flatMap((section) => section.entries))
  const ungrouped = entries.filter((entry) => !grouped.has(entry))
  const tiles = (list) => (
    <div className="gallery__tiles">
      {list.map((entry) => <Tile key={entry.id} entry={entry} theme={theme} href={markHref(entry.id)} onOpen={() => openMark(entry.id)} />)}
    </div>
  )
  const sectionList = (list) => list.map(({ id: section, label, entries: marks }) => (
    <section key={section} className="gallery__shelf" aria-labelledby={`${section}-heading`}>
      <h2 id={`${section}-heading`} className="gallery__shelf-title">{label}</h2>
      {tiles(marks)}
    </section>
  ))
  const history = galleryHistoryOf(historyId)
  const openCollection = (other) => navigate({ view: 'gallery', logos: other })
  const openSubject = (subject) => navigate({ view: 'gallery', subject })
  const openGovernment = (node, year) => navigate({ view: 'government', node, ...(year ? { year } : {}) })
  const showEra = (era) => document.getElementById(`era-${era}`)?.scrollIntoView({ block: 'start' })
  useEffect(() => {
    if (!open && eraWanted.current) {
      showEra(eraWanted.current)
      eraWanted.current = null
    } else heading.current?.focus({ preventScroll: true })
  }, [markId, open])

  usePageTitle([open && open.label !== collection.label && open.label, collection.label])

  const timeline = collection.eras && (
    <Timeline eras={collection.eras} collectionId={collection.id} history={history} opensCollection={Boolean(open)}
      current={open ? collection.eras.find((era) => era.entries.some((entry) => entry.id === open.id))?.id : undefined}
      onPick={(era) => {
        if (!open) return showEra(era)
        eraWanted.current = era
        navigate(place)
      }}
      onChooseCollection={openCollection} />
  )
  const links = (
    <IdentityCollectionLinks collectionId={collection.id} entryId={open?.id} graphShown={open ? undefined : collection.graphNode} history={history}
      onOpenCollection={openCollection} onOpenSubject={openSubject} onOpenGovernment={openGovernment} />
  )

  if (open) {
    return (
      <section className="internal-logos gallery" aria-label="Departmental Logos">
        <Breadcrumbs label="Departmental Logos" currentRef={heading}
          // A department's one mark under the department's own name is named once, as the gallery does.
          steps={open.label === collection.label
            ? [DEPARTMENTAL_ROOT, { label: collection.label }]
            : [DEPARTMENTAL_ROOT, { label: TRAIL_LABEL[collection.id] ?? collection.label, to: place }, { label: open.label }]} />
        {timeline}
        <OpenMark entry={open} openId={shownId} asFile={asFile} onChooseVersion={openMark} onSetup={chooseSetup} />
        <EventLinks kind="marks" id={open.id} className="gallery__graph-link" />
        {links}
        <GalleryHistory hasTimeline={Boolean(collection.eras)} id={historyId} theme={theme} onChooseCollection={openCollection} onOpenSubject={openSubject} successorsOnly />
        <AboutMark identity={open.identity} drawing={open.caveat} />
      </section>
    )
  }

  return (
    <section className="internal-logos gallery" aria-label="Departmental Logos">
      <Breadcrumbs label="Departmental Logos" steps={[DEPARTMENTAL_ROOT, { label: collection.label }]} />
      <CollectionHead collection={collection} onOpenGovernment={openGovernment} headingRef={heading} />
      <p className="gallery__intro">{collection.intro}</p>
      {links}
      {id === 'bc-mark' && <a className="gallery__graph-link" href="#province-title">Provincial logo history and variants ↓</a>}
      {SHARED_HERE[collection.id] && (
        <p className="gallery__intro">
          Also in Departmental Logos:{' '}
          {SHARED_HERE[collection.id].map(([other, label], at) => (
            <span key={other}>{at > 0 && ' · '}<SiteLink to={departmentalPlace(other)}>{label} →</SiteLink></span>
          ))}
        </p>
      )}
      {SHARED_WITH[collection.id] && (
        <p className="gallery__intro">
          Also in the gallery:{' '}
          {SHARED_WITH[collection.id].map(([other, label], at) => (
            <span key={other}>{at > 0 && ' · '}<SiteLink to={{ view: 'gallery', logos: other }}>{label} →</SiteLink></span>
          ))}
        </p>
      )}
      <GalleryHistory id={historyId} theme={theme} onChooseCollection={openCollection} onOpenSubject={openSubject} hasTimeline={Boolean(collection.eras)} showPreviews />
      {timeline}
      {collection.eras
        ? collection.eras.map((era) => <EraSection key={era.id} era={era} theme={theme} onOpen={openMark} hrefFor={markHref} />)
        : (
          <>
            {sectionList(sections.filter(({ secondary }) => !secondary))}
            {ungrouped.length > 0 && tiles(ungrouped)}
            {/* Anniversary, campaign, event and decorative marks follow the identity (markRoles.js). */}
            {sectionList(sections.filter(({ secondary }) => secondary))}
          </>
          )}
      {id === 'bc-mark' && <ProvincialHistory onOpenInGenerator={onOpenInGenerator} />}
      <AboutCollection collection={collection} />
    </section>
  )
}
