// Symbol coordinates use a 300-unit diamond measured from tip to tip.
import { black, diamond, disc, fit, layer, line, mirror, move, path, rect, red, transform, yellow } from './parts.js'

function windscreen(fill) {
  return path('M8 26L12 5Q34 2 56 5L61 26Z',fill) + disc(21,14,5.8,black) +
    path('M12 26V23Q22 16 30 23L32 26Z')
}

function stoppedCar(last) {
  const flare = path('M0 25L-10 11L4 22L-5 4L9 19L13 5L12 37L-9 52L3 38L-15 42L0 34L-17 30L-1 29L-14 19Z',red)
  const lamp = rect(4,29,14,9,black,2) + rect(5.5,30.5,11,6,red,1)
  return layer('brake lights',flare + (last?mirror(70,flare):'') +
    path('M0 55V52H3V27L6 22L9 4C9 -1 58 -1 59 4L63 21L68 26V52H70V55Z') +
    windscreen(yellow) + rect(13,42,45,10,yellow) + lamp + mirror(70,lamp))
}

function congestion() {
  return [0,1,2].map(i => {
    const x = 83+i*32, y = 88+i*32
    // The yellow gap separates each successive flash and roof.
    return move(x,y,(i ? line('M-13 19L-8 20L-14 8L-6 14L-7 4L7 17L8 5Q10 -3 58 2L61 11',yellow,6) : '') + stoppedCar(i===2))
  }).join('')
}

function gravel() {
  const stones = [[40,166,3],[63,168,7],[72,177,3],[91,166,4],[106,180,3],[132,158,3],[142,165,2],
    [157,158,2],[161,171,3],[198,168,4],[212,181,3],[236,167,7],[254,160,2],[226,185,4],
    [62,191,5],[79,188,2],[95,194,6],[112,190,3],[78,209,7],[103,216,4],[95,227,2],[112,235,3],
    [132,229,5],[144,217,3],[161,205,7],[180,192,4],[179,231,6],[203,222,4],[213,213,3],
    [226,200,4],[131,253,7],[154,241,3],[157,225,3],[173,254,3],[149,259,7],[150,277,4]]
  return layer('loose gravel',rect(27,150,244,4,black) + stones.map(([x,y,r],i) =>
    transform(`translate(${x} ${y}) rotate(${i*71}) scale(${r})`,
      path('M-1 0L-.8 -.81L.35 -.97L1 -.37L.83 .49L.13 .96L-.89 .61Z'))).join(''))
}

function expansionJoint() {
  const wave = line('M85 97Q69 128 83 143M66 109Q58 121 61 134M53 122Q46 128 46 136',black,4.4)
  const grid = Array.from({ length: 17 },(_,i) => {
    const x = 49+i*5.5
    const y = x<68 ? 162+18*(68-x)/21 : 162
    return line(`M${x} ${y}l-13 ${181-y}M${x-2} ${y}l14 ${181-y}`,black,2,'butt')
  }).join('')
  const rumble = grid+line('M31 162H137M38 168H137M46 174H137M52 180H137',black,1.5,'butt')
  return wave + mirror(300,wave) + rumble + mirror(300,rumble) +
    path('M117 151H183L170 179H130Z',yellow) +
    path('M136 89L134 75C134 58 166 58 166 75L164 89ZM126 91H174L201 116Q204 122 198 122H183L169 109V125L184 140L172 176H160L165 150H135L140 176H128L116 140L131 125V109L117 122H102Q96 122 99 116Z') +
    disc(99,103,7.2,black) + disc(201,103,7.2,black) + rect(142.5,154,15,44,black,2)
}

function bridge(ahead) {
  const truss = path('M0 54H40L55 0H167L181 54H224V62H184Q184 76 188 83L183 89Q174 78 164 84V63H60V84Q49 78 41 89L36 83Q40 78 40 62H0Z') +
    path('M54 51L62 21L75 51ZM72 11H102L85 42ZM94 51L112 20L130 51ZM122 11H151L139 42ZM148 51L161 21L169 51Z',yellow) +
    line('M47 93q5 -10 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0',black,9)
  const up = path('M133 97V83L106 88Q99 88 103 81L150 25L197 81Q201 88 194 88L167 83V97Z')
  return ahead ? up+move(38,108,truss) : fit(19,86,262,123,224,103,truss)
}

function singleFile() {
  const arm = line('M142 55L131 66L140 74M158 55L169 66L160 74',black,5) + rect(131,74,38,6,black)
  const road = path('M107 62H112L72 204L68 199Z')
  const car = path('M94 185L108 149C109 144 193 144 194 149L207 185L203 215H197V228H182V215H118V228H103V215H98Z') +
    path('M111 154Q112 151 116 151H185Q189 151 190 154L199 179Q201 186 194 186H108Q101 186 103 179Z',yellow) +
    disc(127,171,9,black) + path('M113 182Q127 170 141 182Z')
  return road + mirror(300,road) + car + disc(150,44,7,black) + arm +
    path('M141 53H159V77H160V115H154V89H146V102H140V77H141Z') + rect(147,83,6,45,black)
}

function caterpillar() {
  const belt = 'M12 35L49 12L72 35Z'
  const wheel = (x,y,r) => disc(x,y,r,black)+disc(x,y,r*.36,yellow)
  const cleats = (x,y,angle,count) => transform(`translate(${x} ${y}) rotate(${angle})`,
    Array.from({length:count},(_,i) => rect(i*7.5,-7,3.3,6.5,black)).join(''))
  return line(belt,black,4.3)+wheel(12,35,9)+wheel(49,14,12)+wheel(72,35,9)+
    cleats(9,34,-32,6)+cleats(51,10,45,5)+cleats(74,40,180,9)+
    rect(1,33,5,4,black)+rect(78,33,5,4,black)+rect(45,0,4,4,black)
}

