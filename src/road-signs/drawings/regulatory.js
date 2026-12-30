import { black, white, red, drawing, plate, layer, label, path, rect, move, line } from './parts.js'
import { arrow, prohibit } from './arrows.js'
import { province } from './province.js'
import { open, reserved } from './reserved.js'
import { winter } from './winter.js'
import { bridge, ferry, lanes, passing, queue, tracks, trucks, yieldLane, yieldTriangle } from './roadUsers.js'

function speed(id) {
  const ahead = id === 'R-003', ends = id === 'R-005', posted = id === 'R-006'
  const content = ahead ? layer('ahead',path('M138 27L205 76Q209 83 202 82L151 76V93H125V76L74 82Q67 83 71 76Z')) :
    label('MAXIMUM',138,posted?30:35,208,35,black,'d')
  return drawing(276,345,plate(276,345,white,black,18,5,7)+content+
    (posted ? open('50',71,83,78,66,'d',.014)+label('km/h',187,100,114,49,black,'c')+
      label('UNLESS',138,171,142,36)+label('OTHERWISE',138,225,208,36)+label('POSTED',138,278,143,36) :
      open(id==='R-004'?'60':'50',138,ahead?116:103,205,ahead?131:142,'d',.006)+
      (ends ? label('ENDS',138,273,137,40,black,'d') : label('km/h',138,269,163,45,black,'e'))))
}

function loadLimit() {
  const axle = (title,y) => label(title,98,y,134,24,black,'b')+
    open('XX',205,y-5,35,29,'c',.03)+label(',',228,y-1,5,25)+open('X00',259,y,48,24,'c',.03)+
    label('kg',306,y+5,21,18)
  return drawing(345,345,plate(345,345,white,black,19,6,7)+label('BRIDGE',172,33,171,39,black,'d')+
    label('LOAD LIMIT',172,86,269,39,black,'d')+
    open('XX',53,142,51,39,'c',.022)+label(',',85,142,7,39)+open('X00',123,149,65,32,'c',.024)+
    label('kg',195,150,32,31,black,'b')+label('G.V.W.',275,154,85,27,black,'d')+
    axle('SINGLE AXLE',208)+axle('TANDEM AXLE',248)+axle('TRIDEM AXLE',290))
}

function leftTurn(two) {
  const range = (a,b,y,weekday=false) =>
    open(a,weekday?87:78,y,weekday?49:102,32,weekday?'d':'b',.035)+
    label('-',138,y,8,32)+open(b,weekday?184:199,y,weekday?48:102,32,weekday?'d':'b',.035)
  return drawing(277,345,plate(277,345,white,black,18,6,7)+
    label('LEFT TURN',138.5,33,233,40)+label('ARROW',138.5,95,175,40)+
    (two ? range('5:30am','9:30am',160)+range('2:30pm','3:30pm',212) :
      range('5:30pm','3:30pm',160)+range('Mon','Fri',212,true))+
    label('ONLY',138.5,270,120,41))
}

function trespass() {
  const w = '#fff'
  return drawing(429,345,plate(429,345,white,red,23,7,8)+rect(7,17,415,185,red,8)+rect(7,180,415,22,red)+
    label('NO TRESPASSING',214.5,26,376,69,w,'b')+label('AUTHORIZED PERSONNEL ONLY',214.5,111,355,16,w,'d')+
    label('VIOLATORS WILL BE PROSECUTED UNDER SECTION 1.3.3',214.5,142,378,12,w)+
    label('OF THE HEALTH, SAFETY AND RECLAMATION CODE',214.5,160,350,12,w)+
    label('FOR MINES IN BC AND/OR PART 6 OF THE LAND ACT',214.5,178,368,12,w)+
    label('PIT# 1199',132,218,186,26,black,'e')+label('McLEOD LAKE',172,258,265,26,black,'d')+
    label('CONTACT: 250-123-4567',155,301,232,15,black,'d')+
    province(329,289,30,28,black,black,black)+rect(364,289,.6,28,black)+
    label('Ministry of',383,296,27,4)+label('Transportation',388,303,37,4)+label('and Transit',384,310,29,4))
}

function danger() {
  return drawing(345,345,plate(345,345,white,black,19,6,8)+
    label('DANGER',172,32,168,48,red,'b')+label('NO TRESPASSING',172,102,287,48,black,'b')+
    label('EXCAVATION',172,171,194,48,black,'b')+
    label('VIOLATORS WILL BE PROSECUTED UNDER',172,239,274,13)+
    label('SECTION 1.3.3 OF THE HEALTH, SAFETY',172,261,258,13)+
    label('AND RECLAMATION CODE FOR MINES IN BC',172,283,288,13)+
    label('AND/OR PART 6 OF THE LAND ACT',172,302,238,13))
}

const small = (w,h,body) => drawing(w,h,plate(w,h,white,black,19,6,7)+body)
const tab = (w,h,t,top,width,cap,series='c') => small(w,h,label(t,w/2,top,width,cap,black,series))

