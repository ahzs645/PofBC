import { black, drawing, fit, label, layer, path, plate, white } from './parts.js'
import { bus, carpool, van } from './vehicles.js'

// Type 2 and 4 use a taller panel only when the time restriction and
// direction arrow appear together. L and R rotate just the arrow.
function direction(side,x,y,w,h) {
  const d = side === 'D'
    ? 'M42 0H58V37L95 24Q104 23 99 33L50 100L1 33Q-4 23 5 24L42 37Z'
    : 'M31 24L49 11L63 41L93 2Q102 -5 99 10L77 100L4 80Q-5 76 4 69L44 55Z'
  const body = side === 'L' ? '<g transform="translate(100 0) scale(-1 1)">'+path(d)+'</g>' : path(d)
  return layer('lane arrow',fit(x,y,w,h,100,100,body))
}

function lane(w,h) {
  return path('M16 '+h+'V66Q16 16 66 16H'+w+'V'+h+'Z')
}

function diamond(cx,cy,w) {
  return layer('reserved lane',fit(cx-w/2,cy-w,w,w*2,100,200,
    path('M50 0L100 100L50 200L0 100ZM50 44L20 100L50 156L80 100Z',white)))
}

export const open = (text,x,y,w,h,series='d',stroke=.019) => label(text,x,y,w,h,black,series,{hollow:stroke})
function hours(x,y,w,h,late=false) {
  return layer('hours',fit(x,y,w,h,340,120,
    (late ? open('3:30',65,0,130,45,'e')+label('-',160,10,22,28)+open('6 PM',260,0,160,45,'e')
      : open('6',52,0,38,45,'e')+label('-',103,9,22,28)+open('9 AM',229,0,176,45,'e'))+
    open('MON',79,72,129,45,'d')+label('-',179,80,22,28)+open('FRI',268,72,97,45,'d')))
}

function upright(code) {
  const size = code[0], side = code[1]
  const pair = '348'.includes(size)
  const timed = '24'.includes(size)
  const narrow = timed && side
  const distance = '78'.includes(size)
  const width = narrow || distance ? 600 : 750
  const x = 511
  const ink = plate(width,1000,white,black,65,17,16)+lane(width*.39,distance ? 410 : narrow ? 550 : 685)
  const stack = pair ? bus(x-141,75,282,331)+carpool(x-142,457,284,226) : bus(x-141,190,282,325)
  if (distance) return drawing(width,1000,ink+diamond(126,221,126)+
    (pair ? bus(324,38,165,192)+carpool(324,252,165,131) : bus(312,72,190,220))+
    label('STAY IN',300,450,364,77)+label('LANE FOR',300,566,449,77)+
    open('1.5',232,690,130,72)+label('km',389,690,131,72)+direction('D',185,800,230,149))
  const emblem = narrow
    ? diamond(127,282,131)+fit(3,0,600,802,750,1000,stack)
    : diamond(151,353,163)+stack
  const clock = timed ? (side ? hours(49,588,500,175,pair) : hours(65,728,615,215,pair)) : ''
  return drawing(width,1000,ink+emblem+clock+
    (side === 'D' ? direction(side,width*.31,width === 600 ? 800 : 740,width*.38,width*.245)
      : side ? direction(side,side==='L'?width*.085:width*.585,narrow?786:745,width*.33,width*.25) : ''))
}

export function reserved(id) {
  const k = id.split('-').at(-1)
  if (id === 'R-237') return drawing(1000,1000,plate(1000,1000,white,black,60,15,23)+lane(317,688)+
    diamond(174,363,165)+van(361,101,564,246)+label('Vanpool',640,413,569,223,black,'b')+
    label('PERMITTED',500,732,750,176,black,'b'))
  if (id === 'R-201-1') return drawing(1200,450,plate(1200,450,white,black,60,0,14)+
    path('M9 447V65Q9 9 65 9H175V447Z')+diamond(90,225,99)+bus(225,130,168,195)+hours(451,99,697,258))
  if (id === 'R-201-2D') return drawing(1000,490,plate(1000,490,white,black,64,12,11)+lane(147,360)+
    diamond(80,190,81)+bus(184,63,132,154)+carpool(184,245,139,111)+hours(370,102,567,209,true)+direction('D',431,342,189,121))
  if (!['5','6'].includes(k)) return upright(k)
  const pool = k === '5'
  return drawing(750,1000,plate(750,1000,white,black,63,7,17)+
    (pool ? van(138,78,480,207)+label('Vanpool',375,305,516,171,black,'b') : carpool(230,77,290,227)+label('HOV',375,350,308,129))+
    open(pool?'6':'2',pool?180:183,532,79,119)+label('OR MORE',471,551,297,67)+
    label('PERSONS',375,pool ? 727:705,425,85)+label('PER VEHICLE',375,pool?858:840,578,82))
}
