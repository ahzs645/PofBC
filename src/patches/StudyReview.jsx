import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { cardLabel, cardOf, findPatch, isCard, loadPatchSvg, orgsBySector, variantsOf } from './studyLibrary.js'
import { searchFor, SiteLink } from '../site/navigation.jsx'
import { StudyViewer } from './StudyViewer.jsx'
import { photosOf } from './PatchDetails.jsx'
import { BadgeStudio } from './BadgeStudio.jsx'
import { ReviewFilter, reviewLabels, useArtworkReview } from '../site/ArtworkReview.jsx'
import { downloadBlob } from '../export/exportLogo.js'
import { patchStudies } from './patchStudies.js'
import { artworkChecks } from './patchReference.js'
import { badgeBundle } from './badgeBundle.js'
import { badgeFamilies, readBadge, templateNames } from './badgeDesign.js'
import './studyReview.css'

/** Each collection's view and wording. The view id is also the site view (`?view=`). */
const COLLECTIONS = {
  patches: {
    view: 'patches',
    title: 'Patches',
    placeholder: 'Sheriff, rocker, Parks…',
    noun: 'patches'
  },
  badges: {
    view: 'badges',
    title: 'Badges',
    placeholder: 'Park Ranger, cap badge…',
    noun: 'badges'
  }
}

const sectionsOf = (collection) => orgsBySector(collection)

const read = (collection, sections) => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  // findPatch follows an atlas id merged or absorbed into another patch (S27-O01, R22-O01) to it.
  const patch = findPatch(params.get('specimen') ?? '')
  const orgs = sections.flatMap((s) => s.orgs)
  return {
    org: orgs.some((o) => o.id === params.get('org')) ? params.get('org') : null,
    patch: patch?.collection === collection ? patch.id : null
  }
}

const write = (view, { org, patch }) => {
  if (!globalThis.history?.replaceState) return
  const url = new URL(globalThis.location.href)
  url.searchParams.set('view', view)
  for (const [key, value] of Object.entries({ org, specimen: patch })) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  globalThis.history.replaceState(null, '', url)
}

/** Every word of the query somewhere in the patch's label, medium, organization or id. */
const matcher = (query) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return null
  return (patch, org) => {
    const proposed = patchStudies[patch.id]?.title || ''
    const text = `${cardLabel(patch)} ${patch.label} ${patch.variant ?? ''} ${patch.id} ${patch.medium} ${org.name} ${proposed}`.toLowerCase()
    return words.every((word) => text.includes(word))
  }
}

const isPlainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

