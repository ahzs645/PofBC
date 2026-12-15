import { useEffect, useState } from 'react'
import { HealthAtlasMap } from '../health/HealthAtlasMap.jsx'
import { areaById } from './serviceAreas.js'
import '../health/healthStory.css'

async function load(path, signal) {
  const response = await fetch(`${import.meta.env.BASE_URL}${path}.geojson`, { signal })
  if (!response.ok) throw new Error('Missing map data')
  const data = await response.json()
  if (data.type !== 'FeatureCollection' || !data.features?.length) throw new Error('Invalid map data')
  return data
}

// Only the two open administrative outlines can be fetched. The health atlas supplies
// the unlabelled land background and the same camera, theme and selection controls.
export default function PoliceAtlas({ layer, selectedId, onSelect }) {
  const [data, setData] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    Promise.all([
      load('health-geography/boundaries/authorities-2001', signal),
      load(`police-geography/${layer}`, signal)
    ]).then(([base, regions]) => {
      for (const { properties } of regions.features) {
        const area = areaById.get(properties.id)
        if (area?.layer !== layer) throw new Error('Unknown map area')
        properties.colour = area.colour
      }
      if (!signal.aborted) setData({ base, regions })
    }).catch(() => { if (!signal.aborted) setData({ error: true }) })
    return () => controller.abort()
  }, [layer, attempt])
  if (data?.error) return <p role="alert">The outlines could not be loaded. The place list still works.{' '}
    <button className="police__text-button" onClick={() => { setData(null); setAttempt(attempt + 1) }}>Retry map</button></p>
  if (!data) return <p role="status">Loading outlines…</p>
  return <div className="hm police-map__atlas">
    <HealthAtlasMap {...data} selectedId={selectedId} onSelect={onSelect} showPoints
      frameworkLabel={layer === 'reserves' ? 'Scheduled reserves' : 'Municipal policing'} />
  </div>
}
