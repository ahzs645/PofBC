import originals from '../history/plates/2016.json'
import { black, diamond, disc, drawing, fit, label, layer, line, path, plate, rect, symbol, white, yellow } from './parts.js'
import { arrow } from './arrows.js'
import { condensed } from './condensed.js'
import { bike, pedestrian } from './mobility.js'
import { flashers, signDiamond, warningSymbol } from './warningSymbols.js'

const words = (s,x,y,w,h,font='c',style={}) => label(s,x,y,w,h,black,font,style)
const open = (s,x,y,w,h,font='d') => words(s,x,y,w,h,font,{hollow:.016})
const field = (w,h) => plate(w,h,yellow,black,18,0,4)
const tab = (w,h,body) => {
  const k = w/340
  return drawing(w,h,plate(w,h,yellow,black,20*k,5.4*k,7.8*k)+body)
}
const unit = (s,x,y,w,h) => words(s,x,y,w,h,'sans',{weight:.005})
const digits = (s,x,y,w,h,ux,uw) => open(s,x,y,w,h,'sans') + unit('m',ux,y,uw,h)

// A complete secondary plate, or a pictogram from a named part of one.
// These signs retain the foliage, antlers and car from the printed index.
function inset(key,x,y,size,part=null,outline=false) {
  const [w,h,svg] = originals[key]
  const body = part ? svg.replace(/<path [^>]+>/g, s => {
    if (!s.includes('data-part="'+part+'"')) return ''
    return outline ? s.replace(/fill="[^"]+"/, 'fill="none" stroke="#181511" stroke-width=".48"') : s
  }) : svg
  return layer(key,fit(x,y,size,size,w,h,body.replaceAll('#fff200',yellow)))
}

function tracks() {
  const rails = rect(51,656,648,21,black)+rect(51,707,648,21,black)
  const ties = Array.from({length:7},(_,i) => rect(96+i*86,632,42,121,black)).join('')
  return drawing(750,900,plate(750,900,yellow,black,49,16,20)+rect(56,181,638,75,black)+rect(338,58,75,564,black)+rect(338,763,75,80,black)+
    layer('railway',rails+ties)+arrow(551,392,551,260,12,black,{sharp:true,head:4.7,length:1.06})+
    arrow(551,495,551,630,12,black,{sharp:true,head:4.7,length:1.06})+digits('25',519,404,126,77,643,72))
}

function warningTab(id) {
  switch(id) {
    case 'W-010-8T': return tab(340,272,digits('25',137,30,89,55,222,50)+
      words('BETWEEN',170,105,243,33,'e',{track:.1})+words('TRACKS  &',170,154,260,33,'e',{track:.1})+
      words('HIGHWAY',170,203,245,33,'e',{track:.1}))
    case 'W-022-u': return tab(300,300,open('60',150,35,218,137,'sans')+unit('km/h',150,192,211,69))
    case 'W-041-2 OL': case 'W-041-2 OL (2)': {
      const icy = id.endsWith('OL')
      return drawing(370,200,rect(0,0,370,200,yellow,6)+words(icy?'ICY':'WET',185,29,icy?206:292,147,'c'))
    }
    case 'W-041-8T': return tab(360,270,words('GRAVEL',180,31,282,54,'d')+words('ROAD',180,104,203,54,'d')+
      words('AHEAD',180,177,251,54,'d'))
    case 'W-042-1Ta': return tab(360,180,words('NO',180,24,94,54,'d')+words('STOPPING',180,97,301,54,'d'))
    case 'W-042-1Ta-xxx': return drawing(800,100,plate(800,100,yellow,black,23,0,9)+words('NO STOPPING',400,19,548,60,'d'))
    case 'W-123-2Tbu': return tab(400,200,open('XXX',139,48,222,104,'b')+unit('m',318,38,80,113))
    case 'W-131-1-Tb-u': return tab(360,180,words('SINGLE FILE',180,26,290,53,'b')+words('ON BRIDGE',180,98,282,53,'b'))
    case 'W-309-4Td': return tab(360,270,words('FOR',180,38,185,83,'d')+open('XXX',125,150,177,84,'b')+unit('m',273,142,74,92))
    case 'W-350-Ta': return tab(360,180,words('LOW GROUND',180,31,296,38,'c')+words('CLEARANCE',180,91,252,38,'c'))
  }
  if (/^W-312-1T/.test(id)) {
    const h = id.endsWith('x') ? 144 : 180
    const y = (h-72)/2
    if (id.includes('Tc')) return tab(360,h,digits('400',136,y,166,72,277,69))
    return tab(360,h,words(id.includes('Ta')?'CROSSING':'MERGING',180,y,305,72,'b'))
  }
}

