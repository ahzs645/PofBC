import { BADGE, words } from './bc-parks-flag.mjs'
const BLUE = '#16217f'
const RED = '#a01d2d'
const SNOW = '#f7f6f0'
export const BODY = 'M12.5 18Q112.5 -18 212.5 18C216 78 225 130 225 188C225 240 170 266 112.5 300C55 266 0 240 0 188C0 130 9 78 12.5 18Z'
const RIDGE = 'L25 66L36 72L52 49L61 49L75 25L90 24L100 13L114 33L124 35L142 52L160 41L175 34L203 67L216 66'
const PEAKS = 'M71 40L77 27L91 25L100 13L113 33L124 36L131 44L120 43L107 53L97 42L85 46ZM150 50L160 41L165 42L175 34L188 50L176 57Z'
const HAND = 'M23 99L31 122L39 101M46 109A8 10.5 0 1 0 62 108A8 10.5 0 1 0 46 109M54 97L61 97M74 77L68 111Q68 115 75 113M83 91L81 108Q82 113 88 111Q95 108 97 91L98 108Q99 112 103 110M107 91L103 112M106 98Q112 90 118 91Q121 92 119 107Q119 112 127 109M140 84L133 108Q133 113 143 111M129 90L144 92M150 103Q165 99 164 92Q160 88 153 94Q147 102 148 108Q152 115 162 113M171 108Q187 104 186 98Q182 94 175 98Q167 106 169 112Q174 119 184 118M190 103Q196 97 200 105Q202 108 194 114Q190 117 195 121L200 124'
/** Everything inside the shield, 225 by 300, for the pins with and without a year. */
export const shield = (k, { x = 0, y = 0, scale = 1 } = {}) => {
  const at = (markup) => k.move(x, y, markup, scale)
  const words1 = words(k, { x: 19.3, y: 87.3, sx: 0.377, sy: 0.41, ink: k.metal }).join('')
  return [
    k.layer('Ground', at(k.p(BODY, BLUE))),
    k.layer('Mountains', at(k.p('M12.5 18Q112.5 -18 212.5 18L215.6 66' + RIDGE.slice(1).split('L').reverse().map((p) => 'L' + p).join('') + 'L8.5 77Z', RED) + k.p(PEAKS, SNOW, k.metal, 4) + k.l('M8.5 77' + RIDGE, k.metal, 4))),
    k.layer('Volunteer', at(k.l(HAND, k.metal, 4))),
    k.layer('BC Parks', at(words1))
  ]
}

export default {
  id: 'bc-parks-volunteer',
  title: 'BC Parks volunteer',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['296872250809'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [225, 300], mm: 15, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A shield for the people who looked after parks for free, with snowy peaks under a red sky.',
  about: ['BC Parks gave its volunteers a small shield of their own. Two white peaks stand between a glittering red sky and deep blue.', 'The word “volunteer” is handwritten above the parks’ own badge lettering.'],
  details: [
    { part: 'Mountains', label: 'Snowy peaks', words: 'A gold ridge line runs right across the shield, with white enamel on the two summits.' },
    { part: 'Volunteer', label: 'volunteer', words: 'The word looks as if someone wrote it with a felt pen, all in small letters.' },
    { part: 'BC Parks', label: 'BC Parks', words: 'The name and the waving flag from the parks’ badge, without its frame.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: BODY,
  draw(k) {
    return [...shield(k), k.layer('Rim', k.p(BODY, 'none', k.metal, 7))]
  }
}
