// Chain and speed-limiter requirements are distinct even when the same
// vehicle symbols appear. Keep each date, weight and unit on its own line.
import { black, white, drawing, layer, label, line, path, plate, rect, disc, symbol, move, mirror } from './parts.js'
import { coach, delivery, semi, tank } from './vehicles.js'

const yellow = '#ffed1a'
function board(w,h,head,foot,rule=12,r=65) {
  let ink = plate(w,h,white,black,r,0,rule)
  if (head) ink += path('M'+rule+' '+head+'V'+r+'Q'+rule+' '+rule+' '+r+' '+rule+'H'+(w-r)+
    'Q'+(w-rule)+' '+rule+' '+(w-rule)+' '+r+'V'+head+'Z',yellow)+rect(0,head,w,rule,black)
  if (foot) ink += rect(0,foot,w,rule,black)
  return ink
}

function dates(march) {
  const snow = symbol('snowflake',30,29,46,46)+symbol('snowflake',71,81,22,22)
  return layer('effective period',snow+mirror(1000,snow)+label('October 1-'+(march?' March 31':' April 30'),500,30,756,55,black,'d'))
}

function winterPair(march) {
  return drawing(1000,667,board(1000,667,114,0,10,55)+dates(march)+rect(495,117,10,550,black)+
    delivery(62,150,145,78)+coach(255,154,191,74)+tank(526,149,182,79)+semi(728,143,241,85)+
    label('UNDER 11,794 kg',255,263,431,50,black,'c',{space:.23})+
    label('OVER 11,794 kg',751,263,388,50,black,'c',{space:.23})+
    [251,750].map(x=>label('LICENSED GVW',x,334,265,23,black,'e')).join('')+
    label('WINTER TIRES',252,405,409,56)+label('OR',253,486,85,56)+label('CARRY CHAINS',252,568,439,56)+
    label('MUST CARRY',753,405,391,56)+label('TIRE',753,486,141,56)+label('CHAINS',753,568,245,56))
}

function winterTires() {
  return drawing(600,1200,plate(600,1200,white,black,39,10,15)+
    path('M25 242V38Q25 25 40 25H560Q575 25 575 40V242Z',yellow)+rect(20,241,560,15,black)+rect(20,662,560,15,black)+
    [42,81,54,90,54].map((s,i)=>symbol('snowflake',[70,155,256,414,527][i]-s/2,[65,85,81,90,70][i]-s/2,s,s)).join('')+
    label('Oct 1-Mar 31',300,146,494,66)+
    move(130,280,path('M0 76L5 34H23Q82 0 142 0Q196 0 250 32Q318 43 321 73V89H14L0 84Z')+
      path('M65 32L70 15L132 5L135 32ZM140 5Q202 5 240 33L145 32ZM9 43H28L32 57H9ZM292 56L309 59L318 70Z',white)+
      [64,261].map(x=>disc(x,80,29,white)+disc(x,80,24,black)).join(''))+
    label('WINTER TIRES',300,414,489,63)+symbol('snow-peak',139,502,134,137)+
    label('M+S',390,546,144,48,black,'e')+delivery(150,710,300,160)+
    label('WINTER TIRES',300,896,489,63)+label('OR',300,983,97,63)+label('CARRY CHAINS',300,1071,504,63))
}

function speedLimiters(id) {
  if (id === 'R-051-1u') return drawing(600,900,board(600,900,284,0,13,45)+
    label('SPEED',300,55,330,77,black,'d')+label('LIMITERS',300,177,502,77,black,'d')+
    semi(44,350,512,179)+label('MANDATORY',300,597,475,62)+label('OVER 11,793 kg',300,696,515,62)+label('GVWR',300,780,232,62))
  const low = id === 'R-051-2'
  return drawing(1000,low ? 900:750,board(1000,low ? 900:750,251,low ? 695:0)+
    label('SPEED LIMITERS',500,46,787,69,black,'d')+label('MANDATORY',500,150,608,69,black,'d')+
    tank(98,309,330,141)+semi(465,299,435,151)+
    label('OVER 11,793 kg',500,low?502:505,low?677:741,low?73:90,black,'c',{space:.22})+
    label('GROSS VEHICLE WEIGHT RATING',500,low?623:642,791,37,black,'d')+
    (low ? path('M12 707H988V834Q988 888 935 888H65Q12 888 12 834Z',yellow)+
      label('SET TO 105 km/h',500,759,839,72,black,'d') : ''))
}

function beacon(x,y,w) {
  return layer('amber lamp',move(x,y,rect(0,0,w,w,black)+disc(w/2,w/2,w*.45,'#909090')+
    disc(w/2,w/2,w*.39,black)+disc(w/2,w/2,w*.37,'#ed8434')))
}

function carry(march) {
  return drawing(1000,667,board(1000,667,156,0,12,64)+
    move(0,21,dates(march))+tank(94,228,330,141)+semi(464,217,440,152)+
    label('OVER 11,794 kg',312,435,469,55,black,'c',{space:.25})+label('LICENSED GVW',752,450,330,40)+
    label('MUST CARRY TIRE CHAINS',500,547,888,57))
}

function flashing() {
  return drawing(1000,581,board(1000,581,112,462,10,40)+beacon(0,0,111)+beacon(889,0,111)+
    label('WHEN FLASHING',500,34,687,57,black,'d',{weight:.035})+
    tank(235,148,190,82)+semi(505,141,257,89)+label('VEHICLES OVER 11,794 kg',500,254,820,49,black,'d')+
    label('LICENSED GVW',500,329,352,35,black,'d')+label('MUST USE TIRE CHAINS',500,392,880,49,black,'d')+
    label('XXXm AHEAD',500,494,581,57,black,'d'))
}

function report(lights) {
  const d = lights ? 0 : -134
  return drawing(1000,890+d,board(1000,890+d,lights?142:0,680+d,12,65)+
    (lights ? label('WHEN FLASHING',500,42,847,72,black,'d')+beacon(7,143,143)+beacon(850,143,143) : '')+
    label('TRUCKS',500,196+d,553,93,black,'e')+label('OVER 5500 kg',500,333+d,738,73,black,'e')+
    label('LICENSED GROSS VEHICLE WEIGHT',500,465+d,748,39)+label('MUST REPORT',500,538+d,802,93,black,'d')+
    label('X00m AHEAD',500,728+d,757,95))
}

export function winter(id) {
  switch (id) {
    case 'R-047-2a': case 'R-047-2b': return winterPair(id.endsWith('a'))
    case 'R-048-1a': return winterTires()
    case 'R-051-1': case 'R-051-1u': case 'R-051-2': return speedLimiters(id)
    case 'R-053-2a': case 'R-053-2b': return carry(id.endsWith('a'))
    case 'R-053-3': return flashing()
    case 'R-054-1a': case 'R-054-1b': return report(id.endsWith('a'))
  }
}
