// Collect the curators’ review flags and notes, without reclassifying the art.
import { readFileSync, statSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { relative, resolve, sep } from 'node:path'
import { ACQUISITION_DIR, CATALOGUE_DIR, HOLDERS, PROVINCE_SPECIMENS, provinceStoryEntries } from '../../src/arms/armsData.js'
import { provinceReview } from '../../src/arms/provinceReview.js'
import arms from '../../src/arms/reconstructions.json' with { type: 'json' }
import provincial from '../../src/arms/provinceDrawings.json' with { type: 'json' }
import { CROWN_MARKS } from '../../src/assets/crownMarks.js'
import { collectionById, findGalleryEntry } from '../../src/gallery/collections.js'
import { artworkFamilies } from '../../src/gallery/artworkRelationships.js'
import { UNSETTLED_LOGOS } from '../../src/gallery/logoFamilies.js'
import gallery from '../../src/gallery/rasterReconstructions.json' with { type: 'json' }
import { NATIONS } from '../../src/nations/nations.js'
import { artworkLinks, versionName } from '../../src/nations/logoVariants.js'

const root = fileURLToPath(new URL('../../', import.meta.url))
const dir = resolve(root, 'research/identity/arms-review-2026-12-27')
const lines = []
const save = name => {
  const out = resolve(dir, name)
  const index = lines.join('\n')
  if (process.argv.includes('--write')) writeFileSync(out, index)
  else if (readFileSync(out, 'utf8') !== index) throw new Error('Run node artwork/reconstruction/review-index.mjs --write')
  lines.length = 0
}
const text = value => value.replaceAll('|', '&#124;').replace(/\s+/g, ' ').trim()
const link = (label, path) => {
  const target = resolve(root, path)
  if (!statSync(target).isFile()) throw new Error(path)
  const url = relative(dir, target).split(sep).map(encodeURIComponent).join('/')
  return `[${text(label)}](${url})`
}
const table = (columns, rows) => {
  const line = row => '| ' + row.map(text).join(' | ') + ' |'
  lines.push(line(columns), line(columns.map(() => '---')), ...rows.map(line), '')
}
const original = item => item.original ? `${ACQUISITION_DIR}/assets/${item.original}` : `src/arms/images/${item.file}`
const pair = (source, drawing) => link('Source', source) + ' · ' + link('SVG', 'public/' + drawing.file)
const specimenPath = item => `${CATALOGUE_DIR}/reference/${item.image}`
const story = provinceStoryEntries()
const markFile = (id, title) => {
  const entry = findGalleryEntry(id)
  const version = entry.versions?.find(file => file.id === id && id !== entry.id)
  const asset = version ?? entry.asset
  return link(title ?? entry.label, asset ? 'public/' + asset.file : CROWN_MARKS[entry.mark].source)
}

// The register painting is also a numbered specimen. An existing official
// vector or an earlier supplied reconstruction can stand in for a new file.
const provincialFiles = item => {
  if (item.image.endsWith('.svg')) return link('Supplied SVG', specimenPath(item))
  const drawing = provincial[item.id]
  if (drawing) return pair(specimenPath(item), drawing)
  const entry = story.find(e => e.files.some(file => file.id === item.id))
  if (entry.lead.vector) return link('Print', specimenPath(item)) + ' · ' + link('Source SVG', original(entry.lead.item))
  const later = story.find(e => e.follows === item.number)
  if (later) return link('Source', specimenPath(item)) + ' · ' + link(`No. ${later.number}`, specimenPath(later.lead))
  const same = entry.files.find(file => arms[file.id])
  return pair(specimenPath(item), arms[same.id])
}

const flagged = HOLDERS.flatMap(holder => holder.artwork
  .filter(item => arms[item.id]?.attention)
  .map(item => ({ holder, item, drawing: arms[item.id] })))
const preliminary = Object.entries(gallery).filter(([, drawing]) => drawing.preliminary)
const studies = NATIONS.flatMap(nation => nation.logos
  .filter(logo => logo.reconstruction?.attention)
  .map(logo => ({ nation, logo })))
const questions = Object.values(provinceReview).filter(review => review.attention).length

lines.push('# Artwork review', '',
  'Open the source and SVG together to check the detail described in each row. On the site, inspect the 50% overlay and the two images separately. A [shared file](shared.md) can appear in several rows when the printed examples differ.', '',
  'The [Energy Commission seal](../../../public/identity-collected/reconstructions/energy-commission-seal.svg) uses [No. 33](../arms-variants-2026-11-14/reference/reconstruction-colour-ornate.svg) in one ink. See [the four impressions and the evidence for reuse](README.md#the-commission-seal-and-no-33).', '',
  `- [Provincial specimens](#provincial-specimens) · ${PROVINCE_SPECIMENS.length} specimens, ${questions} marked for closer review`,
  `- [Armorial details](#armorial-details) · ${flagged.length} flagged examples across ${new Set(flagged.map(row => row.drawing.file)).size} distinct drawings`,
  `- [Gallery drawings](#gallery-drawings) · ${preliminary.length} marked preliminary`,
  `- [Similar marks](#similar-marks) · ${UNSETTLED_LOGOS.length} comparisons where the evidence is inconclusive`,
  `- [First Nations](#first-nations) · ${studies.length} provisional drawings marked for closer review, from ${new Set(studies.map(row => row.nation.id)).size} Nations`, '',
  '## Provincial specimens', '',
  'A bold number marks a detail that needs closer review. The final column points to other numbers in the same catalogue.', '')
table(['No.', 'Specimen', 'Files', 'Detail', 'Compare'], PROVINCE_SPECIMENS.map(item => {
  const review = provinceReview[item.number]
  const related = new Set(review.links)
  for (const entry of story) {
    if (entry.follows === item.number) related.add(entry.number)
    if (entry.number === item.number && entry.follows) related.add(entry.follows)
  }
  return [review.attention ? `**${item.number}**` : String(item.number), item.title, provincialFiles(item), review.note,
    [...related].sort((a, b) => a - b).join(', ') || '—']
}))

lines.push('## Armorial details', '',
  'The [armorial register](../../../src/arms/reconstructions.json) records the source of each drawing and identifies shared parts. A flag applies to the particular impression shown.', '')
table(['Holder', 'Example', 'Files', 'Detail'], flagged.map(({ holder, item, drawing }) =>
  [holder.name, item.title, pair(original(item), drawing), drawing.note]))

lines.push('## Gallery drawings', '',
  'These drawings carry a preliminary label. A published vector may also be available for a different printing or colour.', '')
table(['Mark', 'Files', 'Detail'], preliminary.map(([id, drawing]) => {
  const entry = findGalleryEntry(id)
  const file = entry.versions.find(version => version.id === drawing.sourceId)
  const owner = (collectionById(entry.owner) ?? collectionById('collected-' + entry.owner))?.label
  const title = owner && !entry.label.includes(owner) ? owner + ' · ' + entry.label : entry.label
  const version = id.endsWith('-stacked') ? 'Stacked' : id.endsWith('-horizontal') ? 'Horizontal' : file.versionLabel
  return [version && version !== 'Published image' ? title + ' · ' + version : title, pair('public/' + file.file, drawing), drawing.fidelityNote]
}))

lines.push('## Similar marks', '',
  'These examples remain separate in the gallery. See [the related artwork records](shared.md) for the details that can be shared.', '')
table(['Examples', 'What to compare'], UNSETTLED_LOGOS.map(group => {
  const examples = group.entries.map(id => markFile(id))
  return [examples.join(' · '), group.comparison]
}))

lines.push('## First Nations', '',
  'Each Nation’s published file remains available separately. The SVG studies are unofficial. The [catalogue](../../first-nations/CATALOGUE.md) lists all Nations, including [those without a verified file](../../first-nations/open-leads-2026-12-27.md).', '')
table(['Nation', 'Example', 'Files', 'Detail'], studies.map(({ nation, logo }) =>
  [nation.name, versionName(nation, logo), pair('public/' + logo.file, logo.reconstruction), logo.reconstruction.note]))
save('review.md')

const shared = NATIONS.flatMap(nation => nation.logos.flatMap(logo => {
  const { sources } = artworkLinks(nation, logo)
  return sources.length ? [{ nation, logo, sources }] : []
}))
const sources = shared.flatMap(row => row.sources)
const items = new Map(HOLDERS.flatMap(holder => holder.artwork.map(item => [item.id, item])))
const reusedFrom = drawing => {
  if (drawing.gallery) {
    const entry = findGalleryEntry(drawing.gallery)
    const source = entry.versions.find(file => file.id === gallery[drawing.gallery].sourceId)
    return link('Gallery print', 'public/' + source.file)
  }
  if (drawing.master) return link(drawing.component.label, 'public/' + arms[drawing.master].file)
  const item = items.get(drawing.sharedWith)
  return link('Same drawing · ' + item.title, original(item))
}
const reused = HOLDERS.flatMap(holder => holder.artwork.flatMap(item => {
  const drawing = arms[item.id]
  if (!drawing?.sharedWith && !drawing?.master && !drawing?.gallery) return []
  return [[holder.name, link(item.title, original(item)), reusedFrom(drawing), link('SVG', 'public/' + drawing.file)]]
}))
lines.push('# Shared artwork', '',
  'The [Energy Commission seal](README.md#the-commission-seal-and-no-33) reuses No. 33 for its centre. The builder fits the lettering separately. Follow the links below to inspect other examples, or open the [review list](review.md) for unresolved details.', '',
  '## Armorial drawings', '',
  'A repeated SVG keeps one file for several records. A named part uses geometry from the linked drawing. The printed or photographed example retains its own source and credit.', '')
table(['Holder', 'Example', 'Reused artwork', 'Result'], reused)
lines.push('## First Nations', '',
  `${shared.length} drawings use parts from ${new Set(sources.map(item => item.id)).size} distinct published files. The ${sources.length} links in the third column stay within each Nation’s own artwork. The last column opens the provisional drawing.`, '')
table(['Nation', 'Published version', 'Source of parts', 'Drawing'], shared.map(({ nation, logo, sources }) => [
  nation.name, link(versionName(nation, logo), 'public/' + logo.file),
  sources.map(s => link(versionName(nation, s), 'public/' + s.file)).join(' · '),
  link('SVG', 'public/' + logo.reconstruction.file)
]))
lines.push('## Gallery comparisons', '',
  `These ${artworkFamilies.length} groups identify related details in ${new Set(artworkFamilies.flatMap(group => group.members.map(m => m.to.mark))).size} records. Compare the linked artwork before carrying a part across printings. Similar lettering or a shared subject alone leaves the identity of the drawing uncertain.`, '')
table(['Detail', 'Examples'], artworkFamilies.map(group => [
  group.part, group.members.map(member => markFile(member.to.mark, member.title)).join(' · ')
]))
save('shared.md')
console.log(`Reviewed ${PROVINCE_SPECIMENS.length} provincial specimens, ${flagged.length} armorial examples, ${preliminary.length} preliminary marks, ${UNSETTLED_LOGOS.length} comparisons and ${studies.length} First Nations studies.`)