/** @param {{ collection?: 'patches' | 'badges' }} props */
export const StudyReview = ({ collection = 'patches' }) => {
  const copy = COLLECTIONS[collection]
  const SECTIONS = useMemo(() => sectionsOf(collection), [collection])
  // Counted as cards: a variant group is one.
  const total = SECTIONS.reduce((n, s) => n + s.orgs.reduce((m, o) => m + o.patches.filter(isCard).length, 0), 0)
  const orgCount = SECTIONS.reduce((n, s) => n + s.orgs.length, 0)
  const [place, setPlace] = useState(() => read(collection, SECTIONS))
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const cards = useRef({})
  const badges = collection === 'badges'
  const review = useArtworkReview(collection)
  const [family, setFamily] = useState('')
  const [status, setStatus] = useState('')
  // A changed review status takes effect on returning to the list. Keep the
  // current sequence stable while the reviewer works through the selection.
  const [queue, setQueue] = useState(null)
  const [startInStudy, setStartInStudy] = useState(() => Boolean(patchStudies[place.patch]))
  const [packing, setPacking] = useState(false)
  const [error, setError] = useState('')

  const go = useCallback((next) => {
    setPlace(next)
    write(copy.view, next)
  }, [copy.view])

  const sections = useMemo(() => {
    const matches = matcher(deferredQuery)
    return SECTIONS
      .map(({ sector, orgs }) => ({
        sector,
        orgs: orgs
          .filter((org) => !place.org || org.id === place.org)
          .map((org) => {
            // Keep one card per group, opening on the first matching variant.
            const patches = []
            const designs = []
            for (const card of org.patches.filter(isCard)) {
              const members = (variantsOf(card)?.members ?? [card]).filter((p) =>
                (!family || badgeFamilies[p.family] === family) &&
                (!status || (review.records[p.id]?.status || 'pending') === status) &&
                (!matches || matches(p, org)))
              if (!members.length) continue
              patches.push(members[0])
              designs.push(...members)
            }
            return { org, patches, designs }
          })
          .filter(({ patches }) => patches.length > 0)
      }))
      .filter(({ orgs }) => orgs.length > 0)
  }, [SECTIONS, deferredQuery, place.org, family, status, review.records])
  const shown = sections.reduce((n, { orgs }) => n + orgs.reduce((m, { patches }) => m + patches.length, 0), 0)
  const results = sections.flatMap(({ orgs }) => orgs.flatMap(({ patches }) => patches))

  // The index groups variants, but a source review must visit individual
  // designs, including a secondary colourway that has its own reference.
  const designs = sections.flatMap(({ orgs }) => orgs.flatMap((o) => o.designs))
  const referenced = designs.filter((p) => p.sourceUrl)
  const flagged = Object.keys(artworkChecks).map((id) => referenced.find((p) => p.id === id)).filter(Boolean)
  const studies = Object.keys(patchStudies).map((id) => referenced.find((p) => p.id === id)).filter(Boolean)
  const reviewPatches = (items, showStudies = false) => {
    setStartInStudy(showStudies)
    setQueue(items)
    go({ org: place.org, patch: items[0].id })
  }

  const downloadBadges = async () => {
    setError('')
    setPacking(true)
    try {
      const font = await import('../fonts/generated/outlines.js')
      const models = await Promise.all(results.map(async (patch) => readBadge(await loadPatchSvg(patch), patch)))
      const zip = await badgeBundle(models, review.records, { ...font.default, standIn: font.standIn })
      downloadBlob(zip, 'bc-badges.zip')
    } catch {
      setError('Could not prepare the ZIP. Retry or open a badge to save it individually.')
    } finally {
      setPacking(false)
    }
  }
  const start = (patch) => {
    if (badges) setQueue(results)
    go({ org: place.org, patch: patch.id })
  }
  const open = place.patch ? findPatch(place.patch) : null
  // Badge review follows the filtered list across organizations.
  const openOrg = open ? SECTIONS.flatMap((s) => s.orgs).find((o) => o.id === open.orgId) : null

  // Back from a patch lands on its card.
  const close = useCallback(() => {
    const id = cardOf(findPatch(place.patch)).id
    setQueue(null)
    setStartInStudy(false)
    go({ org: place.org, patch: null })
    requestAnimationFrame(() => cards.current[id]?.focus())
  }, [go, place.org, place.patch])

  useEffect(() => { if (!open) return; globalThis.scrollTo?.({ top: 0 }) }, [open])

  const back = (
    <SiteLink className="button button--ghost" to={{ view: collection, patch: open?.id }}>
      ← {badges ? 'Badge catalogue' : 'Patch catalogue'}
    </SiteLink>
  )
  if (open) {
    // Stepping goes card to card; a variant sits at its card's place.
    const candidates = queue ?? results
    const sequence = (badges || queue) && candidates.some((p) => p.id === open.id)
    const siblings = sequence ? candidates : openOrg.patches.filter(isCard)
    const at = siblings.findIndex((p) => p.id === (sequence ? open.id : cardOf(open).id))
    const Viewer = badges ? BadgeStudio : StudyViewer
    return (
      <>
        {back}
        <Viewer
          key={queue && !badges ? 'patch-review' : cardOf(open).id}
          review={review}
          startInStudy={startInStudy}
          queueIds={queue && !badges ? queue.map((p) => p.id) : undefined}
          patch={open}
          org={openOrg}
          position={{ index: at, count: siblings.length }}
          previous={at > 0 ? siblings[at - 1] : null}
          next={at < siblings.length - 1 ? siblings[at + 1] : null}
          onOpen={(patch) => go({ org: place.org, patch: patch.id })}
          onClose={close}
          noun={copy.noun}
        />
      </>
    )
  }

  return (
    <section className="review-patches" aria-label={copy.title}>
      {back}
      <div className="review-patches__intro">
        <h2>{badges ? 'Badge studio' : 'Patch review'} <span className="review-patches__count">{total}</span></h2>
        {!badges && <div className="badge-intro">
          <p>This review includes earlier drawings, print references and colour studies. {referenced.length} of {designs.length} designs in this selection have a direct source.
            Compare the embroidery with its reference and vector, including individual variants.</p>
          <div className="patch-review-actions">
            <button type="button" className="button button--primary" disabled={!referenced.length} onClick={() => reviewPatches(referenced)}>Review {referenced.length} with sources</button>
            <button type="button" className="button" disabled={!designs.length} onClick={() => reviewPatches(designs)}>Review all {designs.length}</button>
            {flagged.length > 0 && <button type="button" className="button" onClick={() => reviewPatches(flagged)}>Review {flagged.length} flagged</button>}
            {studies.length > 0 && <button type="button" className="button" onClick={() => reviewPatches(studies, true)}>Compare {studies.length} {studies.length === 1 ? 'study' : 'studies'}</button>}
          </div>
        </div>}
        {badges && <div className="badge-intro">
          <p>Use the original atlas templates to compare the photograph and adapt the drawing in Build. Save a recipe to reuse your design.</p>
          <div className="badge-actions">
            <button className="button button--primary" type="button" disabled={!shown}
              onClick={() => start(results[0])}>
              Review {shown} {shown === 1 ? 'badge' : 'badges'} →
            </button>
            <button className="button" type="button" disabled={!shown || packing} onClick={downloadBadges}>
              {packing ? 'Preparing ZIP…' : 'Download badge ZIP'}
            </button>
            <SiteLink to={{ view: 'gallery', logos: 'raster-review' }}>Compare logo rasters</SiteLink>
          </div>
        </div>}
        {error && <p role="alert">{error}</p>}
        <div className="review-patches__filters">
          <label className="review-patches__filter">
            <span>Organization</span>
            <select value={place.org ?? ''} onChange={(event) => go({ org: event.target.value || null, patch: null })}>
              <option value="">All {orgCount} organizations</option>
              {SECTIONS.map(({ sector, orgs }) => (
                <optgroup key={sector.id} label={sector.name}>
                  {orgs.map((org) => <option key={org.id} value={org.id}>{org.name} ({org.patches.filter(isCard).length})</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          {badges && <label className="review-patches__filter badge-filter">
            <span>Template</span>
            <select value={family} onChange={(e) => setFamily(e.target.value)}>
              <option value="">All {Object.keys(templateNames).length} templates</option>
              {Object.entries(templateNames).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
          </label>}
          <label className="review-patches__filter badge-filter">
            <span>Review</span>
            <ReviewFilter value={status} onChange={setStatus} />
          </label>
          <label className="review-patches__filter review-patches__filter--grow">
            <span>Search</span>
            <input
              type="search"
              value={query}
              placeholder={copy.placeholder}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
      </div>

      {shown === 0 && <p className="review-patches__empty" role="status">No {copy.noun} match these filters.</p>}

      {sections.map(({ sector, orgs }) => (
        <section key={sector.id} className="review-patches__sector" aria-labelledby={`sector-${sector.id}`}>
          <h3 id={`sector-${sector.id}`} className="review-patches__sector-name">{sector.name}</h3>
          {orgs.map(({ org, patches }) => (
            <section key={org.id} className="review-patches__org" aria-labelledby={`org-${org.id}`}>
              <header className="review-patches__org-head">
                <h4 id={`org-${org.id}`}>
                  <a
                    href={searchFor({ view: copy.view, review: 'artwork', org: org.id })}
                    onClick={(event) => { if (isPlainClick(event)) { event.preventDefault(); go({ org: org.id, patch: null }) } }}
                  >
                    {org.name}
                  </a>
                </h4>
                <span className="review-patches__count">{patches.length === org.patches.filter(isCard).length ? patches.length : `${patches.length} of ${org.patches.filter(isCard).length}`}</span>
                {/* The organization's description is written for its patches. */}
                {org.description && copy.view === 'patches' && <p>{org.description}</p>}
              </header>
              <div className="review-patches__grid">
                {patches.map((patch) => (
                  <a
                    key={patch.id}
                    ref={(element) => { cards.current[cardOf(patch).id] = element }}
                    className="review-patches__card"
                    href={searchFor({ view: copy.view, review: 'artwork', org: place.org, specimen: patch.id })}
                    onClick={(event) => { if (isPlainClick(event)) { event.preventDefault(); start(patch) } }}
                  >
                    <span className="review-patches__thumb">
                      <img src={patch.previewUrl} alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="review-patches__card-text">
                      <span className="review-patches__title">{cardLabel(patch)}</span>
                      {patchStudies[patch.id]?.title && <span className="review-patches__medium">Study · {patchStudies[patch.id].title}</span>}
                      <span className="review-patches__medium">
                        {patch.medium}
                        {badges && ' · ' + templateNames[badgeFamilies[patch.family]]}
                        {(badges || review.records[patch.id]?.status) && ' · ' + reviewLabels[review.records[patch.id]?.status || 'pending']}
                        {variantsOf(patch) && ` · ${variantsOf(patch).members.length} variants`}
                        {photosOf(patch).length > 1 && ` · seen in ${photosOf(patch).length} photos`}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </section>
      ))}
    </section>
  )
}