export default function regulatory({id}) {
  if (/^R-00[3-6]$/.test(id)) return speed(id)
  if (/^R-0(22|23)/.test(id)) return passing(id)
  if (/^R-0(47|48|51|53|54)/.test(id)) return winter(id)
  if (/^R-056-[67]/.test(id)) return yieldLane(id)
  if (/^R-12[23]/.test(id)) return trucks(id)
  if (/^R-(20[01]-\d|237)/.test(id)) return reserved(id)
  switch (id) {
    case 'R-002-u': return drawing(390,345,yieldTriangle(0,0,390,345))
    case 'R-019-Td': return small(300,150,open('XX',82,40,97,76,'c',.025)+label('km',208,34,114,82,black,'b'))
    case 'R-024-2': return loadLimit()
    case 'R-024-Tb': return small(300,150,open('1 km',150,24,130,45)+label('AHEAD',150,82,220,44,black,'e'))
    case 'R-029': return small(276,345,label('LOAD LIMIT',138,26,204,36)+label('MAXIMUM',138,82,171,36)+
      open('70',109,141,84,57,'d',.014)+label('%',191,142,38,55)+
      label('OF LEGAL',138,220,171,36)+label('AXLE WEIGHTS',138,277,225,36,black,'b'))
    case 'R-029-OL': return drawing(344,144,rect(0,0,344,144,white)+open('50',104,10,193,124,'d',.015)+label('%',301,13,80,115))
    case 'R-034-x': return bridge()
    case 'R-056-1uu': return small(288,345,yieldTriangle(62,27,164,144)+label('TO',144,188,45,34)+
      label('ONCOMING',144,234,222,34)+label('TRAFFIC',144,282,157,34))
    case 'R-056-2TL-uu': return tab(300,159,'ON LEFT',53,250,55)
    case 'R-059': return danger()
    case 'R-060-1': return trespass()
    case 'R-065-u': return small(345,345,
      path('M91 180L116 161V154H131L151 148L169 132Q179 127 174 138L149 180H261L263 162Q269 155 277 163L272 201H122Q101 200 91 180ZM164 204H259A6 6 0 0 1 259 216H177Z')+
      line('M73 198Q81 213 101 213H164',black,4)+prohibit(172.5,172.5,140,{angle:-45,gap:3}))
    case 'R-109-1T': return tab(300,135,'DELAYED',31,246,75,'b')
    case 'R-110-2': case 'R-110-1': return leftTurn(id.endsWith('1'))
    case 'R-125-1Tau': return small(390,150,open('400',142,37,202,74,'e')+label('m',313,37,76,74,black,'e'))
    case 'R-129-2Teu': return small(300,180,label('LEFT 2',150,34,227,47,black,'e')+label('LANES',150,99,227,47,black,'e'))
    case 'R-181-x': return small(465,233,rect(6,5,452,50,black,14)+rect(6,30,452,32,black)+
      label('VARIABLE SPEED CORRIDOR',232,20,420,25,white)+label('MAX',75,103,94,32,black,'e')+
      open('120',224,84,161,71)+label('km/h',377,103,102,32,black,'e')+label('UNLESS OTHERWISE POSTED',232,179,414,26))
    case 'R-200-Tg': return tab(450,153,'BUS & HOV',42,381,67)
    case 'R-201-Td': return tab(600,150,'LEFT LANE',42,487,66,'d')
    case 'R-260-1x': return lanes()
    case 'R-260-1Tax': return drawing(465,233,plate(465,233,white,black,46,4,9)+label('OVER',232,29,200,56,black,'d')+
      arrow(57,116,408,116,17,black,{both:true,head:3.8})+
      open('X',161,139,51,65,'d',.035)+label('.',201,139,13,65)+open('X',237,151,40,53,'d',.035)+label('m',302,143,54,60,black,'d'))
    case 'R-283': return tracks()
    case 'R-301': return queue()
    case 'R-312': return drawing(465,233,plate(465,233,white,black,19,6,8)+
      move(35,36,plate(122,92,white,black,10,0,3)+ferry(6,17,109,59))+
      label('FERRY',255,35,103,39,black,'b')+label('TRAFFIC',255,88,130,39,black,'b')+
      arrow(362,44,436,132,23)+label('LINE UP ON SHOULDER',233,158,400,39,black,'b'))
    case 'R-320': return drawing(465,291,plate(465,291,white,black,24,2,5)+
      label('DO NOT',233,32,221,38,black,'e')+label('CHANGE',233,95,245,38,black,'e')+
      label('LANES',233,159,195,38,black,'e')+rect(4,223,457,5,black)+
      label('FOR',150,239,98,35,black,'d')+open('2',249,239,29,35,'e')+label('km',338,239,70,35,black,'e'))
    default: throw new RangeError('Unknown regulatory drawing ' + id)
  }
}
