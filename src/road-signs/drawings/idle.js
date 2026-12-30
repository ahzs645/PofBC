import livesmart from '../../../public/identity-collected/sub-livesmart-bc/livesmart-bc.svg?raw'
import { CURRENT_MARK } from '../../assets/currentMark.js'
import { black, disc, drawing, fit, label, layer, line, n, path, plate, rect, ring, transform, white } from './parts.js'

const navy = '#0c2b70'
const bcBlue = '#01407f'
const amber = '#fbb419'
const crimson = '#d81032'
const heading = (t,x,y,w,h,ink) => label(t,x,y,w,h,ink,'guide-wide',{weight:.034,track:.025})

// The older horizontal signature puts the sun beside the name.
function signature(x,y,w) {
  const colors = { wordmark:white, mountains:'#516d9e', knockout:white, sun:amber }
  const paths = (letters) => CURRENT_MARK.en.shapes.filter(s => (s.role === 'wordmark') === letters)
    .map(s => path(s.d,colors[s.role])).join('')
  return layer('provincial signature',fit(x,y,w,w*38/110,110,38,
    fit(-6,0,57,28,36,19,paths(false)) + fit(46,5,64,20,36,10,transform('translate(0 -21)',paths(true))) +
    rect(46,28,64,.8,white) + label('The Best Place on Earth',78,32,64,5,white,'serif')))
}

function footer(power) {
  const live = livesmart.slice(livesmart.indexOf('<g '),livesmart.lastIndexOf('</g>')+4)
    .replace(/ clip-path="[^"]+"/,'').replaceAll('#004b8d',white)
  const free = transform('translate(179 484) skewX(-13)',heading('Idle',42,0,30,12,white) +
    heading('Free BC',59,16,70,12,'#8bc550') + line('M10 20h5l4 5 6 -8h5m-10 0 5 8h5',white,1.5) +
    path('M4 18h5l2 3H6ZM11 24h6l1 3h-5Z','#78c852'))
  return layer('campaign marks',signature(38,480,110) +
    (power ? transform('translate(94 0)',free) : free +
      fit(296,483,109,32,148.401,43.553,transform('translate(-156 -49.091)',live))))
}

function plume(truck) {
  // A regular screen replaces the incidental dots in the catalogue printing.
  // Keep its density inside the cloud separate from the outline.
  const cloud = truck
    ? 'M204 112Q207 85 228 99Q240 110 249 94Q261 88 270 99Q278 88 291 98Q302 86 313 96Q323 84 339 94Q354 83 368 94Q383 81 400 94L420 87V215Q388 220 377 196Q358 210 344 187Q321 193 312 175Q291 181 287 160Q267 166 265 141Q246 139 248 124Q235 129 225 113Q217 107 204 112Z'
    : 'M150 234Q157 226 168 227Q181 209 193 216Q192 198 211 196Q212 176 235 178Q242 159 263 166Q270 145 293 152Q303 133 325 146Q337 119 364 127Q378 98 413 115L420 104V258Q402 259 393 249Q371 265 348 248Q331 260 316 248Q296 261 283 246Q268 256 258 244Q243 255 236 242Q225 251 216 240Q202 250 191 240Q183 230 172 236Q161 246 150 234Z'
  const name = truck ? 'exhaust-truck' : 'exhaust-car'
  const dots = []
  for (let y=0; y<34; y++) for (let x=0; x<58; x++) {
    const px = 151+x*4.8+(y%2)*2.4
    const py = (truck ? 84 : 104)+y*4.8
    const mid = truck ? (px-205)*.32+93 : 237-(px-151)*.26
    const reach = (px-149)*.31
    const u = Math.abs(py-mid)/reach
    if (u<1 && px<420) dots.push(disc(n(px),n(py),n(1.7-1.25*u),black))
  }
  return layer('exhaust',`<defs><clipPath id="${name}">${path(cloud)}</clipPath></defs>` + path(cloud,white) +
    `<g clip-path="url(#${name})">${dots.join('')}</g>`+line(cloud,black,1.8))
}

function engine(truck) {
  const car = path('M24 126H51Q59 126 67 132L96 160Q145 162 152 170Q157 177 158 193Q168 192 166 205Q164 217 148 217L160 230L155 234L134 222H119A34 34 0 0 0 52 227H24V159H72Q60 134 52 134H24Z')
  const cab = path('M69 232H73V204Q73 188 89 187L135 184L145 153L150 149L204 151V116H212V149H214V222H208V226H227L240 221V211H345L366 224H419V237H366L340 223H326L333 228V244Q298 201 276 241L243 232H196V255H143Q123 201 92 225L82 245H71ZM142 184L154 188V157H149ZM158 158V187H193V158Z')
  const wheels = truck ? [110,255,307].map(x => ring(x,256,24,black,12)).join('') : ring(86,221,27,black,15)
  return layer('engine',(truck ? cab : car)+wheels) + ring(222,186,105,crimson,14) + plume(truck) +
    line('M156 113L288 259',crimson,15,'butt')
}

function power() {
  return drawing(404,536,plate(404,536,white,black,26,2,1.5) +
    rect(18,19,368,498,amber,11) + rect(18,455,368,6,white) +
    path('M18 460H386V507Q386 518 375 518H29Q18 518 18 507Z',bcBlue) +
    heading('B.C. Is Idle Free',202,40,316,31,bcBlue) +
    disc(118,145,40,bcBlue)+disc(118,127,8,amber)+disc(118,164,8,amber) +
    path('M223 104H237L247 115Q272 115 282 137H295Q325 137 325 166V251H313V166Q313 150 295 150H282Q275 172 247 174L237 185H223V171H203A8 8 0 0 1 203 155H223V134H203A8 8 0 0 1 203 118H223Z',bcBlue) +
    path('M168 129L189 97L192 104L205 88L209 94L223 90L206 107L205 101L191 116L189 109ZM169 149L187 167L180 166L196 187L188 184L209 205L177 179L184 179Z',crimson) +
    heading('Plug Into',152,221,202,31,bcBlue) + heading('Conservation',202,269,301,31,bcBlue) +
    rect(47,326,311,3,black) + heading('Use Power',202,350,274,33,crimson) +
    heading('Outlets',202,400,193,34,crimson) + fit(5,13,395,526,442,550,footer(true)))
}

export default function idle(id) {
  if (id === 'P-080-1') return power()
  const number = Number(id.at(-1))
  return drawing(442,550,plate(442,550,white,black,29,5,1.5) +
    rect(24,24,396,503,amber,10) + rect(24,466,396,6,white) +
    path('M24 471H420V517Q420 527 410 527H34Q24 527 24 517Z',navy) +
    heading('B.C. Is Idle Free',221,37,353,34,navy) + engine(number>2) +
    (number%2 ? heading('Turn Engine Off',222,301,354,34,navy) : heading('No Idling',221,301,199,34,navy)) +
    rect(40,351,365,5,black) + heading('Improve',219,366,176,34,crimson) +
    heading('Air Quality',219,415,232,34,crimson) + footer(false))
}
