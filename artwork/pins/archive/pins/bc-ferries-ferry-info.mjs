const GREEN = '#6fc85d'
const INK = '#23221f'

export default {
  id: 'bc-ferries-ferry-info',
  title: 'Ferry Info',
  place: 'British Columbia',
  topic: 'transit',
  listings: ['398316341973'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: GREEN,
  blurb: 'A bright green button that says who to ask about the sailing.',
  about: ['Whoever wore this had the answers. “Ferry info” is set as large and as black as it will go on bright green, easy to spot across a busy terminal.', 'Above it flies the dogwood flag of the British Columbia Ferries.'],
  details: [
    { part: 'Ferry info', label: 'Ferry info', words: 'The heaviest letters that would fit, with “info” in lower case and bigger still.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'A soft, round petalled dogwood on a flag hung from a leaning pole.' },
    { part: 'Name', label: 'British Columbia Ferries', words: 'The fleet’s full name follows the top edge of the button.' }
  ],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }, { label: 'BC Ferries, 1963 dogwood flag interpretation', to: { view: 'flags', flag: 'bc-ferries-1963-dogwood-interpretation' } }],
  backSeen: true,
  draw(k) {
    const solid = (d) => k.p(d, INK).replace('/>', ' fill-rule="evenodd"/>')
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), GREEN)),
      k.layer('Name', k.arcText('BRITISH COLUMBIA FERRIES', { cx: 149, cy: 150, r: 128, h: 14.500, at: -1, span: 119, font: 'jost-700', fill: INK, stroke: INK, strokeWidth: 0.9 })),
      k.layer('Flag', k.p('M116.500 45H189L200.500 85.500H128Z', INK),
        k.repeat(5, (i) => k.rot(72 * i, 158, 65.200, k.p('M158 63.500Q150.500 60 150.800 54.500Q151.500 48.800 158 48.800Q164.500 48.800 165.200 54.500Q165.500 60 158 63.500Z', GREEN))), k.c(158, 65.200, 3, INK),
        k.e(112, 42, 3.900, 2.100, 'none', INK, 1.600), k.l('M110 45L121.500 102M112.300 45L126.500 102M114.500 45L132 102M121 102H136', INK, 1.500)),
      k.layer('Ferry info', solid('M55.500 114H89V127H71V132H89V143H71V155.500H55.500ZM94 114H127V126H109V130H127V139.500H109V144.500H127.500V154.500H94Z' +
        'M132 114H163Q171.500 115 171.500 126Q171.500 135 162.500 137.500L174 154H156L148 142V154H132.500ZM147.500 124.500V133H153Q156.500 133 156.500 128.700Q156.500 124.500 153 124.500Z' +
        'M176 114H207Q215.500 115 215.500 126Q215.500 135 206.500 137.500L218 154H200L192 142V154H176.500ZM191.500 124.500V133H197Q200.500 133 200.500 128.700Q200.500 124.500 197 124.500Z' +
        'M213.500 114H228.500L233.500 127L238.500 114H253L242.500 140V154H227V140Z' +
        'M54 163.500H70.500Q74.500 163.500 74.500 167.500V171.500Q74.500 175.500 70.500 175.500H54Q50 175.500 50 171.500V167.500Q50 163.500 54 163.500ZM49.500 179H74.500V236.500H49.500Z' +
        'M84 178H106.500V188.500Q112 176 127 176Q146.500 176 146.500 200V235.500H122V204Q122 196 115 196Q108.500 196 108.500 204V236H84Z' +
        'M150 190H155.500V180Q155.500 164 172 164H195.500V179.500H187Q180 179.500 180 187V190H196.500V207H181.500V235.500H157V207.500H150Z' +
        'M230 175Q260.500 175 260.500 206Q260.500 236.500 230 236.500Q199 236.500 199 206Q199 175 230 175ZM230.500 195Q222 195 222 206.500Q222 218 230.500 218Q238.500 218 238.500 206.500Q238.500 195 230.500 195Z'))
    ]
  }
}
