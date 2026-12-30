// Wine routes, section 13. The V20 and V60 panels use the same removable
// name plates, with the carrier's divider occupying one more line of ink.
import { black, disc, drawing, fit, label, layer, path, plate, rect, white } from './parts.js'
import { arrow } from './arrows.js'
import { condensed } from './condensed.js'

const wine = '#b52f32'

function grapes(x,y,w,h,ink) {
  const fruit = [3,4,3,2,1].map((count,row) =>
    Array.from({ length:count },(_,i) => disc(93+(i-(count-1)/2)*49,91+47.5*row,20,ink)).join('')).join('')
  const vine = path('M69 65C85 48 76 21 98 6C120 -9 146 5 149 26C153 51 127 66 109 52C97 42 105 29 114 39C123 51 140 42 137 27C134 12 115 7 103 17C90 27 91 51 101 63Q87 60 74 69Z',ink)
  return layer('grapes',fit(x,y,w,h,186,301,vine+fruit))
}

function badge(route) {
  const w = route ? 441 : 460
  const y = route ? 110 : 144
  return drawing(w,551,plate(w,551,wine,white,29,0,9) +
    condensed(route ? 'WINE' : 'WINERY',w/2,route ? 27 : 34,route ? 211 : 365,route ? 64 : 80,white,16) +
    rect(w*.16,y,w*.68,route ? 330 : 362,white,17) +
    grapes(w/2-93,y+(route ? 13 : 17),186,route ? 301 : 323,wine) +
    (route ? condensed('ROUTE',w/2,460,257,64,white) : ''))
}

const names = {
  3:['VICTORIA',120],
  4:['DOMAINE COMBRET',226],
  6:['GRAY MONK',163],
  7:['SUMAC RIDGE',191]
}

function overlay(num,direction,carrier = false) {
  const right = direction === 'R'
  const cx = right ? 121 : 192
  const dx = right ? 278 : 35
  const [first, width] = names[num]
  const panel = carrier ? rect(0,0,313,123,white,8) : plate(313,123,white,black,9,0,2)
  const style = { hollow:.035,track:0 }
  const opts = { length:.78,foot:1.2,head:3.65,outline:carrier ? 1.35 : 0 }
  return layer('winery plate',panel + rect(right ? 241 : 69,0,2.5,123,wine) +
    condensed(first,cx,20,width,34,black,12,4) + condensed('ESTATE WINERY',cx,69,217,34,black,12,4) +
    label(String(num),dx,carrier ? 18 : 14,28,35,black,'guide-wide',style) +
    (direction === 'A' ? arrow(dx,114,dx,60,10.5,black,opts)
      : arrow(dx+(right?-27:27),87,dx+(right?27:-27),87,10.5,black,opts)))
}

function carrier(large) {
  const plateAt = (x,y,num,direction) => fit(x,y,large?313:362,large?123:136,313,123,overlay(num,direction,true))
  return large
    ? drawing(751,501,plate(751,501,wine,white,37,2,7) +
        grapes(70,27,72,117,white) + condensed('WINERIES',422,50,399,71,white,16) +
        plateAt(45,161,3,'A') + plateAt(391,161,4,'R') + plateAt(46,325,6,'L') + plateAt(393,325,7,'R'))
    : drawing(459,551,plate(459,551,wine,white,40,2,8) +
        grapes(38,39,73,117,white) + condensed('WINERIES',272,66,285,66,white,16) +
        plateAt(48,184,7,'R') + plateAt(48,360,6,'L'))
}

function nameTab(three) {
  const h = three ? 400 : 300
  const words = three ? [['SUMAC RIDGE',475],['ESTATE',238],['WINERY',267]]
    : [['CEDAR CREEK',478],['ESTATES',289]]
  return drawing(600,h,plate(600,h,white,wine,38,13,11) +
    words.map(([t,w],i) => condensed(t,300,(three?56:54)+i*(three?104:109),w,76,wine,14,3)).join(''))
}

export default function wineSign({ id }) {
  if (id === 'WR-001-u' || id === 'WR-002-u') return badge(id === 'WR-001-u')
  if (/^WR-002-T[ab]u$/.test(id)) return nameTab(id === 'WR-002-Tbu')
  if (id === 'WR-V20' || id === 'WR-V60') return carrier(id === 'WR-V60')
  const parts = id.match(/^WR-V(20|60)-OL-([ALR])$/)
  if (!parts) throw new RangeError(id)
  const [,series,direction] = parts
  return drawing(313,123,overlay(series === '60' ? 3 : direction === 'R' ? 7 : 6,direction))
}
