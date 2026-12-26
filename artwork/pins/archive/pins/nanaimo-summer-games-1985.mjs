const WHITE = '#f6f7f7'
const GREEN = '#1f8f4b'

export default {
  id: 'nanaimo-summer-games-1985',
  title: 'B.C. Summer Games, Nanaimo 1985',
  place: 'Nanaimo',
  topic: 'games',
  listings: ['147580128031'], lot: true,
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 22, sizeFrom: 'ruler', ground: WHITE, when: '1985',
  blurb: 'A torch and a dogwood on a green flag, with Nanaimo at the foot.',
  about: [
    'Nanaimo hosted the B.C. Summer Games in 1985. The pin carries the Games badge of the time: a gold torch standing in front of a green flag with a white dogwood.',
    'Every line and letter is bare metal against clean white enamel.'
  ],
  details: [
    { part: 'Torch', label: 'The torch', words: 'A red flame divided into four tongues burns above the edge of the flag.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'British Columbia’s flower has five petals here, each with its veins picked out.' },
    { part: 'Lettering', label: 'Games and host', words: 'The Games run over the top, the year sits beside the flame and the host city is below.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bar-pin', boxes: [{ x: 0, y: -0.26, w: 0.3, h: 0.1 }], text: [{ lines: ['TAIWAN'] }] }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const petals = Array.from({ length: 5 }, (_, i) => k.shift('M0 -3C-6 -10 -17 -18 -13 -30C-9 -37 -4 -37 0 -43C4 -37 9 -37 13 -30C17 -18 6 -10 0 -3Z', { x: 167, y: 164, turn: 72 * i })).join('')
    const veins = Array.from({ length: 5 }, (_, i) => k.shift('M-6 -17L-8 -26M0 -17V-29M6 -17L8 -26', { x: 167, y: 164, turn: 72 * i })).join('')
    const word = { font: 'jost-500', fill: g, stroke: g, strokeWidth: 1 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Flag', k.p(k.rect(176, 108, 0, 59, 112), GREEN, g, 4), k.p(petals, WHITE, g, 3.200), k.l(veins, g, 2), k.p(Array.from({ length: 7 }, (_, i) => k.ellipse(167 + (i ? 5 * Math.sin(i * 1.047) : 0), 164 - (i ? 5 * Math.cos(i * 1.047) : 0), 1.500)).join(''), g)),
      k.layer('Torch',
        k.p('M82 114H108V121L101 130V218H89V130L82 121Z', g),
        k.p('M84 109C78 96 84 86 88 78C90 70 92 64 98 58C102 66 100 72 104 78C110 86 112 98 106 109Z', '#d2232b', g, 3),
        k.l('M92 108C88 96 94 88 97 76M98 108C100 98 104 94 104 82M86 100Q88 92 90 88', g, 2.600), k.l('M80 114H110', g, 5)),
      k.layer('Lettering',
        k.arcText('B.C. SUMMER GAMES', { cx: 150, cy: 150, r: 114, h: 21, span: 154, at: 1, ...word }),
        k.text('1985', { x: 165, y: 100, h: 25, w: 78, ...word }),
        k.arcText('NANAIMO', { cx: 150, cy: 150, r: 133, h: 21, span: 72, at: 182, inside: true, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
