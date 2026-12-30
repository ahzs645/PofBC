import {
  black, white, green, red, drawing, label, plate, disc, path, rect, line,
  fit, layer, move, mirror, symbol, ring
} from './parts.js'
import { arrow, prohibit } from './arrows.js'
import { car, semi, tank } from './vehicles.js'
import { bike } from './mobility.js'

export function yieldTriangle(x,y,w,h) {
  return layer('yield',fit(x,y,w,h,390,345,
    line('M23 1H367A21 21 0 0 1 386 32L213 333A21 21 0 0 1 177 333L4 32A21 21 0 0 1 23 1Z',black,1.8)+
    path('M23 1H367A21 21 0 0 1 386 32L213 333A21 21 0 0 1 177 333L4 32A21 21 0 0 1 23 1Z',white)+
    path('M23 12H367A10 10 0 0 1 376 27L204 329A10 10 0 0 1 186 329L14 27A10 10 0 0 1 23 12Z',red)+
    path('M121 70H269Q285 70 277 85L204 213Q195 225 186 213L113 85Q105 70 121 70Z',white)))
}

export function yieldLane(id) {
  const k = id.at(-1)
  const coloured = id.includes('-7')
  const left = 'bf'.includes(k)
  const ink = coloured ? white : black
  const traffic = move(left?34:170,0,
    (coloured ? rect(-1,16,90,313,'#00a751')+path('M44 238L63 276L44 314L25 276ZM44 253L33 276L44 299L55 276Z',white)
      : [ -11,83 ].map(x=>rect(x,214,4.5,106,black)+Array.from({length:5},(_,j)=>rect(x,25+j*38,4.5,22,black)).join('')).join(''))+
    ('ef'.includes(k) ? arrow(25,90,25,138,11,ink)+arrow(62,138,62,90,11,ink) :
      k === 'c' ? arrow(44,90,44,138,11,ink) : arrow(44,138,44,90,11,ink))+
    bike(0,160,78,61,ink))
  const right = line('M70 320V182C70 117 106 70 164 61',white,28,'butt')+
    line('M70 320V182C70 117 106 70 164 61',black,24,'butt')+
    line('M144 30L200 56L155 99L157 60Z',white,8)+
    line('M144 30L200 56L155 99L157 60Z',black,4)+path('M144 30L200 56L155 99L157 60Z')+
    yieldTriangle(22,160,128,114)
  return drawing(288,345,plate(288,345,white,black,20,7,7)+traffic+(left ? mirror(288,right) : right))
}

export function passing(id) {
  const small = id === 'R-022-1'
  const icon = small ? car(67,137,90,67)+car(187,137,90,67)+rect(66,203,211,3,black) :
    id === 'R-023' ? car(67,133,94,70)+car(186,133,94,70)+rect(66,202,216,3,black) :
    car(201,175,74,54)+path('M74 228V216H67V196H82V182L67 169V149H77V139H84V120H89V139H146V149H157V169L141 183V196H153L204 169Q186 207 203 224H151V228H132V217H94V228H86V217H83V228Z')+
    path('M110 136L116 121H134L140 136ZM111 126L94 93L115 105L112 73L126 96L141 65L142 100L183 61L155 109L194 103L142 128L137 117H115Z','#ffdb52')
  const ringOrBar = id === 'R-023' ? ring(172,172,151,green,33) :
    prohibit(172,172,small?143:147,{ angle:small?57:-45, thickness:small?28:26, bar:small?19:24, gap:2 })
  return drawing(344,344,plate(344,344,white,black,21,7,8)+icon+ringOrBar)
}

export function bridge() {
  // Warren truss, with separate end panels and deck.
  const truss = line('M120 65L147 30H309L337 65M143 30H312',black,2,'butt')+
    Array.from({length:11},(_,i)=>line('M'+(147+i*16.2)+' 30v35',black,1.5,'butt')).join('')+
    line('M134 48L147 65L163 30L179 65L195 30L212 65L228 30L244 65L260 30L277 65L293 30L309 65L322 48',black,1.5)
  return drawing(465,310,plate(465,310,white,black,25,3,4)+tank(32,29,81,35)+semi(337,29,101,35)+
    path('M27 64H438V107L357 71H99L27 107Z')+truss+label('ONE HEAVY TRUCK',232,116,359,33)+
    label('ALLOWED ON BRIDGE',232,180,411,33)+label('AT ANY ONE TIME',232,244,339,33))
}

export function trucks(id) {
  const large = id === 'R-123-1u'
  const truck = id === 'R-122-2u' ? symbol('delivery-truck',48,86,116,63)+rect(53,148,110,2,black)
    : mirror(216,semi(38,82,140,48))
  const down = path('M96 225H120V255L167 244Q179 242 174 252L108 311L42 252Q37 242 49 244L96 255Z')
  return drawing(216,large?216:345,plate(216,large?216:345,white,black,16,5,5)+
    (large ? truck+prohibit(108,108,91,{thickness:19,gap:1}) :
      move(0,17,truck)+prohibit(108,124,91,{thickness:19,gap:1})+down))
}