function trackedVehicle() {
  const tracks = caterpillar()
  const wheels = move(52,143,tracks) + move(164,143,mirror(84,tracks))
  const body = path('M95 130L129 123L135 123L149 132H174L184 124L214 125V139Q173 133 165 167H137Q129 132 95 139Z') +
    line('M97 125V118H122M188 118H215M130 127L135 113',black,4)
  const rider = disc(156,78,11.5,black) + line('M144 77L159 75L158 82L146 86',yellow,1.6) +
    line('M147 157Q143 142 146 134L159 123L153 112L144 114',yellow,6) +
    path('M151 159L147 137Q147 130 163 124L159 113L142 115L140 108Q152 106 159 95C166 80 179 84 181 101L186 127Q186 138 169 138L157 139L160 159Z') +
    line('M145 115Q166 110 170 100M157 127Q166 119 174 120M165 138Q184 141 186 128',yellow,2) +disc(137,111,4.2,black)
  return wheels + body + rider
}

function schoolBus() {
  const wheel = x => disc(x,182,15.5,yellow)+disc(x,182,11.6,black)
  return path('M47 116H55V123H52L51 119ZM56 113H214V125H56ZM216 114H224L220 119V122H216ZM56 123H211L214 144L246 148Q250 149 250 152V170H253V178H53V156L56 142Z') +
    Array.from({length:7},(_,i)=>rect(60+18.2*i,126,13.1,17,yellow)).join('') +
    rect(186,126,17.5,49,yellow) + rect(207,126,3,18,yellow) + rect(60,155,122,3,yellow) + wheel(111)+wheel(232)
}

export function warningSymbol(name) {
  switch(name) {
    case 'W-036': return congestion()
    case 'W-115-4u': return expansionJoint()
    case 'W-123-2Au': case 'W-123-2u': return bridge(name === 'W-123-2Au')
    case 'W-131-1-u': return singleFile()
    case 'W-309-4L': return trackedVehicle()
    case 'W-309-4R': return mirror(300, trackedVehicle())
    case 'W-312-1L': return schoolBus()
    case 'W-312-1R': return mirror(300, schoolBus())
    case 'W-350': return lowClearance()
    case 'W-355': case 'W-356': return flooded(name === 'W-355')
    case 'W-041-8': return gravel()
  }
}

export function signDiamond(name, x, y, size, content = warningSymbol(name)) {
  return layer(name,fit(x,y,size,size,300,300,diamond(300,yellow,7,2.9,4.3)+content))
}

export function lowClearance() {
  const rails = path('M102 217L142 135H146L110 217ZM198 217L158 135H154L190 217Z')
  const ties = [141,148,156,166,178,193,210].map((y,i) => {
    const w = 34+(y-141)*1.09
    return path(`M${150-w/2} ${y}l${2+i*.45} ${-2-i}h${w-4-i*.9}l${2+i*.45} ${2+i}Z`)
  }).join('')
  const road = line('M35 157L147 133L269 156',black,4.5,'butt')
  const cab = transform('translate(43 122) rotate(-12)',
    path('M0 5L12 2L20 -10H32V12H61V18H0ZM49 6H67V16H49Z') +
    path('M16 1L22 -7H29V1Z',yellow) + disc(11,20,7.5,black)+disc(45,20,6,black)+disc(59,20,6,black))
  const trailer = path('M90 119L107 115L212 129L222 125L252 130L262 142L259 144L249 133L225 130L215 138L114 122L108 120L92 123Z') +
    disc(230,140,6.5,black)+disc(245,143,6.5,black)
  return rails+ties+road+cab+trailer
}

export function flooded(rain) {
  const lanes = path('M0 0H56V193H0Z') + rect(24.5,13,7,37,yellow) + rect(24.5,134,7,37,yellow)
  const water = 'M-21 87Q-9 96 3 87Q15 96 27 87Q39 96 51 87Q63 96 75 87'
  const waves = [0,13,26].map(d => move(0,d,line(water,yellow,11)+line(water,black,6))).join('')
  const road = fit(rain ? 94 : 121,rain ? 71 : 52,rain ? 46 : 58,rain ? 158 : 196,56,193,
    lanes + rect(0,89,56,22,yellow) + waves)
  if (!rain) return road
  const cloud = path('M147 101Q144 96 149 96Q148 89 157 91Q155 80 166 80Q166 73 173 73Q172 63 184 65Q198 52 202 66V72Q209 70 211 76Q220 75 218 83Q228 82 226 92Q235 93 232 99L150 102Z')
  const drop = path('M5 0L2 10Q-1 16 -5 12Q-8 9 -4 6Z')
  return road+layer('cloud and rain',cloud + move(160,108,drop) + move(181,106,drop) + move(198,113,drop) + move(165,124,drop))
}

// Dual beacons fitted to an overhead panel. The mounting box is square,
// with a metal rim and a dark ring around each amber lens.
export function flashers(w, size, lens='#ef8432') {
  const unit = rect(0,0,100,100,black)+disc(50,50,46.4,'#bbbaba') +
    disc(50,50,42.3,'#000')+disc(50,50,37.6,lens)
  return layer('signal heads',fit(0,0,size,size,100,100,unit)+fit(w-size,0,size,size,100,100,unit))
}
