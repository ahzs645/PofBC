import { useEffect, useRef, useState } from 'react'
import { Disclosure } from '../site/Disclosure.jsx'

export function useSvgUrl(svg) {
  const [url, setUrl] = useState(null)
  useEffect(() => {
    if (!svg) { setUrl(null); return undefined }
    const value = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    setUrl(value)
    return () => URL.revokeObjectURL(value)
  }, [svg])
  return url
}

/** Keep the GPU viewer outside the normal 2D route, and release it on every unmount. */
export function IdentificationStage({ frontSvg, widthMm, heightMm, laminate, view, title }) {
  const container = useRef(null)
  const controller = useRef(null)
  const latest = useRef(null)
  const [phase, setPhase] = useState('loading')
  const [error, setError] = useState('')
  latest.current = { frontSvg, widthMm, heightMm, laminate, view }
  const fallback = useSvgUrl(frontSvg)

  useEffect(() => {
    let cancelled = false
    let instance
    import('template-printer/laminated')
      .then(({ mountLaminatedCardPreview }) => {
        if (cancelled || !container.current) return null
        return mountLaminatedCardPreview(container.current, {
          ...latest.current,
          onError: (problem) => { if (!cancelled) { setError(problem?.message || String(problem)); setPhase('failed') } },
        })
      })
      .then(async (result) => {
        if (!result) return
        instance = result
        if (cancelled) { result.dispose(); return }
        controller.current = result
        await result.update(latest.current)
        if (!cancelled) setPhase('ready')
      })
      .catch((problem) => { if (!cancelled) { setError(problem.message); setPhase('failed') } })
    return () => { cancelled = true; instance?.dispose(); controller.current = null }
  }, [])

  useEffect(() => {
    if (!controller.current) return
    let cancelled = false
    Promise.resolve(controller.current.update(latest.current))
      .then(() => { if (!cancelled) { setError(''); setPhase('ready') } })
      .catch((problem) => { if (!cancelled) { setError(problem.message); setPhase('failed') } })
    return () => { cancelled = true }
  }, [frontSvg, widthMm, heightMm, laminate, view])

  return (
    <div className="identification-3d" data-phase={phase}>
      <div className="identification-3d__canvas" ref={container} aria-label={`${title}, laminated card in three dimensions`} />
      {phase === 'loading' && <p className="identification-3d__status" role="status">Preparing the laminated card…</p>}
      {phase === 'failed' && <div className="identification-3d__fallback"><img src={fallback || undefined} alt={title} /><p role="status">3D is unavailable here. The flat artwork remains available.</p><Disclosure summary="Details">{error}</Disclosure></div>}
      <div className="identification-3d__toolbar">
        <span>Drag to turn · scroll to zoom</span>
        <button type="button" disabled={phase !== 'ready'} onClick={() => controller.current?.reset()}>Reset view</button>
        <button type="button" disabled={phase !== 'ready'} onClick={() => controller.current?.flip()}>Turn over</button>
      </div>
      <p className="identification__hint">The reverse is shown as unrecorded. No back artwork was supplied.</p>
    </div>
  )
}
