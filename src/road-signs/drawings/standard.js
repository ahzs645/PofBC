// Standard ministry signs have measured parts in sheetmetalsigns. Preserve
// those placements, replacing the faceted blank with circular corners and
// setting each line from the alphabet, including the open order examples.
import { findRoadSign, roadColors, roadSignSVG } from 'sheetmetalsigns/roads'
import { roadSign } from '../../../vendor/sheetmetalsigns/src/road.ts'
import { roadBlanks } from '../../../vendor/sheetmetalsigns/src/roadBlanks.ts'
import { drawing, fit, layer, n, plate, transform, xml } from './parts.js'
import { STROKE } from '../customFields.js'
import measures from './lettering.json'

const inside = svg => svg.replace(/^<svg[^>]+>|<\/svg>$/g, '')

function panel(sign, trim) {
  const { blank, width, height, colors: [base, border = base] } = sign
  const { shape, line, edge, radius } = roadBlanks[blank]
  if (shape === 'set') return ''
  const [margin, rule] = line ?? [0, edge ?? 0]
  const i = trim ? margin : 0
  const make = (w,h) => plate(w-2*i,h-2*i,roadColors[base],rule ? roadColors[border] : null,
    Math.max(0,radius-i),margin-i,rule)
  if (shape === 'plate') return i ? transform(`translate(${i} ${i})`,make(width,height)) : make(width,height)
  if (shape === 'diamond' && width === height) {
    const side = width/Math.SQRT2 + radius*(2-Math.SQRT2)
    const origin = n(-side/2+i)
    return transform(`translate(${width/2} ${height/2}) rotate(45) translate(${origin} ${origin})`, make(side,side))
  }
  return layer('panel',inside(roadSignSVG({ ...sign, items: [] })))
}

// A tab can show a mix of variable digits and solid units on the same
// baseline. X00 and 400 both mean that only the hundreds place is open.
function sample(id, item) {
  if (/^SA-066-/.test(id)) return /./
  if (!item.v || /^(R-320|W-(005|007|010|064|316)|W-063-[12]|W-313-1u|C-(002|130|201))/.test(id)) return null
  if (/^(G-(030|050|073|098)|I-(017|034|042|043|046|054)|B-G-017-T[k-n]|R-201)/.test(id)) return /./
  if (/^I-01[45]/.test(id) && !/^(ELEV|Summit|FOR NEXT)/.test(item.t)) return /./
  if (/^(X|4)00/.test(item.t) || / X00/.test(item.t)) return /[X4]/
  return /[X0-9]/
}

function lettering(sign, item, i) {
  const row = roadSign({ ...sign, blank: 'set', items: [item] }).items
  const [dx=0,dy=0,sx=1,sy=1,advances] = measures[sign.id]?.[i] ?? []
  const chars = Array.from(item.t.replaceAll(' ', ''))
  const open = sample(sign.id,item)
  const cx = item.x ?? sign.width/2
  const top = item.y - item.cap
  const stroke = STROKE[item.f] ?? 0
  const paths = row.map(({ x, y, scale, color, d }, index) => {
    const hollow = open?.test(chars[index])
    const x0 = cx + dx + (x-cx)*sx + (advances?.[index] ?? 0)
    const y0 = top + dy + (y-top)*sy
    const pos = `translate(${n(x0)} ${n(y0)}) scale(${n(scale*sx)} ${n(scale*sy)})`
    const weight = hollow ? .022 : stroke
    let ink = color
    if (hollow && /^(I-034-[234]|R-183)$/.test(sign.id)) ink = '#808080'
    const rule = weight ? ` stroke="${ink}" stroke-width="${n(item.cap*weight/scale)}" stroke-linejoin="round"` : ''
    return `<path transform="${pos}" fill="${hollow ? 'none' : ink}"${rule} d="${d}"/>`
  })
  return `<g data-legend="${xml(item.t)}">${paths.join('')}</g>`
}

function layout(sign, fields, embedded, trim = false) {
  const base = panel(sign, trim)
  const marks = sign.items.map((item,i) => {
    const changed = item.v && fields.some(field => field.key === item.v)
    if (item.f) return changed ? '' : lettering(sign,item,i)
    if (item.sign) {
      const child = findRoadSign(item.sign)
      const [x,y,w] = item.at
      const h = w*child.height/child.width
      if (!changed && embedded?.has(item.sign)) {
        const [sw,sh,shape] = embedded.get(item.sign)
        return layer(item.sign,fit(x-w/2,y-h/2,w,h,sw,sh,shape))
      }
      return layer(item.sign,fit(x-w/2,y-h/2,w,h,child.width,child.height,
        changed ? panel(child,item.trim) : layout(child,[],embedded,item.trim)))
    }
    if (item.blank) {
      const [x,y,w,h=w,k=1] = item.at
      return fit(x-w/2,y-h/2,w,h,w/k,h/k,panel({ ...item, width:w/k, height:h/k }))
    }
    if (item.area) {
      // The library clips coloured fields to their own panel and border.
      const part = inside(roadSignSVG({ ...sign, items: [item] }))
      return layer('field',part.slice(inside(roadSignSVG({ ...sign, items: [] })).length))
    }
    const name = item.s || item.p || (item.no ? 'prohibition' : item.arrow ? 'arrow' : 'mark')
    return layer(name,inside(roadSignSVG({ ...sign, blank:'set', items:[item] })))
  })
  return base + marks.join('')
}

export default function standard(sign, fields = [], embedded) {
  return drawing(sign.width,sign.height,layout(sign,fields,embedded))
}
