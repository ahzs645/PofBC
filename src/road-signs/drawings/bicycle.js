import { black, blue, diamond, disc, drawing, green, label, layer, line, mirror, path, plate, rect, red, ring, transform, white, yellow } from './parts.js'
import { arrow, prohibit } from './arrows.js'
import { bike, dismount, pedestrian, pushButton, rider, scooter } from './mobility.js'
import { ferryShield, maple, shield } from './shields.js'
import { province } from './province.js'

const trafficGreen = '#00776b'
const tab = (w,h,color,r=32,t=14) => plate(w,h,color,white,r,0,t)
const outline = { hollow:.023 }

function regulatory(id) {
  const noBike = id.endsWith('1u')
  return drawing(500,500,plate(500,500,white,black,32,10,12) +
    (noBike ? bike(93,139,314,177)+prohibit(250,246,205,{gap:8}) :
      ring(250,246,205,green,41)+dismount(154,134,193,264)))
}

function crossing(right) {
  const marks = pushButton(54,64,261,177)+bike(55,243,260,146)+arrow(299,473,70,473,21,black,{head:2.6})
  return drawing(366,554,plate(366,554,white,black,52,22,14)+(right ? mirror(366,marks) : marks))
}

function crash() {
  const frame = ring(136,287,53,black,10) +
    line('M136 287L220 257L191 340L278 320L286 291L220 257M136 287L191 340M279 306L218 257M287 290L338 295M275 316L249 438',black,8) +
    line('M236 268Q259 275 278 290L305 292M251 392L264 339Q276 321 285 341L269 395',black,4) +
    path('M213 233L248 261L246 265L214 255ZM169 354L175 349L185 359L180 364Z') + disc(191,340,11,black)
  const cyclist = disc(311,239,8.5,black)+disc(343,275,8,black) +
    path('M225 143Q230 128 244 118L254 126L286 149Q291 153 306 146C329 135 343 136 353 155Q337 158 334 182Q329 172 324 168L285 174Q278 174 257 147L244 138V129L242 140Q225 149 225 143Z') +
    path('M321 171L337 192Q316 227 302 227L266 224L259 243Q248 246 253 214Q254 206 272 210L301 206Q308 205 321 171ZM317 231L359 216Q370 219 361 232L321 243Q322 235 317 231Z') +
    path('M353 158C344 160 336 169 337 185Q338 196 364 217Q376 221 356 235L344 264Q351 263 354 273Q369 243 392 231Q390 218 399 211Q399 200 366 173Z') +
    path('M409 191C429 193 452 211 430 236Q414 233 409 191ZM415 197Q424 225 428 229Q431 210 415 197ZM420 197Q434 209 434 224Q440 206 420 197ZM405 200L417 232L410 219Q402 205 397 231L393 230Q392 217 402 211ZM409 218L420 234Q411 238 401 234Z')
  const grate = path('M199 434H235V453H264V434H306V453H334V434H369L284 519Z') +
    path('M267 421L292 369L299 374ZM277 417L331 367L339 376ZM277 426L327 404L329 412Z',red)
  return layer('grooved pavement',grate)+layer('overturned bicycle',frame)+layer('falling rider',cyclist)
}

function warning(id) {
  let scene
  if (id === 'B-W-310-1') scene = bike(144,132,276,155) +
    path('M182 303H199Q202 346 236 345Q268 346 261 367L238 414L214 398L242 363Q206 357 200 349Q185 334 182 303ZM361 303H379C374 332 395 326 412 339Q433 357 414 368L246 475L232 450L400 357Q412 352 390 348Q357 341 361 303Z')
  else if (id === 'B-W-310-2') scene = crash()
  else scene = path('M128 353L438 204V353Z') + transform('rotate(-25.6 192 266)',bike(142,170,260,146)) +
    label('5',242,378,39,64,black,'guide-middle',outline) + label('%',309,378,70,64,black,'sans')
  return drawing(566,566,transform('translate(11 11)',diamond(546,yellow,29,9,13))+scene)
}

