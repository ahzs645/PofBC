import work from '../history/plates/1999.json'
import graphic from '../history/plates/2016.json'
import { black, diamond, disc, fit, layer, line, mirror, move, path, rect, red, ring, transform, white, yellow } from './parts.js'
import { bike } from './mobility.js'
import { arrow } from './arrows.js'
import { warningSymbol } from './warningSymbols.js'

export const orange = '#f58936'
export const darkOrange = '#f57927'
const dark = '#170b05'

// Recolour the work-zone orange while keeping the original icon. The
// surveyor was previously shown under a pair of flags on C-36.
export function earlier(code,fill) {
  const [w,h,body] = work[code]
  return fit(0,0,300,300,w,h,body.replaceAll('#f9a23c',fill).replaceAll('#009b68','#007c6c').replaceAll('#ffe154','#ffd45a'))
}
export function surveyor(ahead) {
  const drawing = work['C-36'][2].replace(/<path [^>]+>/g,p=>p.includes('data-part="surveyor"')?p:'')
  const person = fit(ahead?87:74,ahead?106:76,ahead?126:147,ahead?114:133,28.6,24,move(-22.5,-42.6,drawing))
  return person + (ahead ? arrow(150,94,150,34,17,dark,{head:5.2,length:.5}) : '')
}

export function drone(x,y,w,h) {
  const rotor = move(39,6,path('M-39 0Q-31 -3 -8 -2L-4 -1V2Q-10 4 -39 1ZM39 0Q31 -3 8 -2L4 -1V2Q10 4 39 1ZM-2 -3H2V2H-2Z')+
    rect(-5,4,10,7,black))
  const arm = rotor+path('M31 12H48L72 7L92 7V29H79L75 22H31ZM63 28L71 23L75 30C69 33 66 45 66 67H63Z')
  return layer('drone',fit(x,y,w,h,180,67,arm+mirror(180,arm)))
}

function pilotLamp() {
  return line('M11 39L2 29L23 32L11 12L29 23L30 3L40 25L57 5L50 27L70 18L56 35L72 39H11Z',black,1.7)+
    path('M11 38L4 30L24 33L13 15L30 25L31 6L40 27L55 9L49 29L67 21L54 36L67 38Z',yellow)+
    rect(29,31,10,10,black,2)
}

export function pilot(x,y,w,h) {
  const car = path('M2 95V84L7 82L10 64Q10 60 15 59L51 54L69 33H104L109 54H184Q190 54 190 59V76L195 82V91L162 95A21 21 0 0 0 120 95H65A21 21 0 0 0 23 95Z')+
    disc(44,95,16.5,black)+disc(141,95,16.5,black)
  const flag = line('M105 51L135 10',black,3)+path('M134 13Q143 20 151 21L164 30L152 47Q143 40 133 37L122 31Z',red)+
    line('M134 13Q143 20 151 21L164 30L152 47Q143 40 133 37L122 31Z',black,1.7)
  return layer('pilot truck',fit(x,y,w,h,195,112,move(54,-6,pilotLamp())+flag+car))
}

export function motorcycle() {
  const dots = []
  for(let row=0;row<10;row++) {
    const w=79-row*8
    for(let j=-w;j<=w;j+=14) {
      const t = row*17+j
      const x = 150+j+Math.sin(t)*3
      const y = 207+row*8-((j/80)**2)*9+Math.cos(t)*2
      dots.push(transform(`translate(${x} ${y}) rotate(${t*7})`,path('M-4 -1L-2 -4L5 -2L3 3L-4 2Z')))
    }
  }
  const flare = line('M65 114Q65 132 86 145M56 128Q56 139 68 146M49 142L53 152',black,4)
  const person = path('M134 82L132 66C132 46 167 46 167 66L166 82ZM122 84H175L206 118H183L167 104V119L187 140L176 182H160L165 146H134L139 182H123L112 140L133 119V104L117 118H94Z')+
    disc(89,109,8,black)+disc(211,109,8,black)+rect(142,153,16,48,black,2)
  return layer('rider',transform('rotate(-10 150 123)',flare+mirror(300,flare)+person))+layer('gravel',dots.join(''))
}

