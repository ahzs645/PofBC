const NAVY = '#1c3a80'
const LILAC = '#7a5cb8'
const SKIN = '#f28a7c'
const COAT = '#a02d74'
const BLACK = '#15151a'
const SATIN = '#e6c67a'

export default {
  id: 'victoria-1994-opening-ceremonies',
  title: 'Opening Ceremonies, the Queen in Victoria',
  place: 'Victoria',
  topic: 'games',
  listings: ['227462388568'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 291], mm: 32, sizeFrom: 'usual', ground: '#d6aa51', when: 'August 1994',
  blurb: 'Queen Elizabeth II, crowned and smiling, in the folds of a purple and blue ribbon.',
  about: [
    'Queen Elizabeth II opened the XV Commonwealth Games in Victoria in August 1994, and this pin puts her portrait at the centre of the day.',
    'One long ribbon carries all the words. It starts as a banner over her head, tumbles down both sides in loops and ends as a scroll beneath her.'
  ],
  details: [
    { part: 'Portrait', label: 'The Queen', words: 'She wears a plum coat and a jewelled collar, and her features are drawn with a few raised lines of gold.' },
    { part: 'Crown', label: 'The crown', words: 'A band of round stones under small gold points. The city’s name curves just above it.' },
    { part: 'Ribbon', label: 'The ribbon', words: 'Navy on one face and lilac on the other, so every twist changes its colour.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M22 1C36 0 52 8 62 17C68 23 72 28 78 29C130 27 160 10 208 12C250 13 285 33 299 56Q301 62 297 67L282 90Q278 98 268 101L273 113Q274 121 264 122Q254 123 253 128L259 136V158C278 164 294 182 299 200Q301 214 298 230C299 246 295 266 282 280Q279 283 273 283H52C42 283 36 285 28 290Q23 292 22 287L28 270L14 256Q12 252 17 249C28 244 42 238 57 238V229L66 214C60 210 48 212 41 206Q37 201 46 194L48 186C40 182 36 174 35 165H12Q2 158 3 148L0 122Q-1 112 10 109L22 104C12 98 7 86 8 78C12 66 20 58 19 46C18 34 12 22 13 13Q14 2 22 1Z',
  draw(k) {
    const g = k.metal
    const at = (name) => k.traced('victoria-1994-opening-ceremonies', name)
    const line = (d, width = 1.700) => k.l(d, g, width)
    const word = { fill: g, stroke: g, strokeWidth: 0.300, font: 'archivo-narrow-400', fit: true, track: 0.08 }
    const stones = [[133, 77, 5], [150, 69, 5.500], [170, 63, 6], [190, 61, 5.500], [208, 62.500, 4.500]]
    return [
      k.layer('Ground', k.p(this.cut, g), k.p('M96 178L112 128L120 110L226 88L236 112L257 138V200L200 180L150 178L70 200L82 186Z', SATIN), k.l('M100 170L112 130L118 128M104 176L140 168M100 182L132 178M226 130L254 144M224 140L254 158M222 152L254 172M218 164L254 186M232 122L224 176M242 130L230 184M250 136L240 190', g, 0.900)),
      k.layer('Ribbon', k.p(at('banner'), NAVY), k.p('M11 78H118V103C92 107 52 106 29 98Q13 92 11 84Z', NAVY), k.p(at('foot'), NAVY), k.p(at('navy'), NAVY), k.p(at('lavender'), LILAC)),
      k.layer('Portrait', k.p(at('coat'), COAT), k.p(at('hair'), BLACK), k.p(at('skin'), SKIN), k.p(at('collar'), LILAC),
        line('M172 128Q183 120 195 127M174 134Q184 128 194 133Q184 141 174 137M207 125Q214 121 219 124M206 133Q213 129 218 133Q212 139 206 136M178 115Q186 110 194 113M207 113L215 115'),
        line('M197 138Q199 150 201 154Q194 160 185 153M178 163Q192 160 206 163Q202 175 194 175Q184 174 178 163ZM182 165Q194 168 205 164M150 152L163 220M149 170Q154 180 156 190M226 194L216 222M136 182V198M174 184L179 196'),
        k.p('M167 222H176V233H167Z', g), k.c(198.500, 208, 3.500, g),
        line('M149 86Q144 92 150 97M170 80Q178 82 176 91M184 77Q190 79 187 84M205 90Q208 83 214 83', 2.400)),
      k.layer('Crown', k.p('M121 84L118 77L124 78L122 70L129 74L128 66L136 69L138 59L144 66L152 62L154 52L161 58L167 48L172 55L179 45L184 53L193 53L198 43L203 53L209 54L215 46L215 56L224 53L220 61L227 62L222 67L224 71C195 64 158 70 121 84Z', g, g, 1.500),
        stones.map(([x, y, r]) => k.c(x, y, r * 0.750, 'none', k.struck, 1.300)).join('')),
      k.layer('Words',
        k.pathText('THE GAMES,', { along: 'M31 58.500C70 57 105 51 142 44.500', h: 18, ...word }), k.pathText('VICTORIA', { along: 'M154 40.500C180 37 208 36 235 40', h: 15.500, ...word }), k.pathText('B.C.', { along: 'M249 43L279 53', h: 13, ...word }),
        k.pathText('AUGUST', { along: 'M26 96C55 94 85 91 111 87', h: 17.500, ...word }), k.pathText('1994', { along: 'M235 61Q257 65 276 74', h: 14, ...word }),
        k.text('OPENING CEREMONIES', { x: 157.500, y: 267, h: 16.500, w: 241, font: 'archivo-narrow-400', fill: g, stroke: g, strokeWidth: 0.300, track: 0.1 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 4))
    ]
  }
}