function destinations(count) {
  const w = 730, h = count === 1 ? 246 : count*176+14
  const row = (i) => {
    const y = count === 1 ? 42 : i*176+14
    const opts = { outline:1.3,head:3.65,foot:1.13 }
    return (i ? rect(10,y-14,w-20,14,white) : '') + [
      () => arrow(88,y+132,88,y+29,25,white,opts),
      () => arrow(136,y+81,33,y+81,25,white,opts),
      () => arrow(591,y+81,694,y+81,25,white,opts)
    ][i]() + label('Destination '+'ABC'[i],i===2?311:415,y+38,512,85,white,'b',{track:.21,hollow:.017})
  }
  return drawing(w,h,tab(w,h,trafficGreen,40)+Array.from({length:count},(_,i) => row(i)).join(''))
}

function bikeRoute(number) {
  const single = number === 1
  const leg = (x,t,dir) => label(t,x,401,t==='WEST'?89:105,22,white,'guide-wide',{hollow:.055}) +
    (dir === 'R' ? arrow(x-35,474,x+35,474,17,white,{outline:1.8,head:3.7,foot:1.2})
      : dir === 'L' ? arrow(x+35,474,x-35,474,17,white,{outline:1.8,head:3.7,foot:1.2})
      : arrow(x,509,x,439,17,white,{outline:1.8,head:3.7,foot:1.2}))
  let directions
  if (single) directions = maple(119,247,137,124)+label('1',184,277,24,69,white,'d',outline)+leg(187,'SOUTH','A')
  if (number===2) directions = shield(42,246,127,130,'3') + maple(203,247,137,124) +
    label('1',268,277,24,69,white,'d',outline) + leg(104,'NORTH','A')+leg(272,'WEST','R')
  if (number===3) directions = ferryShield(37,260,135,101) + shield(206,246,127,130,'99') +
    label('HORSESHOE',104,378,147,16,white,'d',{hollow:.09}) + label('BAY',104,410,49,16,white,'d',{hollow:.09}) +
    arrow(139,474,69,474,17,white,{outline:1.8,head:3.7,foot:1.2}) + leg(272,'NORTH','A')
  return drawing(375,554,plate(375,554,trafficGreen,white,31,12,8) +
    bike(72,55,231,130,white) + rect(46,215,283,4,white) + (single ? '' : rect(186,238,4,271,white)) + directions)
}

function border(canada) {
  return drawing(461,462,tab(461,462,trafficGreen,30,14) +
    pedestrian(46,49,141,205,white) + rider(183,49,233,206,white) +
    rect(46,291,367,9,white) + label(canada ? 'CANADA' : 'U.S.A.',230,337,canada?391:292,74,white,'d',{weight:.012}))
}

function cycling() {
  const navy = '#004b8d', grey = '#919296'
  const shape = 'M2 2H418V375C418 462 316 538 210 538S2 462 2 375Z'
  return drawing(420,540,path(shape,white)+line(shape,black,1.2) +
    path('M10 11H410V376C410 459 311 530 210 530S10 459 10 376ZM19 147V376C19 451 115 521 210 521S401 451 401 376V147Z',navy) +
    province(42,32,104,89,white,'#506ea7') +
    transform('translate(32 0) skewX(-19)',label('Cycling',231,25,205,45,white,'guide-wide',{weight:.037})+
      label('Route',288,86,167,43,white,'guide-wide',{weight:.037})) +
    '<path d="M28 156H392V375C392 446 299 512 210 512S28 446 28 375Z" fill="none" stroke="#97999d" stroke-width=".8" stroke-dasharray="7 3"/>' +
    transform('rotate(-19 210 309)',label('STAKEHOLDER',210,240,312,36,grey,'e')+
      label('INPUT',210,302,127,35,grey,'e')+label('REQUIRED',210,363,214,36,grey,'e'))+
    disc(210,26,6.5,'#dedede')+disc(210,502,6.5,'#dedede')+ring(210,502,7,grey,.7))
}

