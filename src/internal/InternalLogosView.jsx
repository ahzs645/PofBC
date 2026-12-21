// Departmental Logos: the index of departments, and each department's pages.
//
// Every page is an address (internalPlaces.js), reached through the site's navigation, so Back,
// Forward, a new tab and a reload all return to it. The view reads its page from the address when
// it opens — the App opens it afresh on every visit — and rewrites an older form of the address to
// the page's own, in place.

import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ForestLogo } from './ForestArtwork.jsx'
import { FOREST_LOGOS } from './forestLogos.js'
import { DEPARTMENT_INDEX, departmentPlace, FORESTS, internalPlaceUrl, PROGRAM_INDEX, resolveInternalPlace } from './internalPlaces.js'
import { SiteLink } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { readAddressText } from '../site/useAddressText.js'
import './internal.css'

// The departments' marks are the gallery's own records, so they and their renderers load with it.
const DepartmentCollection = lazy(() => import('./DepartmentCollection.jsx'))
const DepartmentCover = lazy(() => import('./DepartmentCollection.jsx').then((module) => ({ default: module.DepartmentCover })))
const ForestsCollection = lazy(() => import('./ForestsCollection.jsx'))

const FOREST_COVER = FOREST_LOGOS.find(({ id }) => id === FORESTS)

/** A department on the index: its cover, its name, and what it holds, as one link. */
const DepartmentCard = ({ id, title, note }) => (
  <SiteLink to={departmentPlace(id)} className="gallery__collection" aria-label={`Open ${title}`}>
    <span className="gallery__art gallery__art--cover" data-ground="page">
      {id === FORESTS
        ? <ForestLogo item={FOREST_COVER} name={title} decorative />
        : <Suspense fallback={<span role="status">Loading logo…</span>}><DepartmentCover id={id} /></Suspense>}
    </span>
    <span className="gallery__collection-text">
      <span className="gallery__collection-title">{title} <span aria-hidden="true">→</span></span>
      <span className="gallery__note">{note}</span>
    </span>
  </SiteLink>
)

const DepartmentIndex = ({ missing }) => {
  const heading = useRef(null)
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])
  return (
    <section className="internal-logos gallery" aria-label="Departmental Logos">
      {missing && <RecordNotFound noun={missing} />}
      <section className="gallery__shelf gallery__category" aria-labelledby="internal-departments">
        <div className="gallery__category-head">
          <h2 id="internal-departments" ref={heading} tabIndex={-1} className="gallery__category-title">Departments, ministries and branches</h2>
        </div>
        <p className="gallery__intro gallery__shelf-intro">{DEPARTMENT_INDEX.length} collections, oldest first</p>
        <div className="gallery__collections">
          {DEPARTMENT_INDEX.map((department) => <DepartmentCard key={department.id} {...department} />)}
        </div>
      </section>
      <section className="gallery__shelf gallery__category" aria-labelledby="internal-programs">
        <div className="gallery__category-head">
          <h2 id="internal-programs" className="gallery__category-title">Programs and services</h2>
        </div>
        <p className="gallery__intro gallery__shelf-intro">
          {PROGRAM_INDEX.length} collections · <SiteLink to={{ view: 'initiatives' }}>Campaigns and initiatives →</SiteLink>
        </p>
        <div className="gallery__collections">
          {PROGRAM_INDEX.map((program) => <DepartmentCard key={program.id} {...program} />)}
        </div>
      </section>
    </section>
  )
}

/**
 * The page the address names; an older form of its address is rewritten to its own, in place.
 * `missing` says what the address asked for that is not here, read before it is rewritten.
 */
const placeInAddress = () => {
  const [department, mark] = ['internal', 'internal-logo'].map((key) => readAddressText(key))
  const href = globalThis.location?.href
  const rewritten = href && internalPlaceUrl(href)
  if (rewritten) globalThis.history?.replaceState(globalThis.history.state, '', rewritten)
  const place = resolveInternalPlace(Object.fromEntries(new URLSearchParams(globalThis.location?.search ?? '')))
  return { ...place, missing: department && !place.department ? 'Department' : mark && !place.mark ? 'Logo' : null }
}

export const InternalLogosView = ({ onOpenInGenerator }) => {
  // Read once: the App opens this view afresh for every page.
  const [{ department, mark, variant, mode, chapter, missing }] = useState(placeInAddress)
  // A department's page names itself in the tab.
  usePageTitle(department ? null : missing && `${missing} not found`)
  const notice = missing && <RecordNotFound noun={missing} />
  if (department === FORESTS) {
    return <>{notice}<Suspense fallback={<p className="gallery__intro" role="status">Loading forests…</p>}><ForestsCollection logoId={mark} variantId={variant} mode={mode} chapterId={chapter} /></Suspense></>
  }
  if (department) {
    return <>{notice}<Suspense fallback={<p className="gallery__intro" role="status">Loading logos…</p>}><DepartmentCollection id={department} markId={mark} onOpenInGenerator={onOpenInGenerator} /></Suspense></>
  }
  return <DepartmentIndex missing={missing} />
}
