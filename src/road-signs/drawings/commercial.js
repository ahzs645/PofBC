// Commercial vehicle signs. Transcriptions of the catalogue examples,
// including the small panels on the chain chart. These illustrate the signs
// in the named edition and should not be used as operating instructions.
import { black, drawing, label, layer, line, path, plate, rect, red, symbol, white } from './parts.js'
import { province } from './province.js'

const navy = '#243b72'
const amber = '#ffb600'
const yellow = '#fbd53c'
const text = (t,x,y,w,h,ink=black) => label(t,x+w/2,y,w,h,ink,'sans',{ space:.33, weight:.012 })
const keyline = (x,y,w,h,fill,r=1,ink=black) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width=".8"/>`

function brakes() {
  const instructions = [
    ['AIR BRAKE SYSTEM',111,214, [
      'Compressor Maintains Full Reservoir Pressure', 'Push Rod Travel Within Limitations On All Chambers',
      'No Audible Air Leaks', 'Glad Hands And Lines Are Secure', 'Drums, Bearings And Tires Are Not Overheating',
      'Trailer Supply Valve Operates Properly'
    ], [362,406,164,266,373,301]],
    ['HYDRAULIC BRAKE SYSTEM',239,300, [
      'Pedal Pressure', 'Vacuum Booster Is Operating', 'Drums For Overheating', 'Hydraulic Fluid Leaks'
    ], [109,221,173,158]],
    ['TRAILER BRAKE SYSTEMS',335,284, [
      'Disconnect Brake System From Tow Vehicle For Electric And Vacuum','Brake System',
      'Activate Break-Away Devices And Lock Trailer Brakes "ON"',
      '-Electric Brakes: set break-away switch', '-Surge Brakes: pull and lock mechanical lever',
      '-Vacuum and air activated Hydraulic Brakes: disconnect both (2) hoses to trailer',
      'Perform "Tug" Test By Attempting To Pull Trailer',
      'Trailer Wheels Should Now Be Locked And Not Move Or Skid', 'Reconnect Break-Away Devices'
    ], [522,105,449,305,349,614,361,464,239]]
  ]
  const list = instructions.map(([heading,y,w,items,widths],index) => {
    const trailer = index === 2
    return layer(heading,text(heading,37,y,w,15.5) +
      (trailer ? text('(ELECTRIC, SURGE, VACUUM, AIR ACTIVATED HYDRAULIC)',37,357,466,11.5) : '') +
      items.map((t,i) => {
        const top = y+(trailer ? 47 : 26)+15.5*i
        const number = trailer ? [1,0,2,0,0,0,3,0,4][i] : i+1
        return (number ? text(number+'.',67,top,12,10.5) : '') + text(t,88,top,widths[i],10.5)
      }).join(''))
  }).join('')
  return drawing(742,555,rect(2,3,738,550,white) + rect(2,3,738,83,yellow) +
    line('M32 12H710A20 20 0 0 1 730 32V527A20 20 0 0 1 710 547H32A20 20 0 0 1 12 527V32A20 20 0 0 1 32 12ZM12 86H730',black,6) +
    text('BRAKE CHECK ADVISORY',94,34,552,31) + list)
}

function permits() {
  return drawing(712,356,plate(712,356,white,navy,26,4,8) +
    path('M4 248H708V329Q708 354 682 354H30Q4 354 4 329Z',navy) +
    province(50,44,179,154,navy,navy,amber) + rect(265,32,5,200,amber) +
    ['COMMERCIAL','VEHICLE','PERMITS'].map((t,i) => {
      const w = [355,222,226][i]
      return label(t,310+w/2,56+i*59.5,w,35,navy,'guide-wide',{weight:.025,track:.05})
    }).join('') + label('1-800-559-9688',357,274,585,51,white,'guide-middle',{track:.05}))
}

// Axles are shown in plan. One, two and three axle examples all keep
// separate inside and outside wheels. Red marks a chain in this figure.
function axle(x,y,mode,wide) {
  const tire = (top,on) => keyline(x-4.8,top,9.6,wide ? 7 : 3,on ? red : white,.4)
  return rect(x-1,y+4,2,26,black) + tire(y+1,mode==='outside' || mode==='both') +
    tire(y+26+(wide ? 0 : 4),mode==='outside' || mode==='both') +
    (wide ? '' : tire(y+5,mode==='inside' || mode==='both') + tire(y+26,mode==='inside' || mode==='both'))
}

function truck(x,y,w,drive,wide=false,trailer=0) {
  const front = x+w-33, body = x+trailer
  const cab = keyline(front+2,y+3,23,28,white) + keyline(front+8,y+7,22,20,white) +
    line(`M${front+4} ${y+1}v32m4 -5l9 -4V${y+10}l-9 -4m15 1v20`,black,1) + axle(front+26,y,'',true)
  const hitch = trailer ? keyline(x+trailer-12,y+14,14,6,white) +
    keyline(x,y,trailer-9,34,white) + axle(x+8,y,'',wide) +
    (trailer>60 ? axle(x+20,y,'',wide) : '') : ''
  const rear = drive.map((mode,i) => axle(body+10+i*12,y,mode,wide)).join('')
  return layer('axle configuration',hitch+keyline(body,y,front-body,34,white)+rear+cab)
}

function requirements() {
  const title = (t,x,y,w,h=10) => text(t,x,y,w,h)
  const heading = (t,y,w) => rect(319,y+4,14,4,black) + title(t,336,y,w) + rect(341+w,y+4,377-w,4,black)
  const note = (t,y,w) => label(t,716-w/2,y,w,10,black,'c')
  const either = (t,y) => title(t,512,y,18,10)
  const a = 'outside', b = 'inside', c = 'both', o = ''
  return keyline(316,175,409,699,'#dbe0e9',0,'#8c909a') +
    title('Steel Chains Only - Over 11,794 kg',359,186,318,16) + title('(LICENSED GVW)',473,214,92,8) +
    heading('Without trailer',232,76) + note('Any drive axle - outside or inside wheel',246,181) +
    truck(336,274,103,[a]) + truck(462,274,104,[o,a]) + truck(588,274,118,[o,o,a]) +
    heading('With one trailer',331,81) + note('Any drive axle - both wheels',346,132) +
    note('Any two drive axles - outside or inside wheel',360,206) +
    truck(334,359,153,[c],false,50) + truck(334,415,170,[o,c],false,105) +
    either('OR',429) + truck(537,415,169,[a,a],false,104) +
    truck(334,472,170,[o,o,c],false,92) + either('OR',485) + truck(537,472,169,[o,a,a],false,92) +
    heading('With multiple trailers',525,109) + note('Two drive axles - outside or inside wheel, and both wheels',539,269) +
    keyline(379,571,99,35,white) + axle(387,571,o,false) + axle(399,571,o,false) +
    keyline(478,585,11,6,white) + truck(488,571,170,[a,c],false,105) +
    heading('Super single tires without trailer',635,165) +
    truck(337,669,104,[a],true) + truck(472,669,103,[o,a],true) + truck(602,669,103,[o,o,a],true) +
    heading('Super single tires with trailer(s)',731,161) + truck(348,764,114,[a],true,54) +
    truck(519,764,172,[o,a],true,102) + truck(348,818,171,[o,o,a],true,87) +
    keyline(569,829,139,34,white,3,'#8c909a') + rect(575,835,22,22,red) +
    title('Placement of',603,836,64,7) + title('required steel chains',603,849,95,7)
}

function traction() {
  const heading = (t,y,w) => rect(29,y+4,13,4,black)+text(t,45,y,w,10)+rect(50+w,y+4,247-w,4,black)
  return keyline(23,176,278,422,'#dbe0e9',0,'#8c909a') +
    text('Winter Tires or',87,188,150,15) + text('Traction Devices',76,213,171,15) +
    text('Equal or under 11,794 kg',53,245,219,13) + text('(LICENSED GVW)',116,269,93,8) +
    heading('With one trailer',289,82) + label('Any drive axle - outside or inside wheel',204,304,181,10,black,'c') +
    truck(90,326,154,['','outside'],false,51) + truck(74,379,170,['outside',''],false,98) +
    heading('Buses and 4-Wheel Drive without trailer',427,204) + truck(40,455,104,['outside']) +
    keyline(159,455,122,34,white,5) + axle(184,455,'outside') + axle(274,455,'',true) +
    keyline(219,466,19,12,white) + label('Traction devices include: steel chains, cable chains,',155,509,230,10,black,'c') +
    label('automatic chains, snow socks or wheel sanders.',149,527,218,10,black,'c') +
    keyline(143,550,145,34,white,2,'#8c909a') + rect(149,556,22,22,red) +
    text('Placement of required',177,559,102,7) + text('traction devices',177,571,77,7)
}

function insetSigns() {
  const top = (x,w,t) => keyline(x,617,w,104,white,4) + keyline(x,617,w,18,'#ffeb00',2) +
    label(t,x+w/2,621,w-14,10,black,'guide-middle')
  const small = (x,t,i) => label(t,x,658+i*11,Math.max(18,t.length*5),8,black,'c')
  return layer('supplementary examples',top(29,157,'Oct 1 - Apr 30') + top(205,90,'Oct 1 - Apr 30') +
    rect(107,635,1,86,black) + symbol('truck',38,640,23,13) + symbol('trailer',69,641,30,11) +
    symbol('truck',112,640,28,13) + symbol('semi-trailer',145,640,37,13) +
    ['UNDER 11,794 kg','LICENSED GVW','WINTER TIRES','OR','CARRY CHAINS'].map((t,i) => small(68,t,i)).join('') +
    ['OVER 11,794 kg','LICENSED GVW','MUST CARRY','TIRE','CHAINS'].map((t,i) => small(146,t,i)).join('') +
    symbol('car-side',220,650,25,10)+symbol('pickup-camper',250,642,31,18)+
    label('MUST USE',250,667,58,10) + label('WINTER TIRES',250,682,77,10) +
    line('M229 716L239 697L249 716Z',black,1.3) + symbol('snowflake',235,706,8,8) +
    label('M+S',265,704,16,7) + rect(67,739,190,128,'#285cad',8) +
    line('M68 833H256',white,1.8) + line('M88 760C64 790 136 803 131 764C129 739 78 764 89 782',white,1.7) +
    text('511',91,764,33,16,white) + label('CALL 511',193,764,94,17,white,'guide-middle') +
    label('TRAVEL INFO',163,802,145,16,white,'guide-middle') + label('www.drivebc.ca',162,841,162,15,amber,'guide-wide'))
}

function chainChart() {
  return drawing(750,898,plate(750,898,white,'#84868c',1,3,1.5) + rect(5,5,740,137,navy) +
    province(23,66,70,61,white,'#5e7ca3',amber) + rect(104,66,1,61,'#697795') +
    ['Ministry of','Transportation','and Infrastructure'].map((t,i) => {
      const w=[70,93,108][i]
      return label(t,114+w/2,83+i*17,w,11,white,'serif')
    }).join('') + rect(23,27,379,1,white) + label('BC MOTOR VEHICLE ACT',571,27,308,20,amber,'guide-narrow') +
    label('CHAIN REGULATIONS',547,62,356,25,amber,'guide-middle') +
    label('FOR',287,108,46,20,amber,'guide-middle') + label('COMMERCIAL VEHICLES',525,102,399,26,amber,'guide-middle') +
    rect(22,158,27,2,black) + rect(697,158,28,2,black) +
    label('THESE ARE THE MINIMUM CONFIGURATION REQUIREMENTS',374,153,636,13,black,'guide-middle',{track:.2}) +
    traction() + requirements() + insetSigns())
}

export default function commercial({ id }) {
  if (id === 'CV-010') return brakes()
  if (id === 'CV-030') return chainChart()
  if (id === 'CV-056') return drawing(750,400,plate(750,400,white,black,35,14,16) +
    label('SCALE TRAFFIC',375,68,632,65,black,'guide-middle',{track:.04}) +
    label('ONLY',375,184,433,132,black,'guide-wide'))
  if (id === 'CV-140u') return permits()
  throw new RangeError(id)
}
