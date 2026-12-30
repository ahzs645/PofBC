import { black, diamond, disc, drawing, fit, label, layer, line, move, path, plate, rect, red, transform, white } from './parts.js'
import { arrow, prohibit } from './arrows.js'
import { projectBoard } from './projectBoards.js'
import { constructionSymbol, darkOrange, drone, earlier, orange, pilot, sheep, zipper } from './workZone.js'

const text = (s,x,y,w,h,font='c',ink=black,opts) => label(s,x,y,w,h,ink,font,opts)
const open = (s,x,y,w,h,font='d') => text(s,x,y,w,h,font,black,{hollow:.018})
const normal = (body,color=orange) => drawing(300,300,diamond(300,color,8,2.6,4.8)+body)
const panel = (w,h,ink,marks) => drawing(w,h,plate(w,h,ink,black,17,5,8)+marks)
const lines = (rows,x,h,series='c') => rows.map(([s,y,w])=>text(s,x,y,w,h,series)).join('')

// The cursive legend on the end-of-project panel is not the tall
// lettering on the older C-23. The two joined words are drawn here.
function thankYou() {
  const t = path('M2 17Q18 6 44 3Q49 3 48 10Q34 11 27 14Q16 31 11 54L3 55Q4 41 17 16L6 22Z')
  const hank = line('M40 18Q33 29 26 47Q47 16 38 40Q35 51 48 37Q55 26 61 31Q55 45 48 45T54 32M63 29Q53 54 71 32L75 24L68 42Q90 9 82 32Q78 44 88 33L97 12L102 5L87 36L104 19M94 29Q100 43 111 24',black,6.3)
  const y = path('M130 8Q136 6 140 11Q134 17 135 29Q145 17 155 7Q162 6 162 12Q142 34 136 54Q128 56 126 52L134 37Q123 32 130 8Z')
  const ou = line('M169 26Q160 22 154 36Q150 48 162 44Q171 37 169 26Q162 33 173 32L182 23Q175 33 175 39Q178 48 192 24Q180 53 201 25',black,5.6)
  return layer('Thank You',fit(55,100,332,112,212,72,transform('translate(5 5) skewX(-3)',t+hank+move(7,4,y+ou))))
}

function projectEnd() {
  return drawing(450,300,plate(450,300,white,black,15,0,5)+
    path('M4 90V14Q4 4 14 4H436Q446 4 446 14V90Z',darkOrange)+rect(0,89,450,2.5,black)+
    text('END OF PROJECT',225,30,371,37,'c')+thankYou()+text('RESUME SPEED',225,225,354,31,'e'))
}

function reversible(id) {
  const base = rect(0,0,72,59,'#351807')
  const word = transform('translate(10 8) skewX(-12)',label('chalk',26,0,49,14,white,'serif')+
    label('board',30,22,49,14,white,'serif'))
  const chalkboard = layer('chalkboard',base+word)
  if (id === 'C-044-xx') return normal(text('SLOW',150,70,113,30,'d')+text('VEHICLE',150,114,169,30,'d')+
    text('NEXT',150,158,106,30,'d')+fit(101,200,37,36,72,59,chalkboard)+text('km',169,202,50,30,'sans'),darkOrange)
  const cone = path('M130 81L141 32H159L170 81Z')+path('M132 81L143 34H157L168 81Z',red)+rect(121,80,58,7,black)
  const legend = id.endsWith('(2)') ?
    text('ROAD',150,73,85,24,'d')+text('MARKING',150,109,137,24,'d')+text('IN PROGRESS',150,145,209,24,'d') :
    cone+text('MEANS',150,104,86,15,'e')+text('WET PAINT',150,135,231,32,'d')
  return normal(legend+text('NEXT',150,181,62,16,'e')+
    fit(110,207,45,36,72,59,rect(0,0,72,59,'#351807')+transform('rotate(38 36 30)',word))+
    text('km',182,214,34,23,'c'),darkOrange)
}

function detour(id) {
  const [name,width] = ({
    'C-005-D':['Tiny St',270],
    'C-005-D (2)':['Short St',338],
    'C-005-D (3)':['Longer St',405],
    'C-005-D (4)':['The Longest St',540]
  })[id]
  return panel(width,180,orange,text(name,width/2,32,width-77,39,'guide-middle',black,{track:.04,weight:.033}) +
    text('DETOUR',width/2,102,221,39,'d',black,{track:.09,weight:.025}))
}

function axleDetour() {
  const border = '<rect x="10" y="10" width="280" height="380" rx="10" fill="none" stroke="#100c08" stroke-width="8" stroke-dasharray="35 17"/>'
  return drawing(300,400,rect(0,0,300,400,orange,15)+border+
    text('TRUCKS',150,41,237,49,'d')+lines([['OVER 100%',119,220],['OF LEGAL',178,170],['AXLE WEIGHT',237,248]],150,36)+
    text('DETOUR',150,311,244,49,'d'))
}

function sealcoating() {
  const frame = '<rect x="7" y="7" width="346" height="256" rx="9" stroke="#171310" stroke-width="6" fill="none"/>'
  return drawing(360,270,rect(0,0,360,270,darkOrange)+rect(0,0,360,91,white)+frame+
    rect(7,87,346,6,black)+text('SEALCOATING',180,28,294,45,'b')+text('LOOSE GRAVEL',180,120,305,42,'b')+
    text('NEXT',106,194,103,42,'b')+line('M166 187H235V244H166Z',black,1)+open('20',200,195,59,42,'c')+
    text('km',285,192,63,44,'c'))
}

