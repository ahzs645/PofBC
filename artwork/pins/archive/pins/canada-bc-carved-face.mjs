const [RED, BLUE, SUN, WHITE] = ['#b3203f', '#2f7bc4', '#f3dfa2', '#fdfdfb']

export default {
  id: 'canada-bc-carved-face',
  title: 'Two flags and a carved face', place: 'British Columbia',
  topic: 'public',
  listings: ['265714360783'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 297.7], mm: 25, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'Canada, British Columbia and a carved face share one pebbled silver disc.',
  about: [
    'There is not a word on this pin. The Canadian flag spreads across the top in three separate pieces, and the flag of British Columbia ripples along the right.',
    'A carved face with heavy brows and an open mouth fills the left side, above two tall white panels. Nothing keeps to the circle: the bars of the flag, the carving and a corner of the provincial flag all step over the edge.'
  ],
  details: [
    { part: 'Canada', label: 'The Canadian flag', words: 'Two red bars and a red maple leaf, with bare metal where the white would be.' },
    { part: 'Face', label: 'The carved face', words: 'Broad brows, narrow eyes and a round open mouth stand out in silver from white.' },
    { part: 'British Columbia', label: 'The flag of British Columbia', words: 'The sun rises over blue waves, all of it bent as if by the wind.' }
  ],
  links: [
    { label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }
  ],
  cut: 'M61.9 22.9L61.9 16.8Q61.9 14.9 63.7 14.7L107.9 12.6Q109.7 12.6 110 14.5L110.2 7Q123.7 0 150.8 0Q193.8 0.9 217.6 18.7L219.9 12.6Q220.2 10.5 222.3 10.5L262.9 8.9Q265 8.9 265.2 11L266.6 54.9Q299.3 91.1 299.3 148.5Q298.9 186.8 282.5 217.1L278.3 237.7L263.8 245.6C233.5 282.5 191.5 297.7 150.8 297.2Q133.1 296.5 117.9 293.5L99.9 286.7L82.9 276.7L32.7 276Q30.4 276 29.9 273.6L28 251L19.1 217.1L7 161.1L0.5 109.7Q0 107.4 2.3 106.9L14.5 102.7L21 74.7Q35 43.2 61.9 22.9Z',
  draw(k) {
    const m = k.metal
    const s = k.struck
    const raised = (d, w = 1.4) => k.p(d, m, s, w)
    const both = (d) => [d, k.shift(d, { x: 2 * 75.500, sx: -1, sy: 1 })]
    // A pebbled ground: short upright marks between the grains.
    const grain = Array.from({ length: 1150 }, (_, i) => {
      const [a, d] = [i * 2.39996, 4.350 * Math.sqrt(i)]
      return `M${(150 + d * Math.cos(a)).toFixed(1)} ${(149 + d * Math.sin(a)).toFixed(1)}l${(1.2 * Math.sin(i * 1.7)).toFixed(1)} ${(2.8 + Math.cos(i * 2.3)).toFixed(1)}`
    }).join('')
    const leaf = k.shift(k.leaf.replace('L52 87L53 104L47 104L48 87L', 'L54 86L55 118L45 118L46 86L'), { x: 119, y: 25, sx: 0.970, sy: 0.810 })
    return [
      k.layer('Ground', k.p(this.cut, m), k.l(grain, s, 1.300)),
      k.layer('Canada', raised('M62.3 15.4L109.7 13.3L110.7 96.9L64 95.7Z'), k.p('M68.9 22.2L105.1 21L107.4 94.6L70 92.2Z', RED), raised('M220.6 10.7L264.8 9.3L268.5 117.4L223 119.8Z'), k.p('M226.5 16.8L258.2 15.9L262.7 112.1L228.8 113.2Z', RED), k.p(leaf, m, s, 6) + k.p(leaf, m, m, 3.600), k.p(k.shift(k.leaf.replace('L52 87L53 104L47 104L48 87L', 'L50 86L'), { x: 125.500, y: 32, sx: 0.840, sy: 0.710 }), RED)),
      k.layer('British Columbia', raised('M127.9 154.1Q144.8 140.1 166.2 141.3L173.2 156.4L179.8 154.1Q191.5 140.1 224.1 130.7Q238.2 129.6 241.9 140.6L286 126.8L283.7 184.5L278.3 237.7L233.5 252.9L223 240Q191.5 253.3 161.6 265.7L156.9 251L127.2 255Z'), k.p('M133.1 151.8Q148.3 142.9 165.1 143.8Q170 149.4 168.1 159.2L184.9 164.6L181.2 186.8L172.8 188L171.4 175.1Q163.4 159.9 144.8 156.4ZM223 136.6Q230 134.3 237 135.9Q238.2 144.8 239.3 148.3L247.5 154.1Q238.2 156.4 233.5 159.9L224.1 169.3ZM252.9 181.2L285.3 142.4L281.6 170.9ZM127.9 226Q142.4 219 161.1 217.1L159.9 226.5Q142.4 228.3 128.4 233.9ZM128.4 241Q142.4 235.8 159.9 234.6L159.9 244.2Q142.4 246.3 127.9 252.2ZM165.3 234.9C186.8 226.5 196.1 204.3 228.8 204.3L228.8 212.9C203.1 211.3 189.1 235.8 165.8 241.9ZM162.3 252.6C186.8 247.5 198.5 220.6 223 219L224.6 235.8C203.1 234.6 186.8 256.8 162.3 262.9ZM234.6 220.9Q256.8 214.8 276.9 206.6L274.6 214.8Q256.8 223 234.6 230.2ZM230 241.9Q252.2 237 272.2 227.6L270.8 236Q249.8 245.2 231.1 250.1Z', BLUE), k.p('M193.8 150.6L212.5 141.3L210.1 170.4L204.3 164.6L199.6 165.8L195 179.8L191.5 177.4ZM242.8 173.9L276.7 135.4L282 133.8L280.6 140.6L248 175.1ZM130.7 198.9Q144.8 194.3 162.3 192.6L159.9 210.1Q142.4 212 129.6 216ZM237 198.9Q256.8 192.6 277.8 185.6L275.5 198.5Q259.2 204.3 242.8 209Z', RED), k.p('M168.1 203.1Q175.1 196.1 179.8 193.3L186.8 191.5L191 183L195.7 189.1L203.1 179.3L205 185.9L217.1 176.3L221.1 182.1L231.1 172.8L232.5 179.1L238.2 186.8Q234.6 192.6 233.9 198.5Q217.1 196.6 191.5 212.5L171.6 223L166.9 217.1Z', SUN)),
      k.layer('Block', raised('M3.500 108Q3 106 5 105.500L28 99L62 96H84L142.500 99L131 156L126.500 270Q126 276.500 120 276.500H36Q31 276.500 30.500 271L28.500 250L22 215L8 150Z')),
      k.layer('Face',
        k.p('M18 117L48 105Q52 108 58 117H62V97.500H88V117L92 115Q96 107 101 104.500L130 113L127 165L121 184L118 190H32L28 180Z', WHITE),
        k.p([101.500, 107.500, 114.500].map((y) => k.rect(14, 3, 1, 67.500, y - 1.500)).join(''), m, s, 1),
        ...both('M23 119L46 111Q56 115 73 125.500Q56 120.500 46 119Q34 121 28 130H22Z').map((d) => raised(d)),
        ...both('M25 142Q30 133 50 130Q66 129 71 134Q72 139 64 141Q46 148 32 152Q25 150 25 142Z').map((d) => raised(d)),
        raised('M37 159Q46 151 62 147.500L68 147Q72 144 75.500 144Q79 144 83 147L89 147.500Q105 151 114 159.500Q104 163 96 160Q90 155 84 154.500H67Q62 156 60 161Q48 166 37 159Z'),
        ...both('M34 190Q36 181 42 181Q48 182 52 190Z').map((d) => raised(d)),
        k.l(both('M29 164.500Q43 162 47.500 168Q49 173 46 176M43 173L35 174').join(''), s, 1.600),
        raised('M57 173Q57 154 75.500 154Q97 154 97 173Q97 182 90 187H62Q57 182 57 173Z', 1.800), k.p('M63 180H92V183L88 186.500H66Z', s),
        k.l('M65 163v2M72 160v2M80 161v2M87 164v2M67 171v2M75 168v2M83 170v2M89 173v2M71 175v1.500M80 175v1.500', s, 1.300)),
      k.layer('Panels', k.p(k.rect(34, 70, 6, 38, 200.500) + k.rect(35, 70, 6, 84.500, 200.500), WHITE, s, 1.400), k.l('M75.500 203V268M80.500 203V268', s, 1)),
      k.layer('Rim', k.p(this.cut, 'none', m, 3.600))
    ]
  }
}