function trail() {
  return drawing(444,444,tab(444,444,blue,29,15) +
    path('M220 70L258 142L296 131L275 222L325 179L326 215L383 225L347 273L364 302C303 302 223 294 219 274C215 261 276 261 278 239C279 222 227 212 190 208C238 224 271 234 240 239C181 248 136 248 184 302H81L98 273L61 225L118 215L119 179L170 222L142 130L182 144Z',white) +
    label('TRANS CANADA TRAIL',224,325,271,17,white,'guide-extra',{weight:.044}) +
    label('SENTIER TRANSCANADIEN',223,357,324,18,white,'guide-extra',{weight:.044}))
}

function plug(small) {
  const cable = small
    ? line('M313 66V187Q313 258 242 258H178',white,16) + path('M284 88H342V124L321 153H305L284 124Z',white)+
      rect(296,59,9,37,white)+rect(322,59,9,37,white)
    : line('M410 182C486 208 458 324 384 324H201',white,18) +
      path('M187 292H228L275 317V331L228 356H187Z',white)+rect(150,303,50,10,white)+rect(150,335,50,10,white)
  return drawing(529,399,tab(529,399,blue,36,12)+cable+
    (small ? scooter(127,94,275,229) : bike(69,57,360,202,white)))
}

function charging(lockers) {
  const lock = y => line(`M86 ${y}v-10a8.5 9 0 0 1 17 0v10`,white,4) +
    rect(76,y-3,37,31,blue,4)+rect(78,y-1,33,27,white,3)+disc(94.5,y+9,4,blue)+rect(92.5,y+10,4,11,blue,2)
  return drawing(374,466,tab(374,466,blue,24,13) + (lockers ?
    label('LOCKERS',187,35,235,41,white,'guide-middle') + rect(10,97,354,11,white) +
    line('M95 147H294V414H95ZM95 280H294',white,6.5) + scooter(138,166,113,96) +
    bike(121,305,147,83,white) + lock(204) + lock(337)
    : label('CHARGING',187,34,300,41,white,'guide-middle') + label('STATION',187,95,241,41,white,'guide-middle') +
    rect(10,158,354,11,white) + scooter(56,200,123,104)+bike(39,331,157,89,white) +
    rect(249,220,70,183,white,7)+rect(258,230,52,41,blue,4)+rect(231,388,106,13,white) +
    path('M296 284L288 325L296 324L271 373L279 331L271 332Z',blue)))
}

export default function bicycle({ id }) {
  if (id.startsWith('B-R-101-')) return regulatory(id)
  if (id.startsWith('B-R-118-')) return crossing(id.endsWith('R'))
  if (id.startsWith('B-W-')) return warning(id)
  if (id.startsWith('B-G-001-T')) return destinations('abc'.indexOf(id.at(-1))+1)
  if (id === 'B-G-002-T') return drawing(457,162,tab(457,162,trafficGreen,29,13)+
    arrow(120,128,120,40,23,white,{head:3.6,outline:2,foot:1.2}) +
    label('50',249,44,96,71,white,'guide-middle',outline)+label('m',352,44,55,71,white,'guide-middle'))
  if (id === 'B-G-004') return drawing(741,560,plate(741,560,trafficGreen,white,46,12,16) +
    bike(197,66,346,194,white)+arrow(371,389,371,269,29,white,{head:3.7,foot:1.25}) +
    label('ONE WAY',371,411,500,76,white,'guide-middle',{space:1.15,track:.12}))
  if (id.startsWith('B-G-006-')) return bikeRoute(Number(id.at(-1)))
  if (id.startsWith('B-G-008-')) return border(id.endsWith('1'))
  if (id === 'B-G-015') return cycling()
  if (id === 'B-G-015-Ta') return drawing(277,92,plate(277,92,white,'#164977',16,6,5)+
    label('Naramata',138.5,23,225,35,'#164977','guide-middle')+disc(138,10,4,'#999')+disc(138,82,4,'#999'))
  if (id === 'B-G-017') return trail()
  if (id === 'B-I-001' || id === 'B-I-001-2') return plug(id.endsWith('-2'))
  if (id === 'B-I-002' || id === 'B-I-001-3') return charging(id.endsWith('-3'))
  throw new RangeError(id)
}
