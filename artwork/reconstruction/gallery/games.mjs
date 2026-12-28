import { contour, decode } from '../contours.mjs'
import { place } from './layers.mjs'

// Flag folds, the horizontal divisions in the cloth, the torch and its
// notches all vary. Only the swept flame and italic lettering coincide.
const flame = 'M145 161C150 95 208 56 305 56C357 56 406 70 434 35C431 69 402 89 362 97C396 102 435 98 460 65C458 128 414 146 368 132C319 114 257 97 246 161Z'

const print = {
  2005: {
    blue: '#10238a', red: '#f40511', gold: '#fee610',
    cloth: 'M62 35C76 31 88 25 92 30C97 34 89 47 108 37L105 60L102 64L99 58L91 71Q91 42 62 35ZM135 48L139 24C148 20 154 22 152 32S166 36 174 31L159 45Q146 45 135 48ZM177 44L195 31L192 46ZM40 97Q72 77 85 85L83 99Q75 95 38 114ZM38 116Q74 96 82 102L80 117Q75 113 34 135ZM137 97Q146 99 186 83L184 97Q145 116 136 112ZM135 114Q143 119 184 99L182 115Q135 135 134 127Z',
    flag: 'M47 49L48 39Q86 41 89 61Q73 48 47 49ZM44 69L47 52C66 50 87 59 88 66Q78 55 44 69ZM40 95L44 74Q81 58 88 70L86 83Q80 74 40 95ZM111 57L113 35L132 26L128 50L122 53L123 47ZM162 45L198 21L173 45ZM138 95Q144 74 181 82Q146 98 138 95Z',
    torch: 'M85 102H135L133 117H83ZM88.6 119H126L121.5 131L103 132.2L120.6 134L116 146L100 147.2L115 149L111 160L98 161.4L110 162.4L106 175L96 176L105 177L100.5 189L94 190L99 191L94.5 205H92.4Z',
    rule: 'M15 196.6H86.8V199.1H15ZM103.6 196.6H270V199.1H103.6Z',
  },
  2010: {
    blue: '#074fa4', red: '#ee1b2e', gold: '#ffe01c',
    cloth: 'M84 30C132 15 167 -5 164.5 32C163.8 44 184 36 193 30L186 77Q172 84 158 98C169 48 122 36 84 30ZM243 53L251 6C306 -12 254 43 293 31L323 20L290 48Q271 48 243 53ZM48.7 162C91 139 125 125 140.4 138L132 199C119 188 83 210 36.6 233.5ZM255 165C267 171 326 144 355.4 135L345.5 201C270 233 244 241 246 224Z',
    flag: 'M52.8 151L69.7 38.6C144 45 164 64 143.7 129C131.3 114 95 131 52.8 151ZM194.6 73L201.5 27L240.7 9.6L233.1 57.6Q216 63 194.6 73ZM303 48L336.9 16L378 0Q367 16 363.4 49.7Q326 47 303 48ZM255 155C267 121 304 119 341 129.6C313 140 267 160 255 155Z',
    torch: 'M144 166.7H244.9L240.7 198.4H225.2L162 377H158.6L151 198.5H139.7Z',
    rule: 'M0 360.3H147V364.4H0ZM181.6 360.3H523V364.4H181.6Z',
  },
}

async function games(ctx, year) {
  const early = year === 2005
  const { cloth, flag, blue, red, gold, torch, rule } = print[year]
  const later = early ? await decode(ctx.reference('bcgames-2010-wordmark-colour').source, {}) : ctx.drawing
  const lettering = await contour(later.native, (r, g, b, x, y) => y > 245 && y < 348 ? (b - r) / 157 : 0,
    { id: 'bc-games', fill: blue, scale: 4, dust: 9, tolerance: .65 })
  const light = `<path id="flame" d="${flame}" fill="${gold}"/>`
  const motto = early ? await contour(ctx.drawing.native, (r, g, b, x, y) =>
    y > 209 ? (254 - r) / 238 : 0, { id: 'the-spirit-lives-on', fill: blue, scale: 7, dust: 5, tolerance: .5 }) : ''
  return `<path id="blue-folds" fill="${blue}" d="${cloth}"/>
<path id="red-folds" fill="${red}" d="${flag}"/>
${early ? place(light, [15.14, 20.68, .487, .487]) : light}
<path id="torch" fill="${red}" d="${torch}"/>
<path id="rule" fill="${year === 2005 ? '#d91124' : '#c42539'}" d="${rule}"/>
${early ? place(lettering, [14.64, 20.25, .488, .48954]) : lettering}
${motto}`
}

export const gamesMarks = {
  'bcgames-2005-tagline-colour': {
    notes: 'The 2005/06 cover shows extra white divisions in the flag and five cuts in the torch. The flame and italic BC GAMES use the same shapes as the larger 2010/11 printing.',
    fidelityNote: 'The Spirit Lives On follows the small script in the cover image. Fine joins and the tips of the white cuts are approximate.',
    body: ctx => games(ctx, 2005),
  },
  'bcgames-2010-wordmark-colour': {
    notes: 'The flame and italic initials recur in the earlier tagline design. This cover has a solid torch, broader flag panels, a divided red rule and no script.',
    fidelityNote: 'The curves of the folds and edges of the lettering follow the cover image. The Society’s later published SVG has different lettering.',
    body: ctx => games(ctx, 2010),
  },
}
