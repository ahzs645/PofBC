import stronger from '../../../public/identity-collected/stronger-bc/for-everyone-endorsed-reverse.svg?raw'
import federal from './marks/wmms-blk.svg?raw'
import { CURRENT_MARK } from '../../assets/currentMark.js'
import { black, disc, drawing, fit, label, layer, line, move, path, plate, rect, ring, transform, white } from './parts.js'

const navy = '#14366c'
const dark = '#043970'
const gold = '#ffcd06'
const heading = (s,x,y,w,h,ink=dark) => label(s,x,y,w,h,ink,/[$:]/.test(s)?'sans':'guide-wide',{track:.04,weight:.02})
const frame = '<rect x="1" y="1" width="638" height="398" fill="none" stroke="#363638"/>'
const repeated = (count, draw) => Array.from({length:count},(_,i) => draw(i)).join('')

// The bilingual project boards use the horizontal arrangement of the
// signature, and the provincial boards use the earlier endorsed lockup.
function bc() {
  const colors = { wordmark:navy, mountains:navy, knockout:white, sun:'#fbb41f' }
  const pieces = word => CURRENT_MARK.en.shapes.filter(s => (s.role === 'wordmark') === word)
    .map(s=>path(s.d,colors[s.role])).join('')
  return layer('British Columbia',fit(504,18,49,31,36,19,pieces(false)) +
    fit(555,24,69,20,36,10,move(0,-21,pieces(true))))
}

const inner = svg => svg.slice(svg.indexOf('<g '),svg.lastIndexOf('</g>')+4)
const partnershipMark = inner(stronger).replaceAll(/ clip-path="[^"]+"/g,'')
const wordmark = inner(federal).replace(' id="wmms"','')
  .replace('class="fip_flag"','fill="#eb2d37"').replace('class="fip_text"','fill="#000"')

function sun(partners) {
  const id = partners ? 'partner-sun' : 'province-sun'
  const rays = [[0,129],[56,116],[0,18],[43,0],[103,0],[160,0],[213,0],[261,0],[299,0],[327,0],
    [361,0],[392,0],[444,0],[485,0],[515,0],[525,0],[558,0],[602,0],[640,20],[640,36],[640,85],[640,125]]
  const sky = rect(0,0,640,300,gold)
  const beams = repeated(rays.length/2,i=>path(`M451 303L${rays[2*i]}L${rays[2*i+1]}Z`,'#ffdf39'))
  const gradient = `<defs><radialGradient id="${id}"><stop offset=".79" stop-color="white"/><stop offset="1" stop-color="#fff9c7"/></radialGradient></defs>`
  return layer('sunrise',sky+beams+gradient+disc(451,302,108,`url(#${id})`))
}

function provincial(partners) {
  const mountains = path('M0 262L61 237L94 252L129 248L164 265L258 233L284 254L318 243L375 271L452 235L490 260L509 257L549 274L609 250L640 260V401H0Z',partners?'#153777':dark)
  const hills = path('M0 301C106 282 164 312 332 330C448 345 541 346 640 304V400H0Z','#0095d4')+
    path('M0 311C100 293 173 324 324 340C455 355 550 352 640 315V400H0Z','#2375b5')
  const sponsor = layer('StrongerBC',fit(34,336,230,56,261,64,partnershipMark))
  const background = partners ? fit(0,-5,640,364,640,400,sun(true)+mountains+hills+sponsor) :
    sun(false)+mountains+hills+sponsor
  const text = heading('New Project Name',284,37,489,36)+heading('On Two Lines',214,93,349,36)+
    heading('Complete: Summer 2024',192,168,306,18)
  const footer = rect(0,349,640,51,white)+heading('Project partners:',302,370,89,8)+
    repeated(3,i=>label(String(3-i),418+i*73,364,12,16,'#b6b6b6','sans'))
  return drawing(640,400,background + (partners?move(-2,-9,text)+footer:text) + frame)
}

function tree(x,y,s=1) {
  return transform(`translate(${x} ${y}) scale(${s})`,rect(-1.7,-17,3.4,17,'#564326')+disc(0,-27,12,'#8ac444'))
}

function windows(x,y,cols,rows,w=8,h=10) {
  return repeated(cols*rows,i=>rect(x+(i%cols)*(w+3),y+Math.floor(i/cols)*(h+3),w,h,'#d6f7fa',.8))
}

function house(x,y,wall,roof,storeys=2) {
  const top = y-7-12*storeys
  return rect(x,top,41,y-top,wall)+path(`M${x-4} ${top}l21 -18 24 18Z`,roof)+
    rect(x+25,top,11,y-top,'#433239')+windows(x+4,top+4,2,storeys,7,8)
}