function overhead(id) {
  const w = 480, h = 240
  const base = field(w,h)
  const speed = (text,x,y,width) => condensed(text,x,y,width,37,black)
  switch(id) {
    case 'W-036-xx': return drawing(w,300,field(w,300)+flashers(w,81)+signDiamond('W-036',134,15,212)+
      words('CONGESTION',240,240,373,36,'e',{track:.09}))
    case 'W-041-2': return drawing(w,h,base+inset('W-041-1',16,20,200)+
      words('AVOID',322,26,195,40,'e',{track:.08})+words('CRUISE',327,85,148,30,'d')+
      words('CONTROL',327,132,188,30,'d')+words('WHEN ROAD IS',281,181,211,30,'b')+
      layer('condition overlay',rect(391,175,75,41,'#b6a500',4)+rect(392,176,73,39,yellow,3)))
    case 'W-131-2': return drawing(w,300,field(w,300)+flashers(w,80)+signDiamond('W-131-1-u',141,18,198)+
      rect(0,227,w,5,black)+words('SINGLE FILE ON BRIDGE',240,246,427,36,'b'))
    case 'W-312-2xxx': return drawing(w,h,base+signDiamond('W-312-1L',17,18,204)+
      words('SCHOOL',327,25,211,35,'e')+words('BUS',327,75,101,35,'e')+words('ZONE',327,126,139,35,'e')+
      words('NEXT',242,177,119,35,'d')+open('X',345,176,29,37)+unit('km',423,173,64,40))
    case 'W-318-R-xxx': return drawing(w,h,base+inset('W-318-R',140,14,200)+
      speed('TRUCKS',101,181,153)+speed('TURNING',374,181,178))
    case 'W-328-3Lxxx': return drawing(w,h,plate(w,h,yellow,black,33,0,7)+flashers(w,49)+
      words('SLOW TRUCKS',240,16,342,38,'d')+
      signDiamond('truck',35,65,160,rect(58,114,118,51,black)+
        path('M182 119H191V153H222V162H243L248 174H177V164H182ZM195 134H213L218 150H195Z')+
        rect(198,137,13,10,yellow)+[77,100,166,231].map(x=>disc(x,172,10.5,black)).join(''))+
      words('MERGING',324,90,203,37,'c')+words('FROM LEFT',324,148,229,37,'c'))
  }
}

function runaway(id) {
  const flap = id === 'W-323'
  const h = flap ? 183 : 142
  const orange = '#f68b38'
  const code = rect(80,96,59,59,white)+rect(82,98,55,55,'#919191')+label('A',109,106,39,40,white,'sans')
  return drawing(480,h,rect(0,0,480,h,orange)+line(`M6 6H474V${h-6}H6Z`,black,5)+
    rect(0,h/2,480,1.7,black)+(flap ?
      words('RUNAWAY LANE',240,33,427,39,'e')+code+words('CLOSED',286,107,215,39,'e') :
      words('CLOSED',240,36,321,70,'d')))
}

