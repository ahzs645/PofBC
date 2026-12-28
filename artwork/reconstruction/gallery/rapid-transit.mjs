import { held } from './native.mjs'

// A second printing of the 1999 artwork. Preserve the publication’s letters
// and their original clipping paths. Only the inks and margins change.
export function rapidTransit() {
  const id = 'rtp2000-1999-white'
  const xml = held(id).bytes.toString()
  const [, vx, vy, width, height] = xml.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/)
  let i = 0
  const content = xml.slice(xml.indexOf('<defs>'), xml.indexOf('</svg>'))
    .replaceAll('clip_', 'rapid-clip-')
    .replace(/fill="#ffffff"/g, () => {
      const j = i++
      return `fill="${j < 5 ? '#232323' : j < 12 ? '#6d6d6d' : j < 19 ? '#000000' : '#676767'}"`
    })
  if (i !== 23 || +width !== 102.488 || +height !== 25.62) throw Error('Check Rapid Transit source version')
  return `<g data-source="${id}" transform="translate(19.053226 16.68382) scale(6.943376 6.945791) translate(${-vx} ${-vy})">${content}</g>`
}
