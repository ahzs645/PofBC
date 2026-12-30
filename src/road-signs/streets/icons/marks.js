import { originals } from './assets.js'

// The only permitted inputs here are the project's static files. User input, including
// lettering on either side of a mark, always goes through the drawing kit's XML escaping.
const parsed = new Map()
export const icon = (key) => {
  if (parsed.has(key)) return parsed.get(key)
  if (!Object.hasOwn(originals, key)) throw new Error('Unknown street icon ' + key)
  const svg = originals[key].trim()
  const box = svg.match(/viewBox="([^"]+)"/)[1].trim().split(/\s+/).map(Number)
  // IDs from the existing arms and nation studies would collide on a page of thumbnails.
  const body = svg.slice(svg.indexOf('>') + 1, -6)
    .replace(/<(title|desc)\b[^>]*>[^]*?<\/\1>/g, '')
    .replace(/ (?:id|data-sha256|data-source)="[^"]*"/g, '').trim()
  const data = { svg, box, body }
  parsed.set(key, data)
  return data
}

// Use the drawing's own coordinates. Objects can be shifted by hung() or offset()
// and retain their paint order, including the campus artwork behind the lettering.
export const mark = (d, key, x, y, width, height = width) => {
  d.items.push({ kind: 'icon', key, x, y, width, height })
}

// A source drawing can prescribe a reflection or a tilt. Transform the illustration
// alone so the wording stays readable and the download retains its original aspect.
export const placeIcon = (d, key, matrix) => {
  d.items.push({ kind: 'icon', key, matrix })
}

export const iconGroup = ({ key, x, y, width, height, matrix }) => {
  const { box: [left, top, w, h], body } = icon(key)
  if (matrix) return '<g data-street-icon="' + key + '" transform="matrix(' + matrix.join(' ') + ')">' + body + '</g>'
  const scale = Math.min(width / w, height / h)
  const dx = x - (left + w / 2) * scale
  const dy = y - (top + h / 2) * scale
  return '<g data-street-icon="' + key + '" transform="translate(' + dx + ' ' + dy + ') scale(' + scale + ')">' + body + '</g>'
}
