const [RED, BLUE, YELLOW, BLACK] = ['#a72c39', '#25499a', '#f0bd1b', '#22262b']
const ID = 'coquitlam-summer-games-1991-participant'

export default {
  id: ID,
  title: 'Participant, 1991 BC Summer Games', place: 'Coquitlam',
  topic: 'games',
  listings: ['257839209336'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [212.800, 300], mm: 22, sizeFrom: 'usual', ground: '#c3c8cc', when: '1991',
  blurb: 'A red salmon leaps over the top of a participant’s pin from Coquitlam.',
  about: [
    'The BC Summer Games came to Coquitlam from July 25 to 28, 1991, the same year the city marked its centennial. This pin says so in blue: “A Centennial Celebration”.',
    'A big red salmon bends right over the top, with its tail hanging off one side. Below it are the torch and rippling flag of the Games, and a black bar for the people who took part.'
  ],
  details: [
    { part: 'Salmon', label: 'The salmon', words: 'A face looks out of the circle in the middle of its body.' },
    { part: 'Torch', label: 'The Games torch', words: 'A yellow flame streams across red and blue strips of flag, and the handle is notched like a saw.' },
    { part: 'Centennial', label: 'A centennial year', words: '1991 is the largest number on the pin, with the host’s name in black under it.' },
    { part: 'Participant', label: 'Participant', words: 'Wide silver letters stand on a black bar at the foot.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Coquitlam identity', to: { view: 'gallery', logos: 'collected-municipality-coquitlam' } },
    { label: 'BCTV at the 1991 BC Games', to: { view: 'pins', pin: 'coquitlam-summer-games-1991-bctv' } },
    { label: 'Coquitlam’s 1991 centennial', to: { view: 'pins', pin: 'coquitlam-1991-centennial' } }
  ],
  backing: { pattern: 'lettered', fitting: 'butterfly-clutch', repeat: 'SOUVENIRS (604) 936-7332 MADE IN TAIWAN' }, backSeen: true,
  cut: 'M0 50.500Q1 46 6 42Q12 35.500 24 34L48 36Q53 36 56 32Q59 28.500 66 28.300Q80 26 88 21Q93 18.500 96 18.500Q99 18 98.500 13L99 9Q99 0 107 0H150Q158 0 161 5Q163.500 14 170 16.500C196 28 213 52 212.800 82L211 288Q211 300 199 300H42Q30 300 30 288L29.500 112Q29.500 104 34 98.500Q39 92 39 84C38 72 26 58 6 55Q-0.500 54 0 50.500Z',
  draw(k) {
    const m = k.metal
    const at = (fill, ...shapes) => k.p(shapes.map((d) => `M${d}Z`).join(''), fill)
    const blue = { fill: BLUE, stroke: BLUE, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Salmon', k.p(k.traced(ID, 'fish'), RED), k.c(136.700, 35, 9.700, m), k.c(136.700, 35, 7.800, 'none', RED, 1.200), k.p('M133.500 29.500Q136.500 27.500 139.500 30Q141.500 33 139.500 35.500Q137 37.500 134.500 36Q132.800 34 134 32.500Q135 33.800 136 33.200Q135.500 31 133.500 29.500Z', RED)),
      k.layer('Frame',
        k.l('M43.200 106L42 197Q42 216.500 62 216.500H94M106 216.500H187Q205 216.500 205.300 198L206.300 102', BLUE, 5.400),
        k.l('M35.700 109L34.800 201Q35 224.800 58 224.800H94M104 224.800H190', BLACK, 4.600), k.p('M188 222.500Q198 222 206 217Q203 227 188 227.100Z', BLACK),
        // The torch cuts through both lines.
        k.p('M90 211H112V220.500H109V230H88V220.500H90Z', m)),
      k.layer('Centennial',
        k.text('1991', { x: 82.700, y: 135, h: 31, w: 64, font: 'tinos-700', ...blue, strokeWidth: 1.400 }),
        k.text('A', { x: 119, y: 118.500, h: 11, w: 7.500, align: 'left', font: 'tinos-700', ...blue }), k.text('CENTENNIAL', { x: 132.300, y: 118.500, h: 11, w: 66.500, align: 'left', font: 'tinos-700', ...blue }),
        k.text('CELEBRATION', { x: 119.300, y: 132.800, h: 10.800, w: 73.500, align: 'left', font: 'tinos-700', ...blue }),
        k.text('COQUITLAM', { x: 120.700, y: 148.200, h: 11.800, w: 110, font: 'eb-garamond-700', fill: BLACK })),
      k.layer('Torch',
        at(RED, '71.500 157.800Q84 158.500 93 167.500V171Q83 163 70.500 163.800', '108.200 157.700L117.900 154L116.900 163.200L107.200 166.500', '138.200 161.700Q144 154 150.700 151L149.700 153.500L142.200 161.500', '68.900 178.500Q79 173.500 91.600 173.500V179.800Q78 181 67.100 187', '122.700 187.800L124.400 184Q132.700 181.500 142.200 181.300Q134 187 122.700 187.800', '94.600 203.300H113.200L112 209L104 209.500L109.500 212.500L108.800 215.500L103.500 216.500L108.500 218.800L106.500 224.500L102 225.500L106 227.500L104.500 232L100.500 234L103 236L102 240L99 241.500L100.500 244L97 249L95.500 248.500'),
        at(BLUE, '81.900 155.700Q88 152.500 97.100 153.200L96.100 157.700L101.400 160.700L103.900 160.200L103.400 168.300H99.600L97.600 170L96 169Q95 162.500 91.400 161.500Q87 157 81.900 155.700', '121.900 155.200L129.700 153.500V155.700L139 156.500L135.200 160.700L130.700 161.500L129.700 162.700L120.700 162.200', '145.500 161.700L153.500 155.200L153.200 161.500', '69.400 167.700Q82 165.500 93.100 171Q80 171.500 68.900 174.800', '67.100 190.300Q77 183.500 89.100 183.500L88.600 189.500Q75 191.500 65.100 199', '64.600 201Q75 193.500 87.600 193.500L86.900 200.300Q74 202 63.100 210.800', '123.200 192.300L124.400 189Q137 188.500 148.500 184.500L147.200 189.500Q137 195 121.900 195.300', '120.200 200.300L121.200 197.800Q135 198 147.200 193.500L146.200 200.300Q137 202 121.400 209H119.400', '92.100 192.800H117.700L116.700 199.800H91.100'),
        k.p(k.traced(ID, 'flame'), YELLOW),
        k.text('JULY 25-28', { x: 172.500, y: 208.300, h: 10, w: 45.500, font: 'oswald-600', slant: 14, fill: BLACK })),
      k.layer('Games',
        k.text('BC', { x: 63, y: 266.700, h: 32, w: 49.500, font: 'arimo-700i', ...blue, strokeWidth: 1.400 }), k.text('GAMES', { x: 154.500, y: 266.700, h: 24, w: 90, font: 'arimo-700i', ...blue, strokeWidth: 1.400 }),
        k.p('M112.300 230H202.300L201.500 240H110Z', BLUE), k.text('SUMMER', { x: 157, y: 237.700, h: 5.500, w: 76, font: 'arimo-700i', track: 1, fill: m })),
      k.layer('Participant', k.p('M33.800 273.700H206V290Q206 295.800 200 295.800H40Q33.800 295.800 33.800 290Z', BLACK), k.text('PARTICIPANT', { x: 120.500, y: 292, h: 13.500, w: 151, font: 'libre-baskerville-700', track: 0.22, fill: m, stroke: m, strokeWidth: 0.4 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
