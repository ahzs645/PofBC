const GREEN = '#134a29'
const BROWN = '#4b2218'
const WOOD = '#b9a988'
const BLACK = '#15171b'
const ROAD = '#5f666a'

export default {
  id: 'prince-george-logging-truck',
  title: 'Prince George logging truck',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['198155087930'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 208], mm: 28, sizeFrom: 'ruler', ground: ROAD,
  blurb: 'A loaded logging truck rolls straight off the edge of this pin.',
  about: ['Few things say Prince George like a loaded logging truck, and this one takes up the whole pin.', 'The outline of the badge follows the load, the cab and the long green hood, so the truck seems to be driving out of its own frame.'],
  details: [
    { part: 'Truck', label: 'The truck', words: 'A big old green tractor with a tall black grille, twin stacks and a heavy bumper.' },
    { part: 'Logs', label: 'The load', words: 'Brown logs are held by steel stakes, with their pale cut ends stacked behind the cab.' },
    { part: 'Name', label: 'Prince George', words: 'The city’s name is raised in silver along the green foot of the pin.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: 'M11 98L1 67Q-1 49 14 45L29 42Q31 29 40 26L108 5Q113 2 122 3L134 0Q142 1 145 12L158 20L227 24Q233 26 232 31L230 47Q231 52 236 52L268 54Q273 55 273 60L275 77L287 82Q291 84 291 90L293 99L300 105V203Q300 208 295 208H16Q11 208 11 203Z',
  draw(k) {
    const m = k.metal
    const w = 2.800
    const part = (fill, ...paths) => paths.map((d) => k.p(d, fill, m, w)).join('')
    const oval = (fill, ...all) => all.map(([x, y, rx, ry]) => k.e(x, y, rx, ry, fill, m, w)).join('')
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Road', k.p('M13 112H299V161H13Z', ROAD)),
      k.layer('Logs',
        part(BROWN, 'M6 64Q4 50 13 47L33 43V65L8 70Z', 'M9 91Q8 73 16 70.500L33 66V88L12 93Z', 'M33 44V33Q36 27 42 26L110 6V26L33 45Z', 'M33 45L112 25V50L33 65Z', 'M33 65L116 48V81L33 88Z', 'M122 26L144 20V34H133V50H124Z'),
        oval(WOOD, [116, 13.500, 9, 8], [136, 11.500, 7.500, 9], [118, 34.500, 7.500, 13], [123, 64, 9, 15], [149, 24, 6.500, 5.500]),
        part(BLACK, 'M33 89L131 80V99H46L33 92Z'), k.l('M47 90L92 88V94H49M32.500 50V95', m, 3.600), k.l('M95 41V97', m, 4.600)),
      k.layer('Wheels',
        part(BLACK, 'M17 98H40Q46 108 44 120H20Q14 110 17 98Z', 'M57 102H80Q86 110 84 119H60Q55 110 57 102Z'), k.l('M22 99Q26 109 23 119M30 99Q33 109 30 119M37 99Q41 109 38 119M63 103Q67 110 64 118M70 103Q74 110 71 118M77 103Q80 110 78 118', m, 2.600),
        part(BLACK, 'M88 98H133Q138 118 133 138H88Z'), oval(BLACK, [91, 117, 7.500, 20], [104, 118.500, 8, 20.500]), k.e(91.500, 117, 2.500, 10, m), k.e(104.500, 118.500, 2.500, 11, m), k.l('M114 99Q120 118 114 138M121 99Q127 118 121 138M127 99Q133 118 127 138', m, 2.400),
        part(BLACK, 'M186 106H205L204 147Q200 154 187 153Z'), oval(BLACK, [181, 127, 8.500, 26]), k.e(181.500, 127, 3, 14, m)),
      k.layer('Truck',
        part(GREEN, 'M133 35Q138 26 143 35V113H133Z', 'M144 38H154V97H144Z', 'M145 30H158L152 38H144Z', 'M143 97H161L163 114H143Z', 'M152 38L166 25H229L222 38Z', 'M155 39H224V55H216V84H190L178 85L164 97H155Z'), k.l('M149 41V95M155 62.500H216M178.500 40V84', m, 2.600),
        part(BLACK, 'M159 44H175V61H159Z', 'M184 44H200V59H184Z', 'M208 44H221V57H208Z', 'M166 103Q172 88 186 88L193 96L191 106Q186 99 178 101Q171 104 168 112Z', 'M193 108H209V117H193Z'),
        part(GREEN, 'M195 86H222V107H195Z', 'M216 57Q218 54 222 57V86H216Z', 'M222 57Q226 54 229 57V107H222Z', 'M275 84H287Q290 84 290 88V107H275Z'),
        part(BLACK, 'M229.500 57H251L252 104H229.500Z', 'M254 57H267V104H254Z', 'M210 107.500H299V116H210Z', 'M210 119H299L290 132H220Z', 'M252 134H269V149Q257 149 252 134Z', 'M272 134H286Q282 149 272 149Z'),
        oval(WOOD, [210, 96, 6, 8], [282, 95, 4.500, 8])),
      k.layer('Name', k.p('M13 162H298V206H13Z', GREEN, m, 3), k.text('PRINCE GEORGE', { x: 156, y: 197, h: 22, w: 262, font: 'jost-500', track: 0.080, fill: m, stroke: m, strokeWidth: 1.200 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6.500))
    ]
  }
}
