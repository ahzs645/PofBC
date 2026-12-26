const LIME = '#cfe39a'
const INK = '#0c3f4a'
const RED = '#b8473f'
const SKY = '#9cc9f0'
const BLUE = '#0b4fa8'
const CRIMSON = '#ab3355'

export default {
  id: 'bc-musical-festival-1925',
  title: 'B.C. Musical Festival, 1925',
  place: 'British Columbia',
  topic: 'festivals',
  listings: ['276389317326'],
  kind: 'round',
  size: [300, 300], mm: 38, sizeFrom: 'usual', ground: LIME, when: '1925',
  blurb: 'Be a booster: a lyre badge for a music festival in 1925.',
  about: ['This button asked people to “Be a Booster” for the B.C. Musical Festival in 1925. It belongs to the great age of celluloid buttons, when every cause had one for the lapel.', 'The K, the P and the triangles are those of the Knights of Pythias, a fraternal order. The triangles are set in the frame of a lyre, so the lodge’s badge turns into an instrument.'],
  details: [
    { part: 'Lyre', label: 'The lyre', words: 'Four triangles, one blue, one crimson and two plain, hang in a pale blue lyre with five tuning pins.' },
    { part: 'Letters', label: 'K and P', words: 'The two tall letters stand for the Knights of Pythias, with the lyre between them.' },
    { part: 'Festival', label: 'B.C. Musical Festival', words: 'The festival’s name takes up more than half the rim, in red.' },
    { part: 'Booster', label: 'Be a booster', words: 'A booster was someone who talked up a town or a cause, a favourite word of the 1920s.' }
  ],
  links: [],
  backSeen: true,
  draw(k) {
    // Half of the lyre, drawn round x = 0 and mirrored.
    const both = (d) => k.shift(d, { x: 150 }) + k.shift(d, { x: 150, sx: -1 })
    const tri = (x, y, w, h) => k.polygon([150 + x - w / 2, y], [150 + x + w / 2, y], [150 + x, y + h])
    const frame = (d) => k.p(d, SKY, INK, 8) + k.p(d, SKY)
    const line = { fill: INK, stroke: INK, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), LIME)),
      k.layer('Lyre',
        // Strings, below and above
        k.l([-46, -36, -25, 25, 36, 46].map((x) => `M${150 + x} ${Math.abs(x) > 40 ? 138 : 150}V188`).join(''), INK, 2.6),
        k.l([-25.5, -12.5, 0, 12.5, 25.5].map((x) => `M${150 + x} ${76 + Math.abs(x) * 0.42}V119`).join(''), INK, 2.6),
        ...[-25.5, -12.5, 0, 12.5, 25.5].map((x) => k.c(150 + x, 76 + Math.abs(x) * 0.42, x ? 3 : 3.8, INK)),
        k.p(k.rect(74, 6.5, 0, 113, 100.5), INK), k.p(k.rect(74, 3, 0, 113, 102.3), SKY),
        // Horns and the two halves of the bowl
        k.p(both('M37 119V108C36 97 42 92.5 48 93C55 94 58 99 57.5 104C54 99.5 49 99 46 101C41.5 104 41 111 42 119Z'), SKY, INK, 2.6),
        k.p(both('M50 131L63 138.500C68 158 65 176 53 188C41 199.5 26 200 8 193L14 186C25 190 36 188 45 178C56 166 57 150 45 139Z'), SKY, INK, 2.8),
        // Foot
        k.p('M137 192C137 201 129 209 121 215H179C171 209 163 201 163 192Z', SKY, INK, 2.8), k.l('M134 207.500H166', INK, 2.8),
        // Triangles
        k.l('M95 119.500H205', INK, 3.4),
        frame(tri(-26, 121.5, 49, 37)), frame(tri(26, 121.5, 49, 37)), frame(tri(0, 163, 49, 39.5)),
        frame(k.polygon([125.5, 158.5], [174.5, 158.5], [150, 121.5])),
        k.p(tri(-26, 124, 40, 30), BLUE), k.p(tri(26, 124, 40, 30), LIME, INK, 1.2), k.p(tri(0, 166, 40, 32), CRIMSON),
        k.p(k.polygon([130.5, 156], [169.5, 156], [150, 127]), LIME, INK, 1.2)),
      k.layer('Letters', k.text('K', { x: 64, y: 205, h: 77, w: 38, font: 'tinos-400', ...line, strokeWidth: 1.4 }), k.text('P', { x: 240, y: 205, h: 78, w: 35, font: 'tinos-400', ...line, strokeWidth: 2 })),
      k.layer('Festival', k.arcText('B.C. MUSICAL FESTIVAL', { cx: 150, cy: 158, r: 117, h: 28, at: 0, span: 190, font: 'jost-500', fill: RED, stroke: RED, strokeWidth: 0.6 }),
        ...[['1', 120, 254], ['9', 141, 262], ['2', 163, 254], ['5', 185, 262]].map(([n, x, y]) => k.text(n, { x, y, h: 28.5, font: 'libre-baskerville-400', fill: RED, stroke: RED, strokeWidth: 0.8 }))),
      k.layer('Booster', k.arcText('BE A BOOSTER', { cx: 150, cy: 150, r: 143, h: 19.5, at: 180, inside: true, span: 112, font: 'jost-500', ...line, strokeWidth: 0.8 }), k.c(27, 197, 2.6, INK), k.c(273, 197, 2.6, INK))
    ]
  }
}