function cycle(x,y,red) {
  return move(x,y,ring(0,0,5,white,1)+ring(14,0,5,white,1)+line('M0 0L4 -8L8 0H0M8 0L13 -7L14 0',navy,1.6)+
    line('M5 -16L5 -9L11 -8L7 -2M6 -12L13 -9',red,3.5)+disc(6,-18,3,'#ffbf79'))
}

function countryside() {
  const hills = path('M8 255H632V375H8Z','#82adc2') +
    path('M8 314Q76 264 148 324Q238 242 316 330Q374 244 469 311Q560 232 632 323V376H8Z','#45773c')+
    path('M8 313Q86 254 200 343Q302 229 411 358L478 359Q545 259 632 329V385H8Z','#799d43')
  const brook = path('M74 301C120 332 215 350 171 390H125C178 352 103 324 64 301Z','#51afd5')
  const town = house(26,362,'#0b629e','#ffbf32')+house(522,362,'#b7342d','#e54832')+
    rect(177,333,66,30,'#f7af38')+rect(173,324,47,8,'#ffb238')+windows(182,335,4,1,6,8)+
    rect(186,349,18,14,navy)+rect(220,348,11,15,navy)+house(140,318,'#e1d64c','#a78134',1)
  const road = rect(8,365,624,15,'#7e7068')+rect(8,365,624,4,'#e5d9c8')+
    repeated(31,i=>rect(12+i*20,371,14,2,white))+
    rect(116,362,80,5,'#c9c1b8')+rect(118,378,70,4,'#4d494a')
  return layer('valley and bridge',hills+brook+town+tree(85,363)+tree(265,363)+tree(366,363,1.1)+tree(574,361)+
    road+cycle(305,378,'#f5b23f')+cycle(420,363,'#d31c32'))
}

function city() {
  const facades = ['#09667f','#cc4739','#009cac','#dc2549','#009eac','#e38c22','#92896b','#006193','#348b9c','#5c9d49','#03798e','#a3324a','#113b6e']
  const street = repeated(facades.length,i=>{
    const x = 8+i*48
    const storeys = [3,2,4,5,2,4,5,3,6,4,5,4,6][i]
    if ([1,5,7,11].includes(i)) return house(x+3,363,facades[i],i===1?'#644533':'#fec132',storeys-1)
    return rect(x,358-15*storeys,48,5+15*storeys,facades[i])+windows(x+4,362-15*storeys,3,storeys,11,12)
  })
  const road = rect(8,363,624,28,'#645955')+repeated(17,i=>rect(12+i*37,377,19,2.5,'#ffd137'))
  const bus = rect(370,336,132,37,'#16824a',8)+rect(371,341,130,3,white)+rect(371,356,130,6,white)+
    windows(374,346,10,1,9.4,8)+[395,465].map(x=>disc(x,371,7,black)+disc(x,371,3,white)).join('')
  const shelter = rect(168,332,52,4,navy)+rect(172,336,3,28,navy)+rect(213,336,3,28,navy)
  return layer('city and transit',rect(8,233,624,132,'#00a9bc')+street+shelter+tree(104,363)+tree(272,363)+tree(579,363)+
    road+bus+cycle(318,381,'#e6ecef'))
}

function bridge() {
  return layer('transportation',move(294,230,path('M20 0H32L39 60H13Z',navy)+
    path('M25 2H27L29 60H23Z',white) + line('M0 27H52M13 7V39M39 7V39',navy,5,'butt')+
    line('M0 24Q9 24 13 7Q26 25 39 7Q43 24 52 24',navy,3) +
    repeated(11,i=>rect(5+i*4,i===0||i===10?20:16,1.5,11,navy))))
}

function joint(urban) {
  const logos = fit(18,23,107,25.5,143,34,wordmark) + bc() +
    '<rect x="137" y="15" width="350" height="42" stroke="#989898" fill="none" stroke-dasharray="3 2"/>'+
    repeated(3,i=>label(String(3-i),182+i*132,26,13,19,'#949494','sans'))
  const names = ['Project','Name','Here','French','Translation','Here'].map((s,i)=>
    heading(s,i<3?166:470,[108,151,194][i%3],[135,109,85,128,214,85][i],26,black)).join('')
  const amounts = heading('$XXX million',167,252,166,19,black)+heading('XXX millions $',470,252,194,19,black)
  return drawing(640,400,rect(0,0,640,400,white)+logos+rect(8,69,624,210,'#9bd8eb')+
    (urban?city():countryside()) + move(14,78,plate(612,224,white,navy,15,0,5))+
    rect(318,96,4,121,navy,2)+names+amounts+bridge()+frame)
}

export const projectBoard = id => id.startsWith('C-035-FED') ? joint(id==='C-035-FEDUu') : provincial(id==='C-035-Pu')
