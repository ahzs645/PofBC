const BLUE = '#26349c'
const RIBBON = 'M108 46Q66 45 40 67Q19 87 13 113L30 117Q38 92 55 78Q76 65 108 65Z'
const SHIELD = 'M132 67Q108 89 60 87L57 122Q58 176 90 210Q110 232 132 248Q154 232 174 210Q206 176 207 122L204 87Q156 89 132 67Z'

export default {
  id: 'prince-rupert-by-rail-and-ship',
  title: 'City of Prince Rupert arms', place: 'Prince Rupert', topic: 'north',
  listings: ['324944805131'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [264, 295], mm: 15, sizeFrom: 'ruler', ground: '#7d5721',
  blurb: 'The city’s old arms in fine gold lines, with a rhyme of a motto on blue ribbons.',
  about: ['By rail and ship, with net and pick, we win our wealth. The motto wraps round the shield on three ribbons and says exactly what Prince Rupert was built on.', 'The shield says it again in pictures: a rising sun, fish, tall trees and a boat on the water. All of it is packed into a pin about the width of a thumbnail.'],
  details: [
    { part: 'Shield', label: 'The shield', words: 'Sun, fish, forest and sea, divided by a cross and a slanting bar.' },
    { part: 'Motto', label: 'The motto', words: 'By rail and ship, with net and pick, we win our wealth.' },
    { part: 'Name', label: 'City of Prince Rupert', words: 'The name runs along the lowest ribbon, between two folded ends.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M50 0H214Q220 0 220 6V42Q244 58 255 90Q264 112 264 126Q264 142 252 146Q232 148 216 142L211 166L236 171L234 186L248 199L232 214L246 245Q196 295 132 295Q68 295 18 245L32 214L16 199L30 186L28 171L53 166L48 142Q32 148 12 146Q0 142 0 126Q0 112 9 90Q20 58 44 42V6Q44 0 50 0Z',
  draw(k) {
    const m = k.metal
    const line = (d, w = 2.600) => k.l(d, m, w)
    const both = (d) => d + k.shift(d, { sx: -1, sy: 1, x: 264 })
    const word = { font: 'archivo-narrow-700', fill: m, fit: true }
    const tree = (x) => `M${x} 136L${x + 8} 158H${x - 8}ZM${x} 158V164`
    const fish = (y) => `M150 ${y}Q158 ${y - 5} 168 ${y}Q182 ${y + 5} 192 ${y}L197 ${y - 4}V${y + 4}L192 ${y}Q182 ${y - 4} 168 ${y - 1}Q158 ${y + 5} 150 ${y}Z`
    const rays = k.repeat(7, (i) => { const a = (-75 + 25 * i) * Math.PI / 180; return `M${92 + 17 * Math.sin(a)} ${113 - 15 * Math.cos(a)}L${92 + 29 * Math.sin(a)} ${113 - 24 * Math.cos(a)}` })
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Folds', line(both('M66 38L92 45M106 40H76M28 118L46 104L38 128ZM16 128Q22 118 28 118L46 124V136M14 134Q28 140 44 136M54 176L66 172L68 186M42 178L34 174L36 187L24 199L38 212L44 218M36 187L62 196L68 206L58 222L38 212'), 2.200)),
      k.layer('Shield', k.p(SHIELD, k.struck, m, 3.400), line('M124 82V122M140 82V122M59 122H124M140 122H206M59 131H124M124 131V155M140 131H176M140 131V146M206 128L68 185M205 141L78 193'),
        k.p('M76 113A16 14 0 0 1 108 113Z', m), k.l('M62 113H120', m, 2.200), k.l(rays, m, 2.600), k.p(fish(99) + fish(111), m, m, 1), k.p(tree(82) + tree(106), m, m, 1.600),
        k.p('M102 188Q108 199 124 199H150Q164 198 170 184Q162 192 150 193H124Q110 194 102 188Z', m, m, 1), k.l('M122 193L126 183L132 193M138 193L142 183L148 193M116 200L112 208', m, 2.200), k.c(126, 180.500, 2.200, m), k.c(142, 180.500, 2.200, m),
        line('M92 207Q100 203 108 207T124 207T140 207T156 207T172 207M102 216Q110 212 118 216T134 216T150 216T164 216M112 225Q120 221 128 225T144 225T152 225M122 234Q132 230 142 234', 2.400)),
      k.layer('Motto', k.p(k.rect(156, 27, 0, 54, 8), BLUE, m, 2.400), k.p(both(RIBBON), BLUE, m, 2.400), k.text('BY RAIL AND SHIP', { x: 132, y: 27.500, h: 12.500, w: 140, font: 'archivo-narrow-700', fill: m }),
        k.pathText('WITH NET AND PICK', { ...word, along: 'M26 110Q34 88 53 73Q73 60 105 60', h: 9.500 }), k.pathText('WE WIN OUR WEALTH', { ...word, along: 'M159 60Q191 60 211 73Q230 88 238 110', h: 9.500 })),
      k.layer('Name', k.p('M40 217Q82 254 132 254Q182 254 224 217L236 238Q190 283 132 283Q74 283 28 238Z', BLUE, m, 2.400), k.pathText('CITY OF PRINCE RUPERT', { ...word, along: 'M39 239Q82 276 132 276Q182 276 225 239', h: 14 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
