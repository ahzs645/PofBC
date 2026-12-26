const CREAM = '#f0d8a3'
const TAN = '#b9763f'
const BROWN = '#4d2620'
const BLACK = '#1d1214'
const OLIVE = '#8f7c5a'
const ID = 'ridge-meadows-summer-games-1998'

export default {
  id: ID,
  title: 'BC Summer Games Participant, Ridge Meadows 98',
  place: 'Maple Ridge and Pitt Meadows',
  topic: 'games',
  listings: ['227546644513'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [295, 300], mm: 28, sizeFrom: 'usual', ground: TAN, when: '1998',
  blurb: 'A torch and a stack of 1930s lettering in the colours of toast.',
  about: [
    'Maple Ridge and Pitt Meadows hosted the 1998 BC Summer Games together under one name, Ridge Meadows. Participants wore this torch in cream, tan and deep brown.',
    'Every line of words has its own kind of lettering, piled up like an old movie poster.'
  ],
  details: [
    { part: 'Flame', label: 'The flame', words: 'Cream tongues curl through tan ones, and the metal is cut along the last flicker.' },
    { part: 'Torch', label: 'The torch', words: 'A narrow olive cone, with the word Summer signed across its collar.' },
    { part: 'Games', label: 'Games', words: 'Tall leaning capitals with a light line down the middle of each stroke.' },
    { part: 'Participant', label: 'Participant', words: 'A wide brown base holds the whole stack up.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Maple Ridge identity', to: { view: 'gallery', logos: 'collected-municipality-maple-ridge' } },
    { label: 'Pitt Meadows identity', to: { view: 'gallery', logos: 'collected-municipality-pitt-meadows' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M206 0Q214 0 211 7C204 18 186 26 184 38C188 50 190 62 184 74C178 86 170 92 171 100Q172 106 184 107C202 110 214 124 217 140Q219 149 228 149H281Q288 149 286 157L266 238Q264 246 272 246H289Q295 246 295 252V294Q295 300 289 300H6Q0 300 0 294V252Q0 246 6 246H16Q23 246 23 239V188Q23 182 18 182Q12 182 12 176V115Q12 108 19 108H54Q61 108 61 101C60 74 68 56 86 38C108 14 140 0 206 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const games = { x: 199, y: 217, h: 57, w: 138, font: 'oswald-400', slant: 13 }
    return [
      k.layer('Ground', k.p(this.cut, TAN)),
      k.layer('Face', k.p('M20 116H66L82 100L150 88L163 100Q168 112 184 116C200 120 208 132 209 146Q211 156 222 157H278L258 238Q255 252 266 254H287V292H8V254H22Q31 254 31 245V186Q31 175 20 175Z', CREAM)),
      k.layer('Flame', k.p('M206 6C190 28 176 30 180 48C184 66 176 80 160 88C128 90 98 96 72 107C66 74 84 44 108 28C134 10 170 6 206 6Z', TAN), t('light', '#dcb670'), t('flame', '#f6e2b4')),
      k.layer('Torch', k.p('M83 111C104 98 132 92 163 92C140 98 112 106 85 119Z', '#1f2436'), k.p('M86 121C112 108 138 100 158 97L148 121H92Z', OLIVE), k.p('M97 154H146C134 186 118 214 105 238Q98 190 97 154Z', OLIVE),
        k.e(147, 138, 65, 20, BROWN), k.text('Summer', { x: 146, y: 147, h: 21, w: 106, font: 'damion-400', fill: CREAM, stroke: CREAM, strokeWidth: 0.4 })),
      k.layer('BC', k.text('B', { x: 51, y: 165, h: 43, w: 44, font: 'besley-700', fill: BROWN, stroke: BROWN, strokeWidth: 1.4 }), k.text('C', { x: 75, y: 201, h: 41, w: 46, font: 'besley-700', fill: BROWN, stroke: CREAM, strokeWidth: 5 })),
      k.layer('Games', k.text('GAMES', { ...games, fill: BLACK, stroke: BLACK, strokeWidth: 8 }), k.text('GAMES', { ...games, fill: BLACK, stroke: '#d9a873', strokeWidth: 2.600 }), k.text('GAMES', { ...games, fill: BLACK })),
      k.layer('Ridge Meadows 98', k.text('R', { x: 58, y: 252, h: 24, w: 8, font: 'league-gothic-400', fill: BLACK }), k.text('IDGE', { x: 82, y: 252, h: 19, w: 34, track: 0.12, font: 'league-gothic-400', fill: BLACK }), k.text('M', { x: 118, y: 252, h: 24, w: 11, font: 'league-gothic-400', fill: BLACK }), k.text('EADOWS', { x: 157, y: 252, h: 19, w: 60, track: 0.12, font: 'league-gothic-400', fill: BLACK }), k.text('98', { x: 219, y: 252, h: 29, w: 52, font: 'poppins-700', fill: '#6b2f22' })),
      k.layer('Participant', k.p(k.rect(268, 30, 0, 13.5, 258), BROWN), k.text('PARTICIPANT', { x: 147.500, y: 282, h: 19, w: 250, font: 'arimo-700', fill: CREAM })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 2))
    ]
  }
}
