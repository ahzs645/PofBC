// SignForge's offline report with this site's street-name signs added to it:
//
//   node scripts/road-signs/export.mjs /path/to/review
import { build } from 'esbuild'
import { cpSync, existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { exportReport } from '../../vendor/signforge/scripts/export.mjs'

if (!process.argv[2]) throw Error('Pass a destination directory for the report')
const destination = resolve(process.argv[2])
const vendor = resolve('vendor/sheetmetalsigns')
const { outputFiles: [entry] } = await build({
  entryPoints: ['src/road-signs/catalogue.js'],
  alias: { 'signforge/bc': resolve('vendor/signforge/src/embed/bc.js'), 'sheetmetalsigns/bc': vendor + '/src/british-columbia.ts' },
  loader: { '.svg': 'text' }, bundle: true, format: 'esm', write: false
})
const { STREET_SIGNS } = await import('data:text/javascript;base64,' + Buffer.from(entry.contents).toString('base64'))
const scores = JSON.parse(readFileSync('src/road-signs/streetScores.json'))

await exportReport(destination, [{
  label: 'Street names',
  records: STREET_SIGNS,
  fontFile: ({ file }) => {
    const local = resolve('src/road-signs/fonts', file)
    return existsSync(local) ? local : vendor + '/fonts/' + file
  },
  describe: ({ id, limitations, evidence }) => {
    const ref = scores[id]
    return ref ? { source: ref.source, note: limitations, example: Object.values(ref.sample).join(' / '), before: ref.beforeOverlap, method: ref.sourceType } : { method: evidence }
  }
}], '<a href="research/street-audit.csv">Street audit</a>')

cpSync('research/road-signs', destination + '/research', { recursive: true })
for (const face of ['noto-sans', 'overpass', 'archivo-narrow', 'MetroSong']) {
  cpSync(`${vendor}/fonts/${face}-OFL.txt`, `${destination}/licences/${face}-OFL.txt`)
}
cpSync(vendor + '/fonts/roboto-slab-Apache.txt', destination + '/licences/roboto-slab-Apache.txt')
cpSync('src/road-signs/fonts/noto-sans-gurmukhi-OFL.txt', destination + '/licences/noto-sans-gurmukhi-OFL.txt')
