const TEAL = '#176c6b'
const PURPLE = '#57438f'

export default {
  id: 'bc-legislative-assembly-mace',
  title: 'Legislative Assembly of British Columbia',
  place: 'British Columbia',
  topic: 'public',
  listings: ['298535395756'],
  kind: 'enamel', enamel: 'hard', metal: 'brass',
  size: [300, 154], mm: 23, sizeFrom: 'ruler', ground: TEAL,
  blurb: 'The mace lies across the pin and splits it into green and purple.',
  about: [
    'In a legislature the mace stands for the authority of the House, and it is carried in before the members can sit. On this pin it does the dividing.',
    'British Columbia is on the green side and Legislative Assembly on the purple. The crowned head and the foot of the mace both poke out past the frame.'
  ],
  details: [
    { part: 'Mace', label: 'The mace', words: 'A crown tops the heavy head, and the thin shaft has two rounded knobs on its way down.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The province’s name is on sea green, in small slab letters.' },
    { part: 'Legislative Assembly', label: 'Legislative Assembly', words: 'The house’s name steps down the purple side, following the slant of the mace.' }
  ],
  links: [{ label: 'Legislative Assembly of British Columbia identity', to: { view: 'gallery', logos: 'collected-legislative-assembly' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['CANADA'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M22 12.500H162Q165 12 166 8Q171 1 179 4.500L185 5Q190 -1 199 0.500Q206 4 204 12.500H278Q300 12.500 300 34.500V121Q300 143 278 143H108L104 151Q101 154.500 94 153.500Q86 151 86 143H22Q0 143 0 121V34.500Q0 12.500 22 12.500Z',
  draw(k) {
    const M = k.metal
    const words = { align: 'left', font: 'rokkitt-500', fill: M, stroke: M, strokeWidth: 0.4 }
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Purple', k.p('M190 0H310V160H92L102 143L157 58Z', PURPLE)),
      k.layer('British Columbia', k.text('British', { x: 49, y: 51, h: 19.5, w: 84, ...words }), k.text('Columbia', { x: 14, y: 76, h: 19.5, w: 115, ...words })),
      k.layer('Legislative Assembly', k.text('Legislative', { x: 163, y: 100, h: 19, w: 128, ...words }), k.text('Assembly', { x: 142, y: 126.5, h: 19, w: 112, ...words })),
      k.layer('Mace',
        k.p('M165 12L166 8Q171 1 179 4.500L185 5Q190 -1 199 0.500Q206 4 204 12L203 25Q202 34 194 35L183 52L172 58L160 62L118 126L104 151Q101 154.500 94 153.500Q84 150 88 141L98 130L112 122L153 60L152 50Q153 40 160 34L167 24Z', M),
        k.p(k.shift(k.ellipse(134, 93, 8, 4.500), { turn: 32, about: [134, 93] }) + k.shift(k.ellipse(118, 118, 9, 4.500), { turn: 32, about: [118, 118] }), M, k.struck, 1.400),
        k.l('M171 9Q165 13 168 20Q172 25 178 21Q184 15 180 9Q176 5 171 9M190 20Q185 26 189 31Q196 34 201 29Q203 22 199 18Q194 16 190 20M185 5Q183 12 184 17Q187 20 191 19M191 5L198 11', k.struck, 1.700),
        k.l('M166 25Q180 26 194 36M162 33Q176 34 188 44M155 47Q168 46 178 55M173 27L161 58M183 31L172 57', k.struck, 1.700),
        k.l('M154 66L139 87M129 99L122 111M112 127L97 148M106 128L112 132M100 136L106 140', k.struck, 1.500)),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
