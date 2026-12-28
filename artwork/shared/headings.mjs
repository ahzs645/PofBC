// Reuse the outlined type of the earlier gallery reconstructions independently
// of the arms. The layouts below use the coordinates of the untrimmed sources.
import { readFileSync } from 'node:fs'
import { PROVINCIAL_MARK } from '../../src/assets/markup.js'
import { hatched } from './hatched.mjs'
import catalogue from '../../research/identity/arms-variants-2026-11-14/catalogue.json' with { type: 'json' }

function read(path) {
  return readFileSync(new URL(path, import.meta.url), 'utf8')
}
const lettering = name => read('lettering/' + name + '.svg').split('\n').slice(1, -2).join('\n')
function specimen(number) {
  const record = catalogue.entries.find(entry => entry.catalogueNumber === number)
  return { id: record.id, svg: read('../../research/identity/arms-variants-2026-11-14/' + record.imagePath) }
}
const content = svg => svg.slice(svg.indexOf('<g '), svg.lastIndexOf('</svg>')).trim()
function root(width, height, title, desc, artwork) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${title} · reconstruction</title>
  <desc id="desc">${desc}</desc>
${artwork}
</svg>\n`
}

export function premier() {
  const master = specimen(38)
  if (!master.svg.includes(PROVINCIAL_MARK.inner)) throw Error('Check the generator crest against no. 38')
  return root(478, 285, 'Office of the Premier · 1991 letterhead',
    'Provincial crest from no. 38 in the arms catalogue. Approximate lettering in Arimo, outlined.',
    `  <g id="crest" data-specimen="${master.id}" fill="#111111" transform="translate(174 20) scale(.292 .294)">
${PROVINCIAL_MARK.inner}
  </g>
  <g id="heading">
${lettering('premier')}
  </g>`)
}

export function liquorBoard() {
  return root(342, 166, 'Liquor Control Board · 1941 letterhead',
    'The small impression shows straight, hatched forks. The arms reuse an adaptation of No. 37. Approximate lettering in Montserrat, outlined.',
    `  ${hatched([116.1, -1.2, .079, .072, -.0002, .00078], '#161617', 1.27)}
  <path fill="#161617" d="M161 93H181V96H161Z"/>
  <g id="heading">
${lettering('liquor')}
  </g>`)
}

export function portEdward() {
  const id = 'cha-1104-arms-1'
  const arms = read('../../public/arms/reconstructions/' + id + '.svg')
  if (!arms.includes('WORKING TOGETHER AS ONE')) throw Error('Rebuild the register drawing of Port Edward')
  return root(160, 51, 'District of Port Edward · website signature',
    'The coat of arms uses the register drawing from project 1104. Approximate lettering in Barlow Condensed, outlined.',
    `  <g id="municipal-arms" transform="translate(-1.45 -1.1) scale(.1014 .099)">
${content(arms)}
  </g>
  <g id="name" transform="scale(.666667)">
${lettering('port-edward')}
  </g>`)
}
