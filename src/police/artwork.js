import acquisitions from './data/artwork.json' with { type: 'json' }

// Keep the directory independent of the full gallery bundle. The gallery tests check
// these pre-existing specimens and every addition against the underlying files.
const held = {
  'new-westminster-police': [
    'identity-collected/police/new-westminster-police-official-crest.svg',
    'https://www.nwpolice.org/'
  ],
  'saanich-police': [
    'identity-collected/police/saanich-police-crest-2024-native.svg',
    'https://saanichpolice.ca/wp-content/uploads/2025/09/2024-Annual-Report-Final-Version.pdf#page=1'
  ],
  'vancouver-police': [
    'identity-collected/police/vancouver-police-badge-monochrome-native.svg',
    'https://vpd.ca/wp-content/uploads/2022/05/2022-2026-vpd-strategic-plan.pdf#page=1'
  ],
  'sub-independent-investigations-office': [
    'identity-collected/sub-independent-investigations-office/iio-colour-2026.svg',
    'https://iiobc.ca/publications/'
  ]
}
export const POLICE_LOGOS = new Map([
  ...Object.entries(held).map(([id, [file, sourcePage]]) => [id, { file, sourcePage, format: 'svg', isVector: true }]),
  // Keep the source crest as Saanich’s lead image when adding its horizontal PNG.
  ...Object.entries(acquisitions.additions).filter(([id]) => !Object.hasOwn(held, id))
    .map(([id, assets]) => [id, assets[0]])
])

export const ARTWORK_LABELS = {
  vector: 'Source vector',
  raster: 'Raster logo',
  shared: 'Shared RCMP identity',
  heraldry: 'Heraldry only',
  lead: 'Source to review',
  missing: 'No artwork held'
}

export function artworkKind(record) {
  const logo = POLICE_LOGOS.get(record.id)
  if (logo) return logo.isVector ? 'vector' : 'raster'
  if (record.category === 'rcmp') return 'shared'
  if (record.artwork.armsHolder) return 'heraldry'
  return record.artwork.url ? 'lead' : 'missing'
}

export const logoForRecord = (record) => POLICE_LOGOS.get(record.category === 'rcmp' ? 'bc-rcmp' : record.id)