export function towing(ahead) {
  const rim = x => ring(x,186,17,black,9)
  const car = path('M7 150L54 136L84 154L109 149L117 169L124 169L126 174L93 181A22 22 0 0 0 49 188L36 179Z')+
    path('M15 151L25 149L25 162ZM35 148L56 143L72 155L36 163Z',orange)
  const rope = line('M121 172L163 123',black,2,'butt')
  const tow = path('M160 119H185L241 158H270V132L289 151L263 178A23 23 0 0 0 219 195H179V158H202L187 128H160ZM199 132L211 158H228Z')
  return layer('tow truck',car+rope+tow+rim(71)+rim(241)+
    (ahead?arrow(150,92,150,34,17,dark,{head:5.1,length:.49}):''))
}

function smallCar(color) {
  const opposite = color===white?white:orange
  return path('M0 23L8 4Q9 1 16 1H40Q47 1 48 4L56 23L53 39H48V45H41V39H15V45H8V39H3Z',black)+
    path('M2 23L10 5Q10 3 16 3H40Q46 3 46 5L54 23L51 37H46V43H43V37H13V43H10V37H5Z',color===white?white:black)+
    path('M8 22L14 6H42L48 22Z',black)+disc(20,15,4,opposite)+disc(36,15,4,opposite)+
    path('M14 21Q20 14 26 21ZM30 21Q36 14 42 21Z',opposite)
}

export function zipper(right) {
  const pattern = path('M142 0H269Q300 0 300 31V300L142 173Z')+
    move(157,48,diamond(126,orange,4,3,3)+arrow(86,86,39,39,14,black))+
    rect(142,305,16,129,black,3)
  const cars = [[41,24,white],[44,88,orange],[41,151,white],[105,226,orange],[41,286,white],[31,355,white],
    [184,293,orange],[207,374,orange]].map(([x,y,c])=>move(x,y,smallCar(c))).join('')
  return right ? mirror(300,pattern+cars) : pattern+cars
}

export function sheep() {
  const [w,h,ram] = graphic['W-064-5']
  return fit(16,19,172,172,w,h,ram.replaceAll('#fff200',orange))
}

export function vision() {
  // Diagonal hatching ends exactly at the four edges of the inset diamond.
  const bars = Array.from({length:18},(_,i)=> {
    const x = (1+i)*10.5
    return line(`M${x} 4V198`,black,2.8,'butt')
  }).join('')
  const hatch = transform('translate(150 150) rotate(45) translate(-101 -101)',bars)
  const car = graphic['W-041-1'][2].replace(/<path [^>]+>/g,p=>p.includes('data-part="car"')?p:'')
  return hatch+rect(82,96,137,93,orange,5)+fit(86,99,128,89,17.7,12.8,move(-14.8,-11.5,car))
}

export function chippings() {
  const car = path('M8 152L49 110H100L111 156V214H95V195H53Z')+
    path('M13 151L51 115H96L104 151ZM22 166H76V173H31Z',darkOrange)+disc(96,168,8,darkOrange)
  const oncoming = mirror(300,path('M8 152L49 110H100L111 156V214H95V195H53Z')+
    path('M13 151L51 115H96L104 151Z',darkOrange)+disc(70,132,10,black)+path('M54 154Q54 140 70 140Q86 140 86 154Z'))
  const stones = path('M147 97L151 92L160 95L159 104L150 106L146 103ZM137 125Q142 120 148 129Q145 137 139 131ZM123 150L131 148L134 155L128 160L122 157ZM120 187Q129 170 136 178Q137 188 123 191ZM140 166L145 159L153 163L155 171L144 174ZM155 193L160 189L165 193L159 198Z')
  return car + oncoming + stones + line('M145 139L182 158M167 112L190 136M154 123L159 127M158 181L187 175M156 204L182 195',black,3.5,'butt')
}

export function bicycleSkid() {
  const tires = path('M92 160H102Q102 178 121 181Q144 182 135 197L124 220L112 213L125 192Q96 191 92 160ZM191 160H202Q202 174 217 176Q239 182 221 197L128 252L121 239L214 189Q192 184 191 160Z')
  return bike(73,64,152,87,black) + tires
}

export function constructionSymbol(id) {
  switch(id) {
    case 'C-003': case 'C-003-A': return surveyor(id.endsWith('-A'))
    case 'C-019': return motorcycle()
    case 'C-070-1': case 'C-070-2': return towing(id.endsWith('-1'))
    case 'C-133': return warningSymbol('W-036').replaceAll(yellow,orange)
    case 'C-183': return bicycleSkid()
    case 'C-185-2': return vision()
    case 'C-185-5': return chippings()
    case 'C-184': return fit(61,108,178,148,300,206,move(0,-39,warningSymbol('W-131-1-u'))).replaceAll(yellow,orange)
  }
}
