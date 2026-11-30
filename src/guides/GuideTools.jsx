// This host supplies pack loading, navigation and asset URLs. The shared components own the
// measurements, templates and exports, so the two sites use the same implementation.
import { lazy, Suspense, useEffect, useState } from 'react'
import { SiteLink, useNavigate } from '../site/navigation.jsx'
import { Select } from '../site/ui/Select.jsx'
import { GUIDE_BRANDS, guideManualParams, guideToolParams } from './guideTools.js'
import { loadGuidePack } from './guidePack.js'

const GuideBuilder = lazy(() => import('brandkit/guide-builder').then((module) => ({ default: module.GuideBuilder })))
const ConnectedManual = lazy(() => import('brandkit/connected-manual').then((module) => ({ default: module.ConnectedManual })))

export const GuideTools = ({ options, manualBase }) => {
  const navigate = useNavigate()
  const [pack, setPack] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    setPack(null)
    setError('')
    loadGuidePack(options.brandId).then(
      (value) => { if (active) setPack(value) },
      (failure) => { if (active) setError(failure.message) }
    )
    return () => { active = false }
  }, [options.brandId, attempt])

  const go = (params) => {
    if (navigate) navigate(params)
    else globalThis.location.search = new URLSearchParams(params).toString()
  }
  const openManual = (bookId, pageId) => go(guideManualParams({ bookId, pageId }))
  const close = () => go(guideManualParams(options))
  return (
    <section className="guide-tools" aria-label="Guide templates and connected diagrams">
      <header className="guide-tools__header">
        <SiteLink className="button button--quiet" to={guideManualParams(options)}>← Visual guides</SiteLink>
        <label className="guide-tools__brand">
          <span>Brand</span>
          <Select value={options.brandId} onChange={(brandId) => go(guideToolParams({ ...options, brandId, bookId: undefined, pageId: undefined, diagramId: undefined }))}>
            {GUIDE_BRANDS.map((brand) => <option key={brand.id} value={brand.id}>{brand.label}</option>)}
          </Select>
        </label>
        <nav className="guide-tools__tabs" aria-label="Guide tool">
          <SiteLink className="button button--quiet" aria-current={options.tool === 'builder' ? 'page' : undefined} to={guideToolParams({ ...options, tool: 'builder' })}>Guide templates</SiteLink>
          <SiteLink className="button button--quiet" aria-current={options.tool === 'connected' ? 'page' : undefined} to={guideToolParams({ ...options, tool: 'connected' })}>Connected diagrams</SiteLink>
        </nav>
      </header>
      {error ? (
        <div className="guide-tools__message" role="alert"><p>{error}</p><button type="button" className="button" onClick={() => setAttempt((value) => value + 1)}>Retry loading the pack</button></div>
      ) : !pack ? <p className="guide-tools__message" role="status">Loading the brand pack and its fonts…</p> : (
        <Suspense fallback={<p className="guide-tools__message" role="status">Opening the guide tools…</p>}>
          {options.tool === 'connected' ? (
            <ConnectedManual brand={pack.brand} fonts={pack.fonts} manualBase={manualBase} openManual={openManual} initialDiagramId={options.diagramId} />
          ) : (
            <GuideBuilder
              brand={pack.brand} fonts={pack.fonts} initialMode={options.mode}
              initialBookId={options.bookId} initialPageId={options.pageId}
              manualBase={manualBase} openManual={openManual} onClose={close}
            />
          )}
        </Suspense>
      )}
    </section>
  )
}
