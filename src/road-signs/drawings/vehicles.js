// Vehicle components use local units. Lights, wheels and glazing remain
// separate shapes, including the white clearance around each wheel arch.
import { black, white, disc, fit, layer, move, path, rect } from './parts.js'

export function bus(x,y,w,h,ink=black) {
  return layer('bus',fit(x,y,w,h,155,180,
    rect(13,139,24,41,ink,3)+rect(118,139,24,41,ink,3)+
    path('M0 156V83L7 23Q7 17 13 15Q77.5 -15 142 15Q148 17 148 23L155 83V156Z',ink)+
    rect(39,13,77,10,white,3)+
    path('M24 33H131Q136 33 137 38L141 78Q141 83 136 83H19Q14 83 14 78L18 38Q19 33 24 33Z',white)+
    disc(25,123,12,white)+disc(130,123,12,white)))
}

const passenger = (x,ink) => move(x,0,disc(0,36,13,ink)+path('M-19 54L0 43L19 54Z',ink))

export function carpool(x,y,w,h,ink=black) {
  return layer('carpool',fit(x,y,w,h,156,124,
    rect(12,96,20,28,ink,3)+rect(124,96,20,28,ink,3)+
    path('M6 105L0 61L19 8Q20 4 24 4Q78 -4 132 4Q136 4 137 8L156 61L150 105Z',ink)+
    path('M27 10H129L146 54Q147 62 139 62H17Q9 62 10 54Z',white)+
    passenger(46,ink)+passenger(110,ink)+disc(23,84,9,white)+disc(133,84,9,white)))
}

// Rear views on the passing signs show one occupant.
export function car(x,y,w,h,ink=black) {
  return layer('car',fit(x,y,w,h,135,100,
    rect(12,75,18,25,ink)+rect(105,75,18,25,ink)+
    path('M0 81V68H3V43L7 37L13 6Q67.5 -6 122 6L128 37L132 43V68H135V81Z',ink)+
    path('M14 36L19 12Q67.5 3 116 12L121 36Z',white)+disc(39,21,10,ink)+
    path('M17 37Q22 31 39 29Q56 31 61 37Z',ink)))
}

const rim = (x,y,r,ink) => disc(x,y,r*1.21,white)+disc(x,y,r,ink)

export function van(x,y,w,h,ink=black) {
  return layer('van',fit(x,y,w,h,194,85,
    path('M0 69V61H3V28Q5 9 12 0H101Q113 0 123 6L149 24L186 36Q192 38 192 45V60H194V69Z',ink)+
    path('M12 30Q13 17 19 10H48V30ZM57 10H86V30H57ZM96 10H105Q112 10 119 15L139 30H96Z',white)+
    rim(43,68,17,ink)+rim(152,68,17,ink)))
}

export function coach(x,y,w,h,ink=black) {
  return layer('bus in profile',fit(x,y,w,h,180,66,
    path('M0 58V9Q0 4 5 4H173L177 29L180 34V58Z',ink)+
    [5,43,81,119].map(u=>rect(u,14,32,18,white)).join('')+
    path('M156 14H169L173 32H156Z',white)+rim(45,54,12,ink)+rim(138,54,12,ink)))
}

export function delivery(x,y,w,h,ink=black) {
  return layer('light truck',fit(x,y,w,h,165,88,
    rect(0,0,117,73,ink,4)+path('M112 21H141L148 43H155Q162 43 162 50V71H165V77H117Z',ink)+
    path('M121 26H137L142 43H121Z',white)+rim(35,73,15,ink)+rim(136,73,15,ink)))
}

export function tank(x,y,w,h,ink=black) {
  return layer('tank truck',fit(x,y,w,h,300,130,
    rect(0,8,220,74,ink,25)+rect(45,0,35,11,ink)+rect(139,0,35,11,ink)+
    path('M0 109L5 89H228V17Q228 12 234 12H288L293 50H298V102H300V110H175V102H19V109Z',ink)+
    path('M241 20H270V50H241ZM275 20H283L287 50H275Z',white)+
    [50,104,249].map(u=>rim(u,110,20,ink)).join('')))
}

export function semi(x,y,w,h,ink=black) {
  return layer('tractor trailer',fit(x,y,w,h,400,139,
    path('M0 109V19H258V95H283V0H289V33H333L342 62L386 64Q398 65 398 78V98H400V109H291V104H181L149 109Z',ink)+
    path('M296 39H321V63H296ZM325 39H332L338 63H325Z',white)+
    [47,91,200,244,364].map(u=>rim(u,119,20,ink)).join('')))
}
