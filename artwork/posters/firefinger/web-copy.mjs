// Keep a standalone, layered master for editing. An inline drawing shares the page's
// DOM with other objects, so namespace the layer and clip path IDs together.
import { readFileSync, writeFileSync } from 'node:fs'

const master = readFileSync(new URL('./Firefinger.svg', import.meta.url), 'utf8')
const web = master
  .replace(/^<\?xml[^>]*>\s*/, '')
  .replace(/\s+(?:xmlns:inkscape|inkscape:[\w-]+)="[^"]*"/g, '')
  .replace(/\s*<metadata>.*?<\/metadata>/s, '')
  // The viewer fits the page into a wider or taller SVG viewport. Clip the two
  // capitals that meet the paper edge even when that viewport leaves a margin.
  .replace('<g id="headline"', '<defs><clipPath id="trim"><rect width="575" height="850"/></clipPath></defs>\n <g id="headline" clip-path="url(#trim)"')
  .replaceAll(' id="', ' id="ffp-')
  .replaceAll('url(#', 'url(#ffp-')
  .replace('aria-labelledby="title description"', 'aria-labelledby="ffp-title ffp-description"')
  .replace('Firefinger — Be Careful', 'Firefinger · Be Careful')
writeFileSync(new URL('../../../src/posters/forest-service/firefinger.svg', import.meta.url), web)