function blasting() {
  return drawing(300,375,plate(300,375,white,black,15,7,6)+rect(8,151,284,5,black)+
    text('BLASTING',150,32,206,41,'c',red)+text('ZONE',150,92,116,41,'c',red)+
    transform('translate(44 0) skewX(-13)',text('SHUT OFF',151,179,194,39,'b'))+
    lines([['YOUR RADIO',246,189],['TRANSMITTER',303,236]],150,36,'b'))
}

function pilotBoard(traffic) {
  if (traffic) return panel(338,405,white,lines([['TRAFFIC',33,202],['CONTROL',91,243],['WAIT AND',194,245],['FOLLOW',251,215]],169,40,'d')+
    rect(50,156,238,5,black)+pilot(90,303,158,82))
  return panel(300,400,orange,pilot(42,24,216,125)+lines([['PILOT CAR',172,215],['IN USE',219,146],['WAIT AND',293,205],['FOLLOW',338,174]],150,32,'d')+
    rect(34,268,232,5,black))
}

function markers(slow) {
  const face = slow ? path('M150 20L280 150L150 280L20 150Z',red)+text('SLOW',150,115,181,70,'b',white)+
    label('MINISTRY OF',150,220,47,5.7,white,'d')+label('TRANSPORTATION AND',150,229,80,5.7,white,'d')+
    label('INFRASTRUCTURE',150,238,65,5.7,white,'d') : rect(20,20,260,260,red) +
    label('MINISTRY OF TRANSPORTATION',150,252,158,7,white,'d')+label('AND INFRASTRUCTURE',150,263,117,7,white,'d')
  return drawing(300,300,(slow ? path('M150 0L300 150L150 300L0 150Z',white)+line('M150 0L300 150L150 300L0 150Z',black,1) :
    plate(300,300,white,black,0,0,1))+face)
}

function distancing() {
  const person = disc(60,156,15,black)+path('M35 175Q60 165 85 175L103 224L91 230L80 207V281H66L60 220L55 281H41V206L31 229L19 224Z')
  return panel(300,300,orange,path('M8 50V18Q8 8 18 8H282Q292 8 292 18V50Z')+
    text('COVID-19',150,16,160,26,'d',orange)+lines([['MAINTAIN',60,181],['DISTANCING',101,219]],150,27,'e')+
    person+move(180,0,person)+text('2m',150,154,61,26,'sans')+text('6ft',150,229,61,26,'sans')+
    arrow(110,205,190,205,5,black,{both:true,sharp:true,head:4,length:.68}))
}

export default function construction({id}) {
  if (id.startsWith('C-035-')) return projectBoard(id)
  if (id.startsWith('C-005-D')) return detour(id)
  if (id.startsWith('C-041-xx') || id==='C-044-xx') return reversible(id)
  const historical = {
    'C-013-LR':'C-13L', 'C-013-LR (2)':'C-13R', 'C-112':'TW-12', 'C-149':'TW-49',
    'C-172-L':'TW-36L', 'C-172-R':'TW-36R'
  }[id]
  if (historical) return drawing(300,300,earlier(historical,id==='C-112'?orange:darkOrange))
  switch(id) {
    case 'C-003-Tb': return panel(360,270,orange,drone(32,39,296,116)+text('DRONE',180,178,268,60,'d'))
    case 'C-003-2': return normal(drone(48,111,204,79)+text('DRONE',150,75,115,26,'d')+text('IN USE',150,200,115,26,'d'))
    case 'C-006-4x': return axleDetour()
    case 'C-008-2': return sealcoating()
    case 'C-008-OL': return drawing(230,200,plate(230,200,darkOrange,black,12,0,1)+text('20',115,22,201,150,'d',black,{hollow:.009}))
    case 'C-010-LR': case 'C-010-LR (2)': return normal(lines([['UNEVEN',87,134],['PAVEMENT',131,180],
      [id.endsWith('(2)')?'ON RIGHT':'ON LEFT',175,149]],150,29),darkOrange)
    case 'C-018-7': return normal(lines([['SHOULDER',122,225],['WORK',180,128]],150,36))
    case 'C-030-15': return normal(lines([['RIGHT',84,110],['TWO LANES',134,218],['CLOSED',184,146]],150,31))
    case 'C-033': return blasting()
    case 'C-049-4': case 'C-049-5': return pilotBoard(id.endsWith('5'))
    case 'C-067-T': return panel(360,270,orange,open('XXX',145,51,161,74,'b')+text('m',270,53,59,74,'sans')+text('AHEAD',180,161,295,73))
    case 'C-079-4': return drawing(480,240,plate(480,240,orange,black,23,0,5)+sheep()+
      rect(232,0,7,240,white)+lines([['SHEEP',26,136],['HERDING',97,181],['AHEAD',168,140]],345,44,'b'))
    case 'C-085-4': return normal(disc(150,150,81,white)+text('GPS',150,126,125,48,'d')+
      prohibit(150,150,79,{thickness:16,bar:20,angle:52,gap:2}),'#e87f38')
    case 'C-086-2': return projectEnd()
    case 'C-090': case 'C-092': return markers(id==='C-090')
    case 'C-121-1Tb': return panel(450,180,orange,text('ACCESS TO',225,36,306,42,'d')+open('Lockside Dr',225,103,357,41,'guide-wide'))
    case 'C-138-L': case 'C-138-R': return drawing(300,450,plate(300,450,orange,black,28,0,6)+zipper(id.endsWith('R')))
    case 'C-401-u': return distancing()
    case 'C-184': return normal(constructionSymbol(id)+lines([['TAKE',46,66],['THE LANE',81,139]],150,23))
  }
  const mark = constructionSymbol(id)
  if (!mark) throw new Error('Unknown work zone sign ' + id)
  return normal(mark,['C-003','C-183','C-185-5'].includes(id)?darkOrange:orange)
}
