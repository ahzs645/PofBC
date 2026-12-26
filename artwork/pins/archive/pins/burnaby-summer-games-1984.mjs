const WHITE = '#e9e9ec'
const GREEN = '#17583a'
const RED = '#b3202a'

export default {
  id: 'burnaby-summer-games-1984',
  title: 'B.C. Summer Games, Burnaby 1984',
  place: 'Burnaby',
  topic: 'games',
  listings: ['227591906997'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE, when: '1984',
  blurb: 'A tall torch in front of a green dogwood flag, for Burnaby’s summer.',
  about: [
    'Burnaby hosted the B.C. Summer Games in 1984. Its round white pin wears the Games badge of the day: a flaming torch, a green flag and the province’s dogwood.',
    'Everything is drawn in fine gold lines, and the torch is the tallest thing on it.'
  ],
  details: [
    { part: 'Torch', label: 'The torch', words: 'A plain gold column holds up a red flame with three tongues. It breaks out over the top of the flag.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'A white dogwood with five pointed petals sits on dark green.' },
    { part: 'Lettering', label: 'Games, year and host', words: 'The Games run over the top, 1984 sits beside the flame, and Burnaby curves along the foot.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Burnaby identity', to: { view: 'gallery', logos: 'collected-municipality-burnaby' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bar-pin', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const [cx, cy] = [168, 154]
    const flower = `M${Array.from({ length: 5 }, (_, i) => {
      const at = (r0, a) => { const r = r0 * 1.03; const t = (72 * i + a) * Math.PI / 180; return `${(cx + r * Math.sin(t)).toFixed(1)} ${(cy - r * Math.cos(t)).toFixed(1)}` }
      return `${i ? 'L' : ''}${at(20, -36)}C${at(33, -34)} ${at(34, -20)} ${at(33, -15)}C${at(35, -8)} ${at(39, -5)} ${at(42, -2)}C${at(39, 4)} ${at(35, 8)} ${at(33, 16)}C${at(34, 22)} ${at(32, 34)} ${at(20, 36)}`
    }).join('')}Z`
    const veins = Array.from({ length: 5 }, (_, i) => k.shift('M-5 -16L-6.500 -22M0 -16V-25M5 -16L6.500 -22', { x: cx, y: cy, turn: 72 * i })).join('')
    const word = { font: 'jost-400', fill: g, stroke: g, strokeWidth: 0.9 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Flag', k.p(k.rect(178, 106, 0, 59, 110), GREEN, g, 4), k.p(flower, WHITE, g, 3.400), k.l(veins, g, 2.800),
        k.p(Array.from({ length: 7 }, (_, i) => k.ellipse(cx + (i ? 6 * Math.sin(i * 1.047) : 0), cy - (i ? 6 * Math.cos(i * 1.047) : 0), 1.700)).join(''), g)),
      k.layer('Torch',
        k.p('M80 121H111V127L107 131H102V216H88V131H84L80 127Z', g),
        k.p('M86 109C78 98 76 90 78 80C79 75 81 72 83 70L88 80C89 72 94 64 100 58C103 65 105 71 107 75L112 70C117 80 117 96 107 109Z', RED, g, 3.800),
        k.l('M88 80V90M107 75L101 91M103 101L101 108', g, 3.200), k.p('M75 108H117L114 118H79Z', g)),
      k.layer('Lettering',
        k.arcText('B.C. SUMMER GAMES', { cx: 150, cy: 150, r: 115, h: 20, span: 163, at: 1, ...word }),
        k.text('1984', { x: 164, y: 95, h: 26, w: 84, ...word }),
        k.arcText('BURNABY', { cx: 150, cy: 150, r: 136, h: 22, span: 76, at: 181, inside: true, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
