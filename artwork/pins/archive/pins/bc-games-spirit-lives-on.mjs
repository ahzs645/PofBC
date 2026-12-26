const BLUE = '#10617f'
const GREEN = '#567c63'
const GREY = '#6f726c'
const CREAM = '#dfdcc2'
const BROWN = '#8a681c'
const PINK = '#b8907f'

/**
 * The B.C. Games torch and flag as it was drawn in the 1990s, from 52 to 215 across and 11 to 128
 * down. `line` parts the pieces, and `metal` rings the letters.
 */
export function oldGamesMark(k, { flag, flame, torch, letters, line, ring = line, width = 1.800 }) {
  const at = (d, fill) => k.p(d, fill, line, width)
  return {
    flag: at('M74 19C82 13 94 13 100 17L103 25L111 20L115 17L127 13L128 17L131 13L141 12L141 18L173 11L167 30C150 26 130 27 120 31C112 38 106 42 100 43C95 50 93 58 93 64V72C80 72 68 77 60 84L66 44L66 41L69 21Z', flag)
      + at('M127 62C138 56 151 57 163 50L160 72C148 73 138 83 125 80L126 73H128Z', flag)
      + k.l('M69 21C84 20 97 28 101 42M68 31C84 28 95 34 99 43M66 41C78 36 92 38 98 45M64 54C74 47 86 46 96 49M62.500 65C72 58 84 56 93 58M61 74C72 67 84 66 92 66M111 20L106 37M127 13L121 30M141 13L139 27M173 11C162 20 154 24 146 27M100 17C104 24 103 32 101 40M127 69C140 62 150 65 161 61', line, width),
    flame: at('M94 62C94 53 97 45 101 42C108 40 114 32 120 30C130 26 150 27 158 28C172 30 184 28 191 21C190 32 182 40 167 42C180 45 192 42 199 30C200 44 190 54 178 53C164 53 152 46 142 48C132 50 129 57 127 62Z', flame),
    torch: at('M92 62H128L127 73H92Z', torch) + at('M95 73H119L99 129Z', torch) + k.l('M106 82H113M104 91H111M103 101H108M102 110H105', line, width),
    letters: ['BC', 'GAMES'].map((words, i) => k.text(words, { x: i ? 163 : 72.500, y: 117, h: 25, w: i ? 101 : 40, font: 'arimo-700i', fill: letters, stroke: ring, strokeWidth: 3.600 })).join('')
  }
}

export default {
  id: 'bc-games-spirit-lives-on',
  title: 'BC Games, The Spirit Lives On',
  place: 'British Columbia',
  topic: 'games',
  listings: ['227502868668'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 184], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'The torch and flag of the BC Games over a blue and green horizon.',
  about: [
    'A pale flame streams out in front of a rippling flag, with “BC Games” split in two by the handle of the torch. This was the emblem of the Games before today’s brighter version.',
    'The slogan promises that the spirit lives on after the athletes have gone home. A ribbed band of gold and copper bars closes the right side.'
  ],
  details: [
    { part: 'Flag', label: 'The flag', words: 'The provincial flag, reduced to grey ribbons that bend with the wind.' },
    { part: 'Torch', label: 'The torch', words: 'The flame curls to the right, and the handle runs down between BC and Games.' },
    { part: 'Slogan', label: 'The Spirit Lives On', words: 'The motto of the Games is in quick, light handwriting.' },
    { part: 'Bars', label: 'Gold and copper bars', words: 'Eighteen short bars, turn about, stacked like the edge of a ladder.' }
  ],
  links: [{ label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }],
  backing: { pattern: 'waffle', fitting: 'rubber-clutch' }, backSeen: true,
  cut: 'M4 0H296Q300 0 300 4V180Q300 184 296 184H4Q0 184 0 180V4Q0 0 4 0Z',
  draw(k) {
    const m = k.metal
    const mark = oldGamesMark(k, { flag: GREY, flame: CREAM, torch: GREY, letters: CREAM, line: m })
    const step = (180 - 4) / 18
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Sky', k.p('M0 0H250V71H0Z', BLUE), k.l('M0 72H250M2 124H88M105 124H243', m, 1.800)),
      k.layer('Flag', mark.flag), k.layer('Torch', mark.torch, mark.flame), k.layer('BC Games', k.p('M58 92H92V116H54Z M118 92H212L205 116H113Z', '#5a2f2a'), mark.letters),
      k.layer('Slogan', k.text('The Spirit Lives On', { x: 127, y: 161, h: 26, w: 198, font: 'patrick-hand-400', slant: 20, fill: m })),
      k.layer('Bars', Array.from({ length: 18 }, (_, i) => k.p(k.rect(50, step, 0, 249, 4 + i * step), i % 2 ? PINK : BROWN, m, 1.800)).join('')),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
