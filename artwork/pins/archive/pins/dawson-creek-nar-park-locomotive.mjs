const BLACK = '#17130f'

export default {
  id: 'dawson-creek-nar-park-locomotive',
  title: 'N.A.R. Park, Dawson Creek',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['115679948506'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', sculpted: true,
  size: [300, 249], mm: 25, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A little gold steam engine stands on the rim of a black and gold disc.',
  about: [
    'N.A.R. is the Northern Alberta Railways, the line that ran to Dawson Creek. This pin for the park of the same name is mostly engine: a steam locomotive and its tender, modelled in full relief from the wood pile to the pilot.',
    'You can see daylight through the cab windows. Below the wheels, half a disc gives the park’s name in raised letters and the town’s round a black band.'
  ],
  details: [
    { part: 'Boiler', label: 'The boiler', words: 'A fat barrel with bands round it, a bell on top and a running board along the side.' },
    { part: 'Cab', label: 'The cab', words: 'The two side windows go right through the metal, under a roof that juts out over the tender.' },
    { part: 'Wheels', label: 'The wheels', words: 'One big spoked driver, two small wheels ahead of it, and a four-wheel truck under the tender.' },
    { part: 'Dawson Creek', label: 'Dawson Creek B.C.', words: 'Thin gold capitals follow the curve of the black enamel.' }
  ],
  links: [
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } },
    { label: 'Tourism Dawson Creek identity', to: { view: 'gallery', logos: 'collected-tourism-dawson-creek' } }
  ],
  backing: { pattern: 'hammered', fitting: 'locking-clutch' }, backSeen: true, post: { x: 0.05, y: 0.26 },
  cut: 'M8.3 41.7L10.4 26Q19.8 19.8 32.3 22.9L33.3 17.7L40.6 6.8Q84.4 1 124 0L139.6 5.2Q147.9 11.5 143.8 19.8L144.8 37.5Q155.2 41.7 166.7 42.7L168.8 30.2Q163.5 21.9 167.7 15.6Q174 10.4 180.2 15.6Q184.4 21.9 180.2 30.2L182.3 41.7H190.6Q184.4 33.3 184.9 22.9Q188.5 7.3 206.3 5.7Q218.8 7.3 225 12.5L257.3 19.8Q265.6 26 264.1 41.7Q262.5 54.2 251 55.2L243.8 55.2L255.2 67.7L265.6 71.9L283.3 68.2Q287.5 76 282.3 82.3L288.6 89.6L297.9 97.9Q303.1 105.2 293.8 112.5L278.1 120.3L272.9 126V124.6A133.3 133.3 0 0 1 139.6 249A133.3 133.3 0 0 1 6.5 124.6L2.6 120.8L4.2 107.3L7.3 102.1L3.6 57.3Q-2.1 54.2 1 50Q3.1 42.7 8.3 41.7Z',
  openings: [
    'M70.8 26.6H82.3Q84.4 26.6 84.4 29.2V45.8Q84.4 48.4 81.8 48.4H71.9Q69.3 48.4 69.3 45.8V29.2Q69.3 26.6 70.8 26.6Z',
    'M94.3 25.5H101Q103.1 25.5 103.1 28.1V45.8Q103.1 48.4 100.5 48.4H94.3Q91.7 48.4 91.7 45.8V28.1Q91.7 25.5 94.3 25.5Z',
    'M54.7 29.2H58.3Q60.9 29.2 60.9 32.3L62.5 81.3Q62.5 84.4 59.9 84.4H54.7Q51.6 84.4 51.6 81.3V32.3Q51.6 29.2 54.7 29.2Z'
  ],
  draw(k) {
    const m = k.metal
    const s = k.struck
    /** A raised part: its own closed shape in metal with a struck line round it. */
    const part = (d) => k.p(d, m, s, 1.7)
    const line = (d, width = 1.5) => k.l(d, s, width)
    const [cx, cy] = [139.6, 115.6]
    /** A wheel: tyre, inside and hub, one raised on the other. */
    const wheel = (x, y, r, hub, spokes = 0) => part(k.ellipse(x, y, r)) + k.c(x, y, r * 0.74, m, s, 1.5) +
      k.repeat(spokes, (i) => { const [a, b] = [Math.sin((i + 0.3) * 2 * Math.PI / spokes), Math.cos((i + 0.3) * 2 * Math.PI / spokes)]; return line(`M${(x + a * hub).toFixed(1)} ${(y - b * hub).toFixed(1)}L${(x + a * r * 0.72).toFixed(1)} ${(y - b * r * 0.72).toFixed(1)}`, 2.2) }) + part(k.ellipse(x, y, hub))
    const rays = Array.from({ length: 23 }, (_, i) => (i - 11) * 6.5).map((a) => { const at = (r) => `${(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(cy + r * Math.cos(a * Math.PI / 180)).toFixed(1)}`; return `M${at(20)}L${at(87.5)}` }).join('')
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Band', k.p('M10.4 102.1H268.8V115.6A129.2 129.2 0 0 1 10.4 115.6Z', BLACK)),
      k.layer('Disc', k.p('M45.3 102.1H233.9V115.6A94.3 94.3 0 0 1 45.3 115.6Z', m), line(rays, 1.1), line('M50 115.6A89.6 89.6 0 0 0 229.2 115.6', 1.5)),
      k.layer('N.A.R. Park', k.text('N.A.R. PARK', { x: 139.6, y: 159.9, h: 21.9, w: 160.4, font: 'jost-700', fill: m, stroke: s, strokeWidth: 3 })),
      k.layer('Dawson Creek', k.arcText('DAWSON CREEK B.C.', { cx, cy, r: 118.8, h: 16.1, at: 179, inside: true, span: 140, font: 'jost-400', fill: m, stroke: m, strokeWidth: 0.7 })),
      k.layer('Frame', part('M79.2 93.8H236.5L234.4 102.1L188.5 106.3L174 110.4H79.2Z'), part('M221.9 100H247.9V119.8H226Z'), part('M227.1 119.8H274V127.1H227.1Z'), line('M228.1 107.3H244.8M226 113.5H244.8')),
      k.layer('Tender',
        part('M8.3 44.8L10.4 26Q19.8 19.8 31.3 22.9L35.4 29.2Q45.8 27.1 50.5 34.4Q52.1 41.7 44.8 46.9H9.4Z'), line('M15.6 27.1Q21.9 32.3 18.8 41.7M28.1 24Q32.3 32.3 28.1 42.7M38.5 30.2Q42.7 36.5 39.6 43.8M11.5 35.4Q21.9 33.3 26 36.5Q36.5 35.4 46.9 37.5'),
        part('M1 51Q4.2 41.7 15.6 42.7H38.5Q47.9 42.7 47.9 50V57.3H4.2Q0 55.2 1 51Z'), line('M5.2 50H46.9'),
        part('M4.7 57.3H46.9L49.5 94.8H7.8Z'), line('M11.5 57.3V94.8M11.5 62.5H45.8M22.9 62.5V94.8'), part('M16.7 67.7H42.7V87.5H16.7Z'),
        part('M46.9 83.3Q53.1 87 57.3 87.5L64.6 84.4V95.8H47.9Z')),
      k.layer('Boiler',
        part('M121.9 52.1L135.4 44.8L146.9 40.6Q169.8 45.8 188.5 42.7Q211.5 50 236.5 50L240.6 58.3H121.9Z'), line('M136.5 47.9Q157.3 46.9 176 49Q204.2 53.1 232.3 53.1'),
        part('M119.8 53.6H229.2Q236.5 54.2 236.5 62.5Q236.5 70.8 229.2 71.9H119.8Z'), line('M134.4 53.6V71.9M149 53.6V71.9M174 53.6V71.9M199 53.6V71.9M221.9 53.6V71.9M119.8 66.7H236.5'), k.c(160.9, 60.9, 5, s),
        part('M120.8 71.9H236.5L253.1 78.1L262.5 84.4L240.6 87.5L236.5 91.7Q209.4 96.9 184.4 96.9Q169.8 93.8 165.6 81.3H120.8Z'), part('M171.9 79.2H232.3Q238.5 83.3 234.4 90.6L188.5 94.8Q176 93.8 171.9 79.2Z'),
        part('M233.3 57.3L244.8 57.3L254.2 67.7L265.6 72.9L283.3 68.8Q286.5 76 280.2 81.3L263.6 84.4L251 87L236.5 79.2Z'), line('M244.8 60.4L253.1 79.2M254.2 68.8L263.6 83.3M265.6 74L278.1 75'),
        part('M167.2 44.8L169.8 30.2Q163.5 21.9 167.7 15.6Q174 10.4 180.2 15.6Q184.4 21.9 179.7 30.2L182.3 44.8Z'), line('M168.8 30.2H181.3M167.7 37.5H182.3')),
      k.layer('Stack',
        part('M192.7 45.8Q184.4 36.5 184.9 22.9Q188.5 7.3 206.3 5.7Q221.9 8.3 227.1 20.8Q229.2 35.4 218.8 46.9Z'), k.p('M192.7 29.2Q188.5 16.7 199 12.5Q213.5 9.4 215.6 20.8Q215.6 32.3 205.2 33.3Q196.9 34.4 192.7 29.2Z', m, s, 1.6),
        part('M224 12.5L257.3 19.8Q265.6 26 264.1 41.7Q262.5 54.2 251 55.2L233.3 53.1Q226 49 226 39.6Q230.2 26 224 12.5Z'), part('M247.9 22.9Q257.3 21.9 258.3 29.2L256.8 42.7Q254.2 50 246.9 49L236.5 46.9Q232.3 42.7 236.5 39.6L243.8 38.5Q247.9 32.3 247.9 22.9Z')),
      k.layer('Cab',
        part('M114.6 15.6Q128.1 20.8 142.7 18.8L144.8 37.5Q135.4 34.4 133.3 43.8L124 52.1L122.9 99L114.6 103.1Z'), line('M120.8 20.8L121.9 95.8M130.2 22.9L129.2 43.8'),
        part('M62.5 24L114.6 16.7V58.3H63.5Z'), k.p('M67.2 24.5L87 22.9V50.5H67.2ZM89.6 22.4L105.7 21.4V50.5H89.6Z', m, s, 1.5),
        part('M63.5 58.3H114.6V68.8H64.6Z'), part('M63.5 68.8H115.6V78.1H64.6Z'), part('M64.6 78.1H114.6V94.8H65.6Z'), part('M68.8 81.8H90.6V91.1H68.8Z'), part('M94.8 81.8H110.9V91.1H94.8Z'),
        part('M32.3 18.8L40.6 6.8Q84.4 1 124 0Q114.6 6.3 114.1 17.7L38.5 26Q32.3 26 32.3 18.8Z'), line('M36.5 19.8Q74 14.6 114.6 11.5'),
        part('M114.1 17.7Q114.6 6.3 124 0L139.6 5.2Q147.9 11.5 143.8 19.8Q128.1 21.9 114.1 17.7Z'), line('M118.8 16.7Q119.8 8.3 127.1 5.2Q136.5 8.3 138.5 17.7'),
        part('M6.8 94.3H115.1V103.6H8.3Z')),
      k.layer('Wheels',
        wheel(30.7, 117.7, 15.6, 4.2), wheel(64.6, 117.7, 15.6, 4.2), part('M15.6 113H65.6Q71.9 117.2 65.6 122.4H15.6Q9.4 117.7 15.6 113Z'), part('M3.1 111.5L10.4 109.9L13.5 128.1L6.3 127.1Z'),
        wheel(149.5, 103.1, 24, 5.2, 10), wheel(210.4, 113.5, 13, 5.2), wheel(255.2, 113, 13, 5.2),
        part('M147.9 107.3L176 101L199 106.8V112L176 108.3L149 114.6Q143.8 111.5 147.9 107.3Z')),
      k.layer('Pilot', part('M262.5 85.4L281.3 81.8L288.6 89.6L297.9 97.9Q303.1 105.2 293.8 112.5L278.1 120.3Q269.8 110.4 267.7 100Z'), line('M270.8 92.7L283.3 115.6M276.1 89.6L288.6 111.5M282.3 89.6L293.8 107.3M269.8 102.1L296.9 99')),
      k.layer('Rim', k.l('M272.9 115.6A133.3 133.3 0 0 1 6.3 115.6', m, 7), k.p(this.cut, 'none', m, 2.5))
    ]
  }
}
