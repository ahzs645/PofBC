// Only the page references and illustration list belong in the search index.
// Artwork is loaded on demand, for both the archive and current examples.
import sources from '../../../research/road-signs/plate-sources.json'
import workZones from '../../../research/road-signs/plates-1999.json'
import manual from '../../../research/road-signs/plates-2000.json'
import roadSense from '../../../research/road-signs/plates-2004.json'
import graphicIndex from '../../../research/road-signs/plates-2016.json'

export const editions = {
  '1999': {
    ...workZones,
    title: 'Traffic Control Manual for Work on Roadways',
    date: () => '1999',
    load: () => import('./plates/1999.json')
  },
  '2000': {
    ...manual,
    title: 'Manual of Standard Traffic Signs & Pavement Markings',
    date: () => '2000-09',
    load: () => import('./plates/2000.json')
  },
  '2004': {
    ...roadSense,
    title: 'RoadSense for Drivers',
    date: () => '2004',
    load: () => import('./plates/2004.json')
  },
  '2016': {
    ...graphicIndex,
    title: 'Standard Traffic Signs, graphic index',
    date: page => page < 30 ? '2016-11' : '2016-12',
    load: () => import('./plates/2016.json')
  }
}

export function plateSource(edition, page) {
  const { title, source } = editions[edition]
  return { title: title + ', PDF page ' + page, url: sources[source].url + '#page=' + page }
}

export const originalPlates = new Map()
for (const [edition, { records }] of Object.entries(editions)) {
  for (const row of records) {
    // A comparison can be a different edition, number, legend or symbol.
    // Only explicitly checked matches may supply the current drawing.
    if (row.current) originalPlates.set(row.comparison, { edition, ...row })
  }
}

export async function plateArtwork(edition, code) {
  const entries = (await editions[edition].load()).default
  return entries[code]
}
