// For these three shields the catalogue prints a different number or fills
// the sample digits. The crest, tree silhouettes, leaf and scroll are the
// ministry’s own paths from the graphic index, page 30.
import originals from '../history/plates/2016.json'
import { blue, drawing, fit, gold, green, label, layer, path, plate, rect, transform, white, yellow } from './parts.js'
import { arrow } from './arrows.js'

function highwayShield(id) {
  const [w,h,body] = originals[id]
  const edit = (part, update) => body.replaceAll(new RegExp('<path data-part="' + part + '"[^>]+>', 'g'), update)
  if (id === 'G-011-2') {
    const nine = 'M10 74H29C30 81 35 85 41 85C52 85 58 75 59 56C54 62 47 65 37 65C20 65 8 53 8 33C8 12 21 0 41 0C67 0 76 19 76 47C76 82 63 100 40 100C24 100 12 90 10 74ZM41 15C32 15 27 21 27 33C27 44 33 50 41 50C50 50 56 44 56 33C56 21 50 15 41 15Z'
    const digits = path(nine,blue) + transform('translate(78 0)',path(nine,blue))
    return drawing(w,h,edit('route','').replaceAll('#ffd65a',gold).replace('stroke-width=".24"','stroke-width=".63"') + layer('99', fit(7.08,18.56,24.3,15.63,154,100,digits)))
  }
  if (id === 'G-011-1') {
    const ink = '#006b50'
    const shield = edit('heading', '').replace('fill="none" stroke="#007869"', 'fill="#007869" stroke="#007869"')
      .replace('stroke-width=".059"','stroke-width=".135"')
      .replaceAll('#007869',ink)
    return drawing(w,h,shield+label('TRANS-CANADA',w/2,5.6,29.1,2.34,ink,'sans',{track:.12,weight:.028}))
  }
  // Keep the trees registered to the contour of the head.
  const artwork = body.replace(/<path data-part="(canopy|profile|route)"[^>]+>/g,
    shape => transform('translate(0 12.04) scale(1 .942)',shape))
    .replace(/(<path data-part="route"[^>]+)fill="none"/,'$1fill="#231f20"')
    .replaceAll('#ffd65a',gold)
  return drawing(w,h,artwork)
}

function smallShield() {
  const shape = 'M34 37H91V25H132V37H193L183 48V108C183 128 151 144 113 144C75 144 44 128 44 108V48Z'
  return layer('route 37',path(shape,white) +
    path('M39 39H93V27H130V39H187L185 41H128V29H95V41H41ZM43 43H183L181 45H45ZM46 47H48V108C48 126 78 140 113 140C148 140 179 126 179 108V47H181V108C181 128 151 142 113 142C76 142 46 128 46 108Z',blue) +
    label('37',113.5,60,89,57,blue,'d',{weight:.015}))
}

function scale() {
  const grey = '#8c9093'
  return drawing(650,390,plate(650,390,white,'#000',53,0,8) +
    label('SCALE',325,72,444,84,'#000','e',{track:.09,weight:.02}) +
    layer('illuminated display',rect(170,212,310,109,grey)+rect(184,212,282,109,'#000')+
      label('OPEN',325,235,226,62,yellow,'sans',{hollow:.038,track:.015})))
}

export default function guide({id}) {
  if (id === 'G-007-5R') {
    return drawing(390,172,plate(390,172,green,white,31,2,5) + smallShield() +
      label('S',232,24,22,35,white,'c') + label('OUTH',302,29,106,30,white,'d') +
      arrow(232,110,342,110,19,white,{head:3.95,foot:1.23}))
  }
  if (id === 'G-131-EL-u') return scale()
  if (['G-011-1','G-011-2','G-011-4'].includes(id)) return highwayShield(id)
  throw new Error('Unknown guide sign ' + id)
}