export function lanes() {
  const car = path('M0 10Q13 0 26 10L28 32L26 62Q13 67 0 62L-2 32Z')+
    path('M3 20Q13 15 23 20L21 29H5ZM4 51H22V59H4Z',white)+rect(0,30,2,17,white)+rect(24,30,2,17,white)
  return drawing(200,345,plate(200,345,white,black,24,2,4)+
    path('M3 235V23Q3 3 25 3V232H175V3Q197 3 197 23V235Z')+
    rect(48,5,3,228,black)+rect(149,5,3,228,black)+
    [13,33,154,174,194,214].map(y=>rect(99,y,2,13,black)).join('')+
    arrow(75,48,75,11,6)+arrow(125,48,125,11,6)+move(63,157,car)+move(111,157,car)+
    layer('truck',rect(76,85,48,64,black)+rect(81,48,38,41,black,10)+rect(87,73,26,9,white)+
      path('M83 66Q100 60 117 66V69H83Z',white)+rect(78,70,44,2,black)+rect(78,69,2,8,black)+rect(120,69,2,8,black))+
    label('TRUCKS USE',100,249,157,30,black,'b')+label('BOTH LANES',100,293,157,30,black,'b'))
}

function crosshatch(x) {
  // Line segments end on the panel perimeter so no clip ids are required.
  let ink = rect(0,0,72,115,black)
  for (let a=-112;a<72;a+=22.5) {
    const start=Math.max(a,0), end=Math.min(72,115+a)
    const section=line('M'+start+' '+(start-a)+'L'+end+' '+(end-a),white,2.5,'butt')
    ink += section + mirror(72,section)
  }
  return move(x,0,ink)
}

export function tracks() {
  const engine = path('M18 12Q44 -2 70 12V26Q44 10 18 26ZM16 34Q44 11 72 34V59H16ZM21 61H67V75L61 80L74 89L65 96H23L14 89L27 80L21 75Z')+
    disc(32,6,2.5,black)+disc(55,6,2.5,black)+rect(40,3,9,6,black)+
    path('M21 15L40 10V16L21 21ZM48 10L67 15V21L48 16Z',white)+rect(36,34,17,21,white)+
    rect(38,36,13,17,black)+disc(44,28,4,white)+disc(44,43,4,white)+
    line('M30 78L33 64H55L58 78M30 82H58M25 87H63M24 92H64',white,2.7,'butt')
  return drawing(277,345,plate(277,345,white,black,17,5,7)+
    path('M38 52L48 42H65L75 52V69L65 79H48L38 69Z')+prohibit(56.5,60.5,37,{gap:1,thickness:7})+
    label('ZONE',176,36,134,44)+move(20,110,crosshatch(0)+crosshatch(164)+rect(71,0,94,2,black)+rect(71,113,94,2,black)+move(74,7,engine))+
    label('KEEP TRACKS',139,237,227,35)+label('CLEAR',139,286,106,35))
}

function livestock() {
  const rails = [0,7,14].map(y=>rect(5,19+y,57,3,black)).join('')+
    [8,28,43,60].map(x=>rect(x,18,2.5,21,black)).join('')
  const horse = path('M12 20Q18 5 31 11Q43 15 50 10Q53 4 64 1L62 5L70 15L67 18L60 12L49 26L52 36H46L42 27L24 26L20 36H15L16 25Z')
  return layer('livestock truck',horse+rails+path('M1 51L4 48V36H65V21H83L94 35Q95 38 119 39Q126 39 126 49L129 54V61H14L0 58Z')+
    path('M69 24H81L91 35H69Z',white)+[31,99].map(x=>disc(x,62,12,white)+disc(x,62,10.5,black)).join(''))
}

function motorbike() {
  return layer('motorcycle',[16,78].map(x=>ring(x,40,14,black,5)+disc(x,40,6,black)).join('')+
    path('M5 16L13 13L37 18Q51 7 61 9L68 21L54 40L47 43L18 41L30 36L13 26Z')+
    line('M16 40L28 26M78 40L57 3H51M62 13H69V17M1 31Q7 18 22 23M62 32Q70 20 83 24',black,3))
}

export function queue() {
  return drawing(465,233,plate(465,233,white,black,30,3,7)+move(59,18,livestock())+
    label('AND',239,55,60,19,black,'e')+move(297,37,motorbike())+
    label('LIVESTOCK',122,101,77,10,black,'e')+label('MOTORCYCLES',345,101,104,10,black,'e')+
    label('PLEASE PROCEED TO THE',232,125,370,19,black,'e')+
    label('FRONT OF THE LINE WHEN',232,157,381,19,black,'e')+
    label('SIGNALED BY OPERATOR',232,189,357,19,black,'e'))
}

export function ferry(x,y,w,h,ink=black) {
  const waves = [0,9].map(y=>move(0,y,line('M0 45'+Array.from({length:8},()=> 'q3.25 -4 6.5 0t6.5 0').join(''),ink,4,'butt'))).join('')
  return layer('ferry',fit(x,y,w,h,104,59,
    path('M5 22H100L83 42H7ZM15 19L21 13H81L87 19ZM46 10L40 0H50L56 10Z',ink)+waves))
}
