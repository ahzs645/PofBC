import { geoArea, geoConicConformal, geoPath } from 'd3-geo'

// D3 uses the opposite exterior-ring winding from RFC 7946 GeoJSON. Normalize
// a copy for projection so a BC polygon does not render as the rest of the globe.
export function forSphericalDrawing(feature) {
  const orientPolygon = (coordinates) => geoArea({ type: 'Polygon', coordinates }) > 2 * Math.PI
    ? coordinates.map((ring) => [...ring].reverse()) : coordinates
  const geometry = feature.geometry
  if (!geometry) return feature
  if (geometry.type === 'Polygon') return { ...feature, geometry: { ...geometry, coordinates: orientPolygon(geometry.coordinates) } }
  if (geometry.type === 'MultiPolygon') return { ...feature, geometry: { ...geometry, coordinates: geometry.coordinates.map(orientPolygon) } }
  return feature
}

export function prepareMap(collection, width = 800, height = 650) {
  const features = (collection?.features ?? []).filter((feature) => feature.geometry).map(forSphericalDrawing)
  if (!features.length) return { features: [], path: () => '', width, height }
  const projection = geoConicConformal().parallels([50, 58.5]).rotate([126, 0]).center([0, 54])
    .fitExtent([[24, 24], [width - 24, height - 24]], { type: 'FeatureCollection', features })
  return { features, projection, path: geoPath(projection).digits(2), width, height }
}
