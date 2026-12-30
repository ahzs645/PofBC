// Section 7. Keep the optional direction arrows open and the permitted
// and prohibited signs on the same circle and lettering grid.
import { arrow, prohibit } from './arrows.js'
import { black, drawing, green, layer, mirror, path, plate, rect, ring, symbol, transform, white, label } from './parts.js'
import idle from './idle.js'

export function parkingSymbol(x,y,r,allow=false,mark='P') {
  const glyph = {
    P: () => path('M-36 -51H13A34 34 0 0 1 13 17H-13V54H-36ZM-13 -29V-5H12A12 12 0 0 0 12 -29Z'),
    stop: () => path('M-22 -51H22L51 -22V22L22 51H-22L-51 22V-22Z'),
    bus: () => symbol('bus',-53,-63,106,126),
    access: () => symbol('wheelchair',-57,-65,114,130),
    tent: () => path('M-14 -71L-9 -74L0 -61L9 -74L14 -71L4 -55L61 29H69V36H-69V29H-61L-4 -55ZM-23 29H22L0 -5Z'),
    fire: () => path('M-12 24C-45 18 -45 -2 -32 -21Q-35 3 -12 24ZM0 27C-3 9 -26 5 -22 -19C-19 -40 5 -46 8 -71Q37 -27 0 27ZM7 28Q32 -4 25 -44C53 -9 35 18 7 28ZM-42 32L32 52L34 63L-43 43ZM-39 61L-41 52L-22 47L-4 52ZM8 37L32 30L37 41L25 44Z')
  }[mark]()
  return layer(mark,transform(`translate(${x} ${y}) scale(${r/100})`, glyph + (allow ?
    ring(0,0,100,green,22) : prohibit(0,0,100,{ thickness:21,bar:21,gap:4 }))))
}

function options(w,x,y,span) {
  const a = arrow(x+span,y,x,y,span*.41,black,{head:3.1,length:.75,outline:span*.023,foot:1.15})
  return a+mirror(w,a)
}

const messages = {
  'P-003': ['LOADING','ZONE',256,164],
  'P-004': ['FIRE','LANE',161,200,'guide-wide'],
  'P-006': ['HERE TO','CORNER',263,246],
  'P-008': ['8AM-4PM','MON-FRI',281,251,'d'],
  'P-021': ['1 HOUR','XAM-XPM',218,274],
  'P-023': ['PARALLEL','ONLY',261,134],
  'P-025': ['ANGLE','ONLY',207,149,'guide-wide']
}

function notice(id) {
  const [a,b,w,h,face='guide-narrow'] = messages[id]
  const outline = { hollow:.027 }
  const first = id === 'P-021'
    ? label('1',86,287,15,50,black,'c',outline)+label('HOUR',217,287,161,50,black,'guide-middle')
    : label(a,184,287,w,50,black,face,id === 'P-008' ? outline : {})
  return drawing(368,547,plate(368,547,white,black,48,13,13) +
    parkingSymbol(184,157,106,id >= 'P-021') + first +
    label(b,184,359,h,50,black,face,['P-008','P-021'].includes(id) ? outline : {}) + options(368,40,467,55))
}

function busStop(words) {
  if (words) {
    return drawing(240,593,plate(240,593,white,black,30,10,8) +
      parkingSymbol(120,115,75) + parkingSymbol(120,293,74,true,'bus') +
      label('BUS',120,397,90,31,black,'d') + label('STOP',120,450,116,31,black,'d') + options(240,26,534,37))
  }
  return drawing(294,582,plate(294,582,white,black,34,12,10) +
    parkingSymbol(147,131,91) + parkingSymbol(147,343,91,true,'bus') + options(294,30,505,45))
}

function stay() {
  return drawing(551,551,plate(551,551,white,black,40,14,14) +
    label('PLEASE LIMIT',275.5,49,429,69,black,'b') + label('YOUR STAY',275.5,139,357,69,black,'b') +
    label('TO 8 HOURS',275.5,229,416,69,black,'b') + rect(23,319,509,14,black) +
    parkingSymbol(162,428,75,false,'fire') + parkingSymbol(394,428,75,false,'tent'))
}

export default function parking({ id }) {
  if (id in messages) return notice(id)
  if (id === 'P-001' || id === 'P-058') return drawing(552,552,plate(552,552,white,black,54,19,19) +
    parkingSymbol(276,234,177,false,id === 'P-001' ? 'P' : 'stop') + options(552,56,433,85))
  if (id === 'P-002-2' || id === 'P-002-3') return busStop(id.endsWith('3'))
  if (id === 'P-019') return drawing(276,541,plate(276,541,white,black,31,10,10) +
    parkingSymbol(138,123,84) + parkingSymbol(138,318,84,true,'access') + options(276,25,466,46))
  if (id === 'P-014-1') return stay()
  if (/^P-08[01]-/.test(id)) return idle(id)
  throw new RangeError(id)
}