function animalBoard(id) {
  const key = id.slice(0,-3)
  const sheep = key.endsWith('5')
  const animal = {
    'W-064-4':words('CARIBOU',339,53,228,42,'c',{track:.06}),
    'W-064-5':words('MOUNTAIN',329,30,254,39,'c')+words('SHEEP',329,89,148,39,'c'),
    'W-064-7':words('MOUNTAIN',336,45,250,36,'c')+words('GOAT',336,105,116,36,'c'),
    'W-064-8':words('BISON',349,65,207,45,'e',{track:.12})
  }[key]
  const distance = sheep ? words('NEXT',250,174,95,35)+rect(306,166,76,49,'#a89216',2)+
    rect(307,167,74,47,yellow,1)+unit('km',423,171,65,38) : words('NEXT XX',281,174,163,35,'guide-middle')+unit('km',423,171,65,38)
  return drawing(480,240,field(480,240)+inset(key,17,16,208)+animal+distance)
}

function bears() {
  const bear = 'M1 19L6 14L7 8L11 11Q18 4 26 6C36 10 42 3 51 13Q55 18 54 32L56 39H46L44 36L46 32L41 25L39 33L34 39H27L26 36L31 30L29 27L23 26L20 33L19 38H11L10 36L14 32L12 23L7 24Z'
  const ink = line(bear,black,1.2)
  return fit(13,34,56,32,56,40,ink)+fit(70,44,20,20,56,40,ink)
}

function corridor(id) {
  const use = id.startsWith('W-076')
  const pair = id.startsWith('W-067')
  const gateway = id.includes('-1')
  const w = pair ? 440 : 480
  const h = gateway ? (use ? 384 : 400) : (use ? 288 : 300)
  const height = gateway ? h-82 : h
  const cx = pair ? 153 : 165
  const size = Math.min(136,(height-44)/2)
  const icon = (x,y,shape) => fit(x,y,size,size,100,100,diamond(100,yellow,2,0,1.4)+shape)
  const deer = inset('W-064-1',0,0,100,'animal',true)
  const upper = use ? pedestrian(35,20,36,48)+rect(28,71,49,1.8,black) : pair ? deer : inset('W-064-2',0,0,100,'animal',true)
  const lower = use ? symbol('horse-rider',23,19,54,54) : pair ? bears() : deer
  const middle = use ? bike(15,29,70,41) : bears()
  const x = w-size-17
  const symbols = icon(x,19,upper) + icon(x,height-size-19,lower) + (pair?'':icon(x-size*.56,(height-size)/2,middle))
  const legend = words(use?'MULTIUSE':'WILDLIFE',cx,33,253,39,'d',{track:.07}) +
    words('CORRIDOR',cx,94,210,30,'d') + words('DRIVE',cx,height-121,146,34,'d',{track:.09}) +
    words('WITH CARE',cx,height-66,pair?264:286,34,'d',{track:.09})
  const next = rect(0,height-2,w,4,black)+words('NEXT',w/2-102,height+22,118,34,'e') +
    (use?words:open)('XXX',w/2+34,height+22,93,34,'d')+unit('km',w/2+135,height+21,61,35)
  return drawing(w,h,plate(w,h,yellow,black,24,0,5)+symbols+legend+(gateway?next:''))
}

function detection() {
  return drawing(300,400,plate(300,400,yellow,black,0,0,5)+flashers(300,87,'#ffdf40')+
    inset('W-064-3',6,15,309,'animal')+rect(17,242,266,141,black)+
    label('SLOW',150,258,194,40,yellow,'e')+label('DOWN',150,319,205,40,yellow,'e'))
}

export default function warning({id}) {
  const drawingOfTab = warningTab(id)
  if (drawingOfTab) return drawingOfTab
  if (id === 'W-010-8') return tracks()
  if (id === 'W-069') return detection()
  if (id === 'W-322-T1' || id === 'W-323') return runaway(id)
  if (id.startsWith('W-064-')) return animalBoard(id)
  if (/^W-0(66|67|76)-/.test(id)) return corridor(id)
  const overheadPanel = overhead(id)
  if (overheadPanel) return overheadPanel
  const mark = warningSymbol(id)
  if (!mark) throw new Error('Unknown warning sign ' + id)
  const car = id === 'W-041-8' ? inset('W-041-1',0,-1,300,'car')+inset('W-041-1',0,-1,300,'skid') : ''
  return drawing(300,300,signDiamond(id,0,0,300,mark+car))
}
