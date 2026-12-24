// The Patcher catalogue can be browsed by organization or by an explicitly assigned template
// family. Related templates retain separate designs, variants, source records and stable links.

import { datesInText } from '../site/dates.js'
import { lazy, Suspense, useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { TEMPLATE_FAMILIES, cardLabel, cardOf, findPatch, isCard, orgsBySector, templateFamilyOf, variantsOf } from './library.js'
import { Photographs, RelatedObjects } from '../pins/Photographs.jsx'
import { addPhotoInsignia } from '../pins/photoRecords.js'
import { searchFor, SiteLink } from '../site/navigation.jsx'
import { writeHistory } from '../site/browserHistory.js'
import {
  OTHER_TEMPLATES, catalogueCards, filterCatalogue, groupCatalogueByTemplate,
  patchPlaceParams, patchPlaceUrl, plainLabel, readPatchPlace, sourcePhotoCount, splitLabel, studyOptions
} from './patchCatalogue.js'
import './patches.css'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowAll, useOpenGroups } from '../site/ui/Directory.jsx'
import { previewCount } from '../site/ui/groupPreview.js'
import { Segmented } from '../site/Segmented.jsx'
import { holdScroll } from '../site/holdScroll.js'
import { EXPO_86_PLACE } from '../events/eventPlaces.js'
import { Disclosure } from '../site/Disclosure.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { readAddressText } from '../site/useAddressText.js'

// Browsing needs only metadata and previews. Load the digitizer and export tools when a patch opens.
const PatchViewer = lazy(() => import('./PatchViewer.jsx').then((module) => ({ default: module.PatchViewer })))
// Badges are built in 3D rather than sewn (src/badges, preliminary).
const BadgeViewer = lazy(() => import('../badges/BadgeViewer.jsx').then((module) => ({ default: module.BadgeViewer })))

const PhotoStudy = lazy(() => import('../pins/CollectorPins.jsx').then(module => ({ default: module.PhotoStudy })))

const COLLECTIONS = {
  patches: { view: 'patches', title: 'Patches', placeholder: 'Sheriff, rocker, Parks…', noun: 'patches', one: 'patch', record: 'Patch' },
  badges: { view: 'badges', title: 'Badges', placeholder: 'Park Ranger, cap badge…', noun: 'badges', one: 'badge', record: 'Badge' }
}

const isPlainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
const countLabel = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`

const StudyReview = lazy(() => import('./StudyReview.jsx').then((module) => ({ default: module.StudyReview })))

/** @param {{ collection?: 'patches' | 'badges' }} props */
export const PatchesView = ({ collection = 'patches' }) => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  if (params.get('review') !== 'artwork') return <Photographs>{data => <Catalogue collection={collection} data={data} />}</Photographs>
  return (
    <Suspense fallback={<p role="status">Loading artwork…</p>}>
      <StudyReview collection={collection} />
    </Suspense>
  )
}

const ReviewLink = ({ collection, patch }) => (
  <SiteLink className="button button--ghost" to={{ view: collection, review: 'artwork', specimen: patch?.id }}>
    {collection === 'badges' ? 'Badge studio' : 'Artwork review'}
  </SiteLink>
)

const Catalogue = ({ collection, data }) => {
  const copy = COLLECTIONS[collection]
  const sectors = useMemo(() => addPhotoInsignia(orgsBySector(collection), collection, data, import.meta.env.BASE_URL), [collection, data])
  const [start, setStart] = useState('Vector')
  const catalogue = useMemo(() => catalogueCards(sectors, { isCard, variantsOf, cardLabel, templateFamilyOf }), [sectors])
  const allCards = useMemo(() => filterCatalogue(catalogue), [catalogue])
  const familySections = useMemo(() => groupCatalogueByTemplate(allCards, TEMPLATE_FAMILIES), [allCards])
  const organizations = useMemo(() => sectors.flatMap(({ orgs }) => orgs), [sectors])
  const lookup = useMemo(() => {
    const photos = new Map(catalogue.filter(c => c.patch.photo).map(c => [c.patch.id, c.patch]))
    return id => photos.get(id) ?? findPatch(id)
  }, [catalogue])
  const read = useCallback(() => readPatchPlace(globalThis.location?.search ?? '', {
    collection,
    orgIds: organizations.map(({ id }) => id),
    familyIds: familySections.map(({ family }) => family.id),
    findPatch: lookup
  }), [collection, organizations, familySections, lookup])
  const [place, setPlace] = useState(read)
  const currentPlace = useRef(place)
  const deferredQuery = useDeferredValue(place.q)
  const cardElements = useRef({})
  const tools = useRef(null)
  const groups = useOpenGroups()

  const go = useCallback((update, { replace = false, state } = {}) => {
    const next = { ...currentPlace.current, ...update }
    currentPlace.current = next
    setPlace(next)
    if (globalThis.location?.href) writeHistory(patchPlaceUrl(globalThis.location.href, copy.view, next), { replace, state })
  }, [copy.view])

  useEffect(() => {
    const restore = () => {
      const next = read()
      currentPlace.current = next
      setPlace(next)
    }
    restore()
    globalThis.addEventListener('popstate', restore)
    return () => globalThis.removeEventListener('popstate', restore)
  }, [read])

  const shown = useMemo(() => filterCatalogue(catalogue, { q: deferredQuery, org: place.org, family: place.family, study: place.study }), [catalogue, deferredQuery, place.org, place.family, place.study])
  const templates = useMemo(() => groupCatalogueByTemplate(shown, TEMPLATE_FAMILIES), [shown])
  const open = place.patch ? lookup(place.patch) : null
  const openOrg = open ? organizations.find((org) => org.id === open.orgId) : null
  // The address still names a patch that is not in the catalogue until another is opened.
  const missing = !open && Boolean(readAddressText('patch'))
  usePageTitle(open ? [open.label, openOrg?.name] : missing && `${copy.record} not found`)
  const filtering = Boolean(place.org || place.family || place.study || deferredQuery.trim())

  // Unfiltered, a long organization or template shows its first few until it is opened.
  const groupIdOf = (entry) => (place.group === 'template' ? `template-${entry.template?.id ?? OTHER_TEMPLATES}` : `org-${entry.org.id}`)
  const listedOf = (id, cards) => (filtering || groups.isOpen(id) ? cards : cards.slice(0, previewCount(cards.length)))

  const close = () => {
    const selected = lookup(currentPlace.current.patch)
    setStart('Vector')
    const id = selected ? cardOf(selected).id : currentPlace.current.patch
    go({ patch: null }, { state: groups.state })
    // A patch opened from a link may be one its group does not show at first.
    const card = shown.find(({ patch }) => patch.id === id)
    const group = card && groupIdOf(card)
    if (group && !listedOf(group, shown.filter((entry) => groupIdOf(entry) === group)).includes(card)) groups.reveal(group)
    requestAnimationFrame(() => cardElements.current[id]?.focus())
  }

  // The browser's Back to the catalogue lands on the card that was opened.
  useLayoutEffect(() => {
    const returning = globalThis.history?.state?.catalogueCard
    if (!currentPlace.current.patch && returning) cardElements.current[returning]?.focus()
  }, [])
  const openPatch = (id, card) => {
    if (globalThis.location?.href) writeHistory(globalThis.location.href, { replace: true, state: { ...globalThis.history?.state, catalogueCard: card } })
    go({ patch: id })
  }

  // Opening a patch starts at its top; switching between a card's variants stays where it is.
  const openCard = open ? cardOf(open).id : null
  useEffect(() => { if (!openCard) return; globalThis.scrollTo?.({ top: 0 }) }, [openCard])

  useEffect(() => {
    if (!open?.photo || collection !== 'badges') return
    const escape = e => { if (e.key === 'Escape' && !e.defaultPrevented) close() }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open, close, collection])

  if (open && openOrg) {
    // Preserve organization-based stepping, scoped to the current filters when the open card is
    // among them. A direct link outside those filters can still navigate its organization.
    const cardId = cardOf(open).id
    const visibleSiblings = shown.filter(({ org }) => org.id === openOrg.id)
    const siblings = visibleSiblings.some(({ patch }) => patch.id === cardId)
      ? visibleSiblings
      : allCards.filter(({ org }) => org.id === openOrg.id)
    const at = siblings.findIndex(({ patch }) => patch.id === cardId)
    if (open.photo && collection === 'badges') {
      const list = siblings.map(({ selected }) => selected)
      return (
        <Suspense fallback={<p role="status">Loading {open.label}…</p>}>
          <Breadcrumbs label={copy.title} steps={[{ label: 'All ' + copy.noun, onClick: close }, { label: openOrg.name }]} />
          <PhotoStudy data={data} item={open.photo} shelf={{ list }} backLabel={copy.title} start={start}
            onExit={close} onOpen={(id, mode) => { setStart(mode); go({ patch: id }) }} />
        </Suspense>
      )
    }
    const Viewer = collection === 'badges' ? BadgeViewer : PatchViewer
    return (
      <Suspense fallback={<section className="patches__intro" aria-label="Loading patch">
        <Breadcrumbs label={collection === 'badges' ? 'Badges' : 'Patches'} steps={[{ label: `All ${copy.noun}`, onClick: close }, { label: openOrg.name }]} />
        <p role="status">Loading the {collection === 'badges' ? 'badge' : 'patch'} viewer…</p>
      </section>}>
        <Viewer
          key={cardId}
          patch={open}
          org={openOrg}
          position={{ index: at, count: siblings.length }}
          previous={at > 0 ? siblings[at - 1].selected : null}
          next={at < siblings.length - 1 ? siblings[at + 1].selected : null}
          onOpen={(patch) => go({ patch: patch.id })}
          onClose={close}
          noun={copy.noun}
        />
        {open.photo && <Disclosure key={`study-${open.id}`} className="patch-study" summary="Outline, measurements and 3D model">
          {() => <Suspense fallback={<p role="status">Loading photographs…</p>}>
            <PhotoStudy embedded data={data} item={open.photo} shelf={{ list: siblings.map(({ selected }) => selected) }}
              start="Outline" onOpen={id => go({ patch: id })} />
          </Suspense>}
        </Disclosure>}
        {!open.added && (collection === 'badges' || open.sourceUrl || open.group) && <ReviewLink collection={collection} patch={open} />}
        {openOrg.id === 'expo-86' && <SiteLink className="gallery__graph-link" to={{ ...EXPO_86_PLACE, section: 'patches' }}>Expo 86 collection →</SiteLink>}
        <RelatedObjects place={{ view: collection, patch: open.id, org: openOrg.id }} />
      </Suspense>
    )
  }

  const hrefFor = (update) => searchFor(patchPlaceParams(copy.view, { ...place, ...update }))
  const selectFilter = (update) => go({ ...update, patch: null }, { replace: true })
  const regroup = (group) => {
    if (group !== place.group) holdScroll(tools.current)
    selectFilter({ group })
  }
  const clear = () => {
    holdScroll(tools.current)
    selectFilter({ org: null, family: null, study: null, q: '' })
  }
  // One group's cards, and the button for the rest of them.
  const renderGroup = (id, name, cards) => {
    const listed = listedOf(id, cards)
    return <>
      <div className="patches__grid">{listed.map(renderCard)}</div>
      {!filtering && <ShowAll groups={groups} id={id} name={name} noun={copy.noun} shown={listed.length} total={cards.length} />}
    </>
  }
  // A group is as wide as the cards it shows need (--n of them), so small ones share a row.
  const across = (id, cards) => ({ '--n': listedOf(id, cards).length })
  const renderCard = (entry) => {
    const { patch, selected, org, members, label, template } = entry
    const name = splitLabel(label)
    const metadata = [
      collection === 'badges' && selected.medium === 'Metal badge' ? null : selected.medium,
      selected.finish,
      members.length > 1 && countLabel(members.length, 'variant')
    ].filter(Boolean).join(' · ')
    const sourceCount = sourcePhotoCount(selected)
    const selectedVariant = selected.id !== patch.id
    return (
      <a
        key={patch.id}
        ref={(element) => { cardElements.current[patch.id] = element }}
        className="patches__card"
        // The template family and the count of source photographs are on the patch's own page; a
        // card says them only when asked.
        title={[place.group !== 'template' && template?.label, sourceCount > 1 && `seen in ${sourceCount} sources`].filter(Boolean).join(' · ') || undefined}
        href={hrefFor({ patch: selected.id })}
        onClick={(event) => { if (isPlainClick(event)) { event.preventDefault(); setStart(place.study === 'review' ? 'Outline' : 'Vector'); openPatch(selected.id, patch.id) } }}
      >
        <span className="patches__thumb">
          {selected.previewUrl && <img src={selected.previewUrl} alt="" loading="lazy" decoding="async" />}
        </span>
        <span className="patches__card-text">
          {place.group === 'template' && <span className="patches__owner">{org.name}</span>}
          {/* The library's "Wording — what it is" as a title over a smaller line. */}
          <span className="patches__title">{name.title}</span>
          {name.detail && <span className="patches__detail">{datesInText(name.detail)}</span>}
          {selectedVariant && <span className="patches__matched">Showing {selected.variant || plainLabel(selected.label)}</span>}
          {metadata && <span className="patches__medium">{metadata}</span>}
        </span>
      </a>
    )
  }

  return (
    <section className="patches" aria-label={copy.title}>
      {missing && <RecordNotFound noun={copy.record} />}
      <DirectoryTools label={`Find ${copy.noun}`} ref={tools}>
        <Segmented compact ariaLabel="Group by" value={place.group === 'template' ? 'template' : 'organization'} onChange={regroup}
          options={[{ value: 'organization', label: 'By organization' }, { value: 'template', label: 'By template' }]} />
        <DirectorySearch label={`Search the ${copy.noun}`} value={place.q} placeholder={copy.placeholder} onChange={(q) => selectFilter({ q })} />
        <DirectoryFilter label="Organization" keepPlace value={place.org ?? ''} onChange={(value) => selectFilter({ org: value || null })}>
          <option value="">All</option>
          {sectors.map(({ sector, orgs }) => (
            <optgroup key={sector.id} label={sector.name}>
              {orgs.map((org) => <option key={org.id} value={org.id}>{org.name}</option>)}
            </optgroup>
          ))}
        </DirectoryFilter>
        <DirectoryFilter label="Template" keepPlace value={place.family ?? ''} onChange={(value) => selectFilter({ family: value || null })}>
          <option value="">All</option>
          {familySections.map(({ family }) => <option key={family.id} value={family.id}>{family.label}</option>)}
        </DirectoryFilter>
        {collection === 'patches' && <DirectoryFilter label="Photo study" keepPlace value={place.study ?? ''} onChange={(value) => selectFilter({ study: value || null })}>
          <option value="">Any</option>
          {Object.entries(studyOptions).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </DirectoryFilter>}
        <ReviewLink collection={collection} />
      </DirectoryTools>
      <DirectoryStatus count={`${filtering ? `${shown.length} of ${catalogue.length}` : catalogue.length} ${shown.length === 1 && filtering ? copy.one : copy.noun}`}
        onClear={filtering && clear} />

      <h2 className="visually-hidden">{copy.title}</h2>
      {place.org && <RelatedObjects place={{ view: collection, org: place.org }} />}
      {shown.length === 0 && <p className="patches__empty" role="status">No {copy.noun} match these filters.</p>}

      {place.group === 'template'
        ? (
          <div className="patches__shelf">
            {templates.map(({ family, cards }) => (
              <section key={family.id} className="patches__sector" style={across(`template-${family.id}`, cards)} aria-labelledby={`template-${family.id}`}>
                <header className="patches__family-head">
                  <h3 id={`template-${family.id}`}>{family.label}</h3>
                  <span className="patches__count">{cards.length}</span>
                  {family.description && <p>{datesInText(family.description)}</p>}
                </header>
                {renderGroup(`template-${family.id}`, family.label, cards)}
              </section>
            ))}
          </div>
        )
        : sectors.map(({ sector, orgs }) => {
          const visibleOrgs = orgs.map((org) => ({ org, cards: shown.filter((entry) => entry.org.id === org.id) })).filter(({ cards }) => cards.length)
          if (!visibleOrgs.length) return null
          return (
            <section key={sector.id} className="patches__sector" aria-labelledby={`sector-${sector.id}`}>
              <h3 id={`sector-${sector.id}`} className="patches__sector-name">{sector.name}</h3>
              <div className="patches__orgs">
                {visibleOrgs.map(({ org, cards }) => (
                  <section key={org.id} className="patches__org" style={across(`org-${org.id}`, cards)} aria-labelledby={`org-${org.id}`}>
                    <header className="patches__org-head">
                      <h4 id={`org-${org.id}`}>
                        {/* Narrows the catalogue to this organization: the ones above it go, and its
                            heading stays under the finger as far as the page allows (holdScroll.js). */}
                        <a href={hrefFor({ org: org.id, patch: null })} onClick={(event) => { if (isPlainClick(event)) { event.preventDefault(); holdScroll(event.currentTarget); selectFilter({ org: org.id }) } }}>{org.name}</a>
                      </h4>
                      <span className="patches__count">{cards.length}</span>
                    </header>
                    {renderGroup(`org-${org.id}`, org.name, cards)}
                  </section>
                ))}
              </div>
            </section>
          )
        })}
    </section>
  )
}
