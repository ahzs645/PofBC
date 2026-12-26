const COPPER = '#c07f55'
const INK = '#33221d'

export default {
  id: 'richmond-oval-roof-2008',
  title: 'Richmond Oval, roof completion 2008',
  place: 'Richmond',
  topic: 'games',
  listings: ['900183510031'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [286, 230], mm: 30, sizeFrom: 'usual', ground: COPPER, when: '2008',
  blurb: 'The speed skating oval’s rippling roof, in line on copper.',
  about: [
    'The Richmond Oval was built beside the Fraser River for the speed skating at the 2010 Winter Games. This pin marks the day its great roof was finished in 2008.',
    'The top edge of the pin follows the waves of the roof itself.'
  ],
  details: [
    { part: 'Oval', label: 'The Oval', words: 'Ribbed roof panels overlap like wings above slanted steel posts and tall windows.' },
    { part: 'Lettering', label: 'Roof completion 2008', words: 'The occasion is in light capitals, with the building’s name bold beneath it.' }
  ],
  links: [
    { label: 'Richmond identity', to: { view: 'gallery', logos: 'collected-municipality-richmond' } },
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M4 230Q0 230 0 226V70Q0 64 6 61L14 57Q18 44 28 41Q44 34 58 36Q72 22 92 19Q110 16 124 17Q146 4 172 2Q186 0 200 0H278Q286 0 286 8V226Q286 230 282 230Z',
  draw(k) {
    const l = (d, width = 2) => k.l(d, k.struck, width)
    // One roof wing: a leaf shape, filled with ribs.
    const wing = (d, ribs) => k.p(d, COPPER, k.struck, 2.400) + l(ribs, 1.800)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Oval',
        l('M14 66H78M14 74H76M14 90H76M32 66V90M48 66V90M64 66V90M14 108H78M20 90L30 116M34 90L24 116M44 90L52 116M58 90L48 116M66 90L74 116M76 90L66 116M78 100H196M196 100H270'),
        l('M82 62L98 118M88 62L104 118M144 50L160 118M150 48L166 118', 2), l('M94 118H108M156 118H172', 3),
        l('M196 40V118M203 38V118M224 36V118M218 40L238 118M224 40L243 118M238 12V118M212 104H270V118M262 70V118M268 66V118', 2),
        wing('M22 56Q34 42 54 42Q78 46 94 60Q70 70 50 66Q32 64 22 56Z', 'M30 58L48 46M38 61L58 46M47 63L66 48M56 65L74 51M66 65L82 54'),
        wing('M58 46Q78 26 104 26Q134 32 158 52L150 54Q128 54 108 56Q82 56 58 46Z', 'M68 48L90 30M78 51L102 30M88 53L114 32M99 54L125 36M111 55L135 41M124 54L144 46'),
        wing('M118 30Q142 10 178 6L206 4L222 30Q190 36 160 50Q138 38 118 30Z', 'M130 32L200 8M138 36L206 13M146 40L210 18M153 44L214 23M160 48L218 28'),
        l('M206 8L238 26L274 18M208 16L238 34L274 26M210 24L238 42L274 34M206 8Q240 2 274 10', 2.200)),
      k.layer('Frame', l('M12 62V218H274V8M12 122H274', 2.600)),
      k.layer('Lettering',
        k.text('ROOF COMPLETION 2008', { x: 143, y: 154, h: 19, w: 232, font: 'oswald-400', fill: k.struck }),
        k.text('RICHMOND OVAL', { x: 143, y: 200, h: 31, w: 224, font: 'archivo-narrow-700', fill: k.struck })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
