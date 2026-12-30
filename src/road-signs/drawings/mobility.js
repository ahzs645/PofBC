import { black, disc, fit, layer, line, path, rect, ring, white } from './parts.js'

// Shared ministry bicycle, in elevation. Two equal rims and a single crank
// centre keep the wheels round and meet the chain stays at their hubs.
export function bike(x,y,w,h,ink=black) {
  return layer('bicycle',fit(x,y,w,h,260,146,
    ring(50,96,50,ink,8)+ring(210,96,50,ink,8)+
    line('M50 96Q66 86 77 58L92 16L86 9L92 3H111',ink,6,'butt') +
    line('M86 31H162L210 96L139 107L79 42M139 107L162 31L162 18',ink,8)+
    path('M138 14Q163 14 180 10Q182 17 164 22L138 18Z',ink) +
    disc(50,96,4,ink)+disc(139,107,11,ink)+
    line('M134 88L142 132M136 132H148M128 88H140',ink,3,'butt')))
}

export function scooter(x,y,w,h,ink=white) {
  return layer('scooter',fit(x,y,w,h,114,97,
    ring(13,84,13,ink,4.5) + ring(101,84,13,ink,4.5) +
    line('M13 84L33 3M22 3H50M101 84H38L20 64',ink,5) +
    path('M18 62L22 51L47 83H38Z',ink)+disc(13,84,5,ink)+disc(101,84,5,ink)))
}

export function pedestrian(x,y,w,h,ink=black) {
  return layer('pedestrian',fit(x,y,w,h,141,205,
    disc(89,16,16,ink) +
    path('M23 54L72 30L92 38L110 69L141 91L134 104L96 86L91 79L79 105L101 146L106 204L84 205L77 154L56 128L17 202L0 195L50 65L39 70L30 101H14Z',ink)))
}

export function rider(x,y,w,h,ink=black) {
  return layer('cyclist',fit(x,y,w,h,233,206,
    ring(48,159,48,ink,7.5)+ring(185,159,48,ink,7.5)+disc(48,159,6.5,ink) +
    line('M48 159L78 93H168L101 165L48 159M185 159Q174 151 164 85Q193 82 183 101M57 88H83',ink,6) +
    path('M128 21C103 18 68 31 56 63Q50 78 64 90L94 118L91 174Q90 190 119 189Q129 187 122 180L109 175L114 114L94 78Q87 61 101 59L123 55L129 75L146 91L168 101L172 92L143 69L139 36Z',ink) +
    path('M98 61Q118 63 128 82L126 90H104L93 71Z',ink) +
    disc(150,22,16,ink)+path('M129 9C142 -6 173 -1 170 24L160 17Z',ink)))
}

export function pushButton(x,y,w,h,ink=black) {
  return layer('push button',fit(x,y,w,h,261,177,
    rect(0,20,9,157,ink)+rect(8,33,22,43,ink)+rect(29,37,7,10,ink,1) +
    path('M261 36Q213 36 186 17Q177 12 165 12Q147 13 132 0C120 2 127 19 136 23L45 32C36 34 36 46 45 46H108Q108 57 116 59Q125 61 128 74Q143 79 150 92Q158 99 181 97Q223 83 261 83Z',ink)))
}

export function dismount(x,y,w,h,ink=black) {
  return layer('walk bicycle',fit(x,y,w,h,193,264,disc(132,20,20,ink) +
    path('M104 53Q124 36 158 49L184 88L193 128L183 131L173 99L160 76L166 180L166 264H150L146 189L138 163H131L124 191L120 264H104L103 188L112 124L109 77L101 79L78 122L66 120L82 77Z',ink) +
    line('M4 117L94 125M43 153L49 121M31 259L39 168M8 194L24 196M48 231L66 233',ink,7) +
    line('M27 215L32 154Q44 141 50 155L45 215',ink,3)))
}
