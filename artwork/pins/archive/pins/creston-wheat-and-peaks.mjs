const NAVY = '#0c0f43'
const WHITE = '#efe9df'
const GREEN = '#11662b'

export default {
  id: 'creston-wheat-and-peaks',
  title: 'Creston, wheat and peaks', place: 'Creston',
  topic: 'towns',
  listings: ['296872238214'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [212, 300], mm: 14, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'Two white peaks, two blue ears of grain and a flower between them, all in one tidy emblem.',
  about: ['Creston’s emblem folds the whole valley into a few simple shapes: snowy peaks, tall ears of grain and green ground.', 'The pin follows the drawing, so its top edge is the pair of peaks. At just 14 millimetres across, every line is still crisp.'],
  details: [
    { part: 'Grain', label: 'Ears of grain', words: 'Two rounded blue ears stand side by side, each with a gold stem and five pairs of awns.' },
    { part: 'Flower', label: 'The flower', words: 'A flower with a gold star at its heart opens on a slim stem between the ears.' },
    { part: 'Peaks', label: 'The peaks', words: 'Two white peaks rise behind and give the pin its outline.' }
  ],
  links: [
    { label: 'Creston identity', to: { view: 'gallery', logos: 'collected-municipality-creston' } },
    { label: 'Creston, quartered flag', to: { view: 'flags', flag: 'cha-1321-flag-2' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M0 84Q0 75 5 70L66 4.500Q73 -3 80 4.500L97 20Q106 27 115 20L132 4.500Q139 -3 146 4.500L207 70Q212 75 212 84V296Q212 300 208 300H4Q0 300 0 296Z',
  draw(k) {
    const M = k.metal
    // Drawn round the middle line, x = 0, and moved into place.
    const ear = (x) => {
      const d = `M${x - 36} 92A36 30 0 0 1 ${x + 36} 92V186A36 28 0 0 1 ${x - 36} 186Z`
      return k.p(d, NAVY, M, 3.2) + `<clipPath id="ear${x > 0 ? 'b' : 'a'}"><path d="${d}"/></clipPath><g clip-path="url(#ear${x > 0 ? 'b' : 'a'})">` +
        k.l([101, 116.500, 132.500, 148.500, 164].map((y) => `M${x - 40} ${y - 26}L${x} ${y}L${x + 40} ${y - 26}`).join(''), M, 2.8) + '</g>' + k.l(`M${x} 62V234`, M, 3)
    }
    const leaves = (y) => k.p(`M0 ${y + 13}Q-8 ${y + 10} -18 ${y}Q-15 ${y + 18} -2 ${y + 18}H2Q15 ${y + 18} 18 ${y}Q8 ${y + 10} 0 ${y + 13}Z`, M)
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Fields', k.p(k.rect(196, 58, 1, 8, 234), GREEN)),
      k.layer('Peaks', k.move(106, 0, ['-', ''].map((s) => k.p(`M${s}75 61.500L${s}34 16L${s}2.500 42L${s}2.500 60L${s}25 82L${s}60 64Z`, WHITE)).join(''))),
      k.layer('Rows', k.move(106, 0, k.p('M-23 98H-3Q0 104 3 98H23V186H60V190H98V228Q98 234 94 234H-94Q-98 234 -98 228V190H-60V186H-23Z', WHITE) + k.l('M0 104V228Q1 234 8 234M0 228Q-1 234 -8 234M-60 225Q-61 234 -68 234M-60 225Q-59 234 -52 234M60 225Q61 234 68 234M60 225Q59 234 52 234', M, 3))),
      k.layer('Grain', k.move(106, 0, ear(-60) + ear(60))),
      k.layer('Flower', k.move(106, 0, k.p('M0 44C7 53 25 60 25 79A25 24 0 0 1 -25 79C-25 60 -7 53 0 44Z', NAVY, M, 3.2) +
        k.p('M-7 52.500L2 65.500L13 52L8.500 70.500L24 71V74L8.500 75L8 88H4.500L-1 80L-7 95H-10L-9 80L-25 80V78L-11 75L-15.500 69.500L-5 67Z', M) + leaves(116) + leaves(139))),
      k.layer('Creston', k.text('CRESTON', { x: 106, y: 260, h: 18.500, w: 138, font: 'arimo-400', fill: M, stroke: M, strokeWidth: 1 })),
      k.layer('British Columbia', k.text('BRITISH COLUMBIA', { x: 106, y: 282, h: 15.500, w: 163, font: 'arimo-400', fill: M, stroke: M, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 11))
    ]
  }
}
