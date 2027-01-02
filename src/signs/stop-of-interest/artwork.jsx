import { lazy, useEffect, useRef } from 'react'
import { describe, plaques } from './signs.js'

const model = lazy(() => import('./PlaqueModel.jsx'))
let bc150
function anniversaryVector () {
  if (!bc150) {
    bc150 = fetch(import.meta.env.BASE_URL + 'identity-collected/bc-150-years/bc-150-years.svg')
      .then(response => {
        if (!response.ok) throw new Error('Missing BC150 artwork')
        return response.text()
      })
      .catch(error => { bc150 = null; throw error })
  }
  return bc150
}

async function artwork (record) {
  const [{ draw, asSvg }, anniversary] = await Promise.all([
    import('./drawing.js'),
    record.family === 'bc150' ? anniversaryVector() : null
  ])
  const drawing = draw(record, anniversary)
  return { drawing, svgRaw: asSvg(record, drawing) }
}

// The shelf may hold hundreds of inscriptions. Only build an outlined
// elevation when the card approaches the viewport. Release it on unmount.
function Preview ({ record }) {
  const ref = useRef(null)
  useEffect(() => {
    let url
    let cancelled = false
    const img = ref.current
    const load = async () => {
      const { svgRaw } = await artwork(record)
      if (cancelled) return
      url = URL.createObjectURL(new Blob([svgRaw], { type: 'image/svg+xml' }))
      img.src = url
    }
    let observer
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return
        observer.disconnect()
        load().catch(() => { img.alt = record.title })
      }, { rootMargin: '320px' })
      observer.observe(img)
    } else load().catch(() => { img.alt = record.title })
    return () => {
      cancelled = true
      observer?.disconnect()
      if (url) URL.revokeObjectURL(url)
    }
  }, [record])
  return <img ref={ref} alt="" />
}

const perRecord = fn => Object.fromEntries(Object.entries(plaques).map(([id, r]) => [id, fn(r)]))
export const plaqueThumbs = perRecord(record => <Preview record={record} />)
export const plaqueLoaders = perRecord(record => async () => {
  const { drawing, svgRaw } = await artwork(record)
  return { ...describe(record, drawing), model, svgRaw }
})
