const BLUE = '#51729f'
const GREEN = '#2f8b52'
const INK = '#1b1c22'
const DEEP = '#3b5878'
const ID = 'port-alberni-salmon-festival-1999'

export default {
  id: ID,
  title: 'Port Alberni Salmon Festival 1999',
  place: 'Port Alberni', topic: 'festivals',
  listings: ['366777486153'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 187], mm: 25, sizeFrom: 'usual', ground: BLUE, when: '1999',
  blurb: 'A great silver salmon leaps clean across Vancouver Island.',
  about: [
    'Port Alberni’s festival is about salmon, so the fish on its 1999 pin is nearly as long as Vancouver Island. It arcs over the green coastline with the year printed on its side.',
    'A blue star marks the town, at the head of its long inlet. The pin is cut to follow the island and the fish together.'
  ],
  details: [
    { part: 'Salmon', label: 'The salmon', words: 'Its bare metal body is freckled with blue along the back.' },
    { part: 'Vancouver Island', label: 'Vancouver Island', words: 'The green of the island shows at both ends, with the fish hiding its middle.' },
    { part: 'Star', label: 'Port Alberni', words: 'The star shows just where the salmon come home.' },
    { part: 'Lettering', label: 'Port Alberni Salmon Festival', words: 'The name is raised in narrow letters on a banner that ripples along the top.' }
  ],
  links: [{ label: 'Port Alberni identity', to: { view: 'gallery', logos: 'collected-municipality-port-alberni' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0.0 15.5C-0.3 10.3 1.8 6.7 5.0 4.5C8.2 2.3 11.8 2.3 19.1 2.0C26.4 1.7 38.3 1.9 49.1 2.5C60.0 3.1 73.9 4.9 84.2 5.5C94.5 6.1 104.0 6.0 111.3 6.0C118.5 6.0 123.0 6.5 127.3 5.5C131.6 4.5 132.8 1.1 137.3 0.3C141.8 -0.5 145.6 0.7 154.4 0.7C163.1 0.7 178.2 0.2 189.4 0.5C200.7 0.8 211.5 0.7 221.5 2.5C231.5 4.3 240.7 7.5 249.6 11.5C258.4 15.5 267.9 21.0 274.6 26.5C281.3 32.0 286.4 38.7 289.6 44.5C292.8 50.3 294.3 55.7 293.6 61.5C292.9 67.4 289.3 74.6 285.6 79.6C281.9 84.6 271.6 91.6 271.6 91.6C271.6 91.6 274.1 97.6 276.6 101.6C279.1 105.6 283.1 110.8 286.6 115.6C290.1 120.4 295.5 125.6 297.7 130.6C299.9 135.6 300.5 141.1 299.7 145.6C298.9 150.1 296.0 154.5 292.6 157.7C289.3 160.9 284.1 164.5 279.6 165.2C275.1 165.9 270.6 161.5 265.6 161.7C260.6 161.9 254.9 166.7 249.6 166.7C244.2 166.7 239.8 163.4 233.5 161.7C227.2 160.0 218.8 158.8 211.5 156.7C204.2 154.6 197.2 151.9 189.4 149.1C181.6 146.3 172.7 142.4 164.4 139.6C156.1 136.8 146.8 133.8 139.3 132.6C131.8 131.4 124.7 131.4 119.3 132.6C113.9 133.8 109.3 135.9 106.8 139.6C104.2 143.3 105.5 149.3 104.2 154.7C103.0 160.0 101.4 166.9 99.2 171.7C97.0 176.5 94.2 181.2 91.2 183.7C88.2 186.2 84.5 187.7 81.2 186.7C77.9 185.7 74.9 182.2 71.2 177.7C67.5 173.2 63.7 165.7 59.2 159.7C54.6 153.6 48.3 147.4 44.1 141.6C39.9 135.8 35.4 129.3 34.1 124.6C32.8 119.9 33.9 116.1 36.1 113.6C38.3 111.1 41.6 110.6 47.1 109.6C52.6 108.6 64.8 108.8 69.2 107.6C73.6 106.4 73.9 104.5 73.7 102.6C73.5 100.7 71.4 97.9 68.2 96.1C65.0 94.3 58.7 93.7 54.1 91.6C49.6 89.5 45.1 87.3 41.1 83.6C37.1 79.9 33.9 74.6 30.1 69.6C26.3 64.5 21.9 59.2 18.1 53.5C14.3 47.8 10.0 41.8 7.0 35.5C4.0 29.2 0.3 20.7 0.0 15.5Z',
  draw(k) {
    const m = k.metal
    const word = (words, along, w) => k.pathText(words, { along, h: 11, w, font: 'archivo-narrow-700', fill: m })
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Water', k.p(this.cut, 'none', m, 24), k.p(this.cut, 'none', BLUE, 19)),
      k.layer('Vancouver Island', k.p(k.traced(ID, 'green'), GREEN, m, 3.4), k.p(k.traced(ID, 'green'), GREEN)),
      k.layer('Lettering', word('PORT ALBERNI', 'M27 37.500Q78 43 129 38.500', 101), word('SALMON FESTIVAL', 'M144 35.500Q214 25 267 53', 121),
        k.l('M26 40L19 21Q17 15 23 17M270 57Q280 57 278 48Q273 42 270 48Q271 53 276 50M137 40L141 24', m, 1.800)),
      k.layer('Salmon', k.p('M271 69L262 73.500L268 75L256 80L245 82Q225 89 205 93Q180 98 155 106L137 112L118 118Q108 122 102 130Q97 142 97 155L93 172L87 175Q75 160 66 145L56 125L74 121Q88 112 100 98Q115 82 122 70L126 58Q132 44 147 36L161 41.500Q180 37.500 200 37Q226 38 246 47Q262 55 271 69Z', m),
        k.p('M129 56Q136 45 147 40L155 42.500Q141 48 129 60Z', DEEP), k.p(k.traced(ID, 'spots'), DEEP),
        k.l('M79 131L64 128.500M82 134L69 137.500M85 138L74 146.500M88 142L80 156M91 146L87 164M121 113L120 117.500M113 116L112 120', DEEP, 2.200), k.c(257, 63.500, 2, DEEP), k.l('M262 73Q254 73 249 77', DEEP, 1.800)),
      k.layer('Year', k.p(k.traced(ID, 'black'), INK)),
      k.layer('Star', k.l('M206 104L226 97L262 76M212 106Q228 110 240 100', m, 1.900), k.p(k.star(203.500, 109.500, 14.500, 6, 5, -4), BLUE, m, 2.500)),
      k.layer('Rim', k.p(this.cut, 'none', m, 9))
    ]
  }
}
