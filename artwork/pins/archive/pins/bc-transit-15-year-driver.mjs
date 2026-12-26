const NAVY = '#0c1c5c'
const RED = '#5e1016'

export default {
  id: 'bc-transit-15-year-driver',
  title: 'BC Transit 15-year safe driver', place: 'British Columbia',
  topic: 'transit',
  listings: ['227507580890'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A golden city bus rolls across the badge of a driver with fifteen safe years.',
  about: [
    'BC Transit thanked its careful drivers with a polished medal for the lapel. A whole city bus crosses this one, too long for the dark red disc behind it.',
    'The bus is bare gold, with its windows, wipers and headlights drawn in fine blue lines. The number of years hangs below on a medallion of its own.'
  ],
  details: [
    { part: 'Bus', label: 'The bus', words: 'Look for the wipers at rest, the steering wheel behind the door and the ribbed panels down the side.' },
    { part: 'Years', label: '15 years', words: 'The count sits on a gold medallion under the front wheel.' },
    { part: 'BC Transit', label: 'BC Transit', words: 'The transit system’s name arches over the bus in gold on navy.' },
    { part: 'Award', label: 'SAFE DRIVER AWARD', words: 'The award’s title runs round the foot in capitals.' }
  ],
  links: [{ label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }],
  backing: { pattern: 'smooth', fitting: 'locking-clutch' }, backSeen: true,
  draw(k) {
    const g = k.metal
    const line = (d, w = 2.5) => k.l(d, NAVY, w)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), NAVY)),
      k.layer('Disc', k.c(150, 149, 108.500, RED, g, 5.500)),
      k.layer('Rim', k.c(150, 150, 147.500, 'none', g, 6)),
      k.layer('BC Transit', k.arcText('BC  Transit', { cx: 150, cy: 149, r: 116.500, h: 24, at: 4, span: 101, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 1.6 })),
      k.layer('Award', k.arcText('SAFE  DRIVER  AWARD', { cx: 150, cy: 149, r: 136.500, h: 17.500, at: 181, inside: true, span: 126, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 1.8 })),
      k.layer('Years', k.c(148, 232, 27.500, g), k.text('15', { x: 148, y: 244, h: 25, w: 30, font: 'arimo-400', fill: NAVY, stroke: NAVY, strokeWidth: 1.2 })),
      k.layer('Bus',
        k.p('M24 100Q25 91 34 89L58 84Q72 81 84 85L103 90L130 91.500Q142 90 152 93L156 98L252 111L276 115Q285 117 286 127V168L287 171V175L268 179Q265 189 255 189Q247 189 242 183.500L170 193Q166 200 160 208H140Q133 204 131 198H93Q86 203 80 203Q73 202 69 197L24 198L23 194H17Q14 189 15 184Q17 181 22 181V123L17 125Q12 126 11 122Q12 115 18 113H23Z', g),
        k.p('M40 90.500H84L85 97.500H40Z', NAVY),
        line('M30 104H100Q106 104 106 98L105 93'), line('M106 94Q109 98 109 108V190'),
        line('M30 109H98Q104 109 104 116V150Q104 156 98 156L28 154'),
        line('M57 118L54 142M54 134Q48 136 45 144L40 159M69 119L67 144M68 134Q72 137 75 146L80 161', 2.8),
        line('M26 163H39V172H26ZM32 163V172M88 167H107V174.500H88ZM94 167V174M100 167V174'),
        line('M27 178L108 184L141 181'),
        line('M110 114H137L152 113.500M138 114V144Q138 150 144 150L281 147M126 116V146M112 147H137M118 134A5.500 5.500 0 1 1 117 143.500L111 141'),
        line('M155 103Q152 103 152.500 107L154.500 138.500H187Q191 138.500 191 134V111Q190 107 186 106.500ZM139 138.500H155'),
        line('M196 109Q194.500 109 195 113L197 135Q197.500 139 201 139H224Q227 139 227 135L226 116Q225 112 221 112ZM231 112.500V138H240V113.500ZM244 115V138M265 117V138M231 138.500H282M227 111L278 118'),
        line('M242 114V138M267 117.500V138', 4),
        line('M110 159L160 158.500L281 152.500M111 168L142 167M111 176L141 175M170 165L257 161.500M172 172L256 167.500M173 179L254 171'),
        line('M141 194V172Q144 160 156 160Q170 160 170 176L172 187M148 201V178Q149 165 157 165Q166 165 167 180L168 190M141 194H146L149 201', 2.8),
        k.e(156, 185.500, 5, 10.500, 'none', NAVY, 2.8),
        line('M271 157V168H282V156ZM271 162H282M262 157Q258 158 257 170M263 158Q267 158 265 170Q264 178 260 178M250 180H258', 3)),
    ]
  }
}
