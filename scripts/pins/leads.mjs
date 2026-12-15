// Supplemental comparisons use the same drawing units as their catalogue parents.
// They do not establish an issue date, a production colour or a physical size.
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { arc, c, e, l, layer, move, p, repeat, rot, t, white, xml } from './drawing.mjs'
import { face } from './sheet.mjs'

// Keep nested transforms and the original outlined letters intact when replacing
// individual inscriptions. The catalogue master remains available for comparison.
function omit(content, names) {
  const doc = new DOMParser().parseFromString('<g>' + content + '</g>', 'image/svg+xml')
  const remove = new Set(names)
  for (const node of Array.from(doc.getElementsByTagName('g'))) {
    const name = node.getAttribute('data-part')
    if (remove.delete(name)) node.parentNode.removeChild(node)
  }
  if (remove.size) throw Error('Missing inscription in comparison artwork: ' + [...remove].join(', '))
  return new XMLSerializer().serializeToString(doc.documentElement)
}

const repaint = (content, palette) =>
  content.replace(/#[a-f\d]{6}\b/gi, (original) => palette[original] ?? original)

// Preserve "sa" exactly as printed. The same sun is also on the Danish edition.
function swedish(content) {
  const picture = omit(content, ['HAVE A', 'GOOD TIME', 'IN BRITISH COLUMBIA'])
  const caption = [
    [63, 10, 68, 16, 'Ha det'],
    [32, 29, 131, 21, 'sa trevligt i'],
    [59, 53, 80, 16, 'Brittisk'],
    [44, 75, 113, 16, 'Columbia']
  ]
  return picture + caption.map(([x, y, w, h, s]) => t(x, y, w, h, s, '#24558f', 'slab')).join('')
}

function victoria(content) {
  // The rainbow rises higher under the one-line city name.
  const scene = omit(content, ['BRITISH', 'COLUMBIA', 'HAS IT ALL'])
  return (
    move(0, -15, scene, 1, 1.065) +
    t(59, 18, 82, 13, 'VICTORIA', '#202027', 'heavy') +
    t(50, 153, 100, 17, 'HAS IT ALL', '#202027', 'heavy')
  )
}

function forest(content) {
  const scene = omit(content, ['I', 'MADE IT', 'TO', 'British Columbia, Canada'])
  return (
    repaint(scene, {
      '#194534': '#08543c', // firs
      '#38653b': '#0c5838',
      '#e6aa2a': '#b8d7ae', // meadow
      '#a22b23': '#11638b', // shirt
      '#437d82': '#75a4b7',
      '#bd9264': '#ae9b85',
      '#ac905b': '#bfaf96', // mule
      '#e0b748': '#f4e3b1',
      '#9c7342': '#5989a8',
      '#222027': '#172028',
      '#b52a19': '#c33922',
      '#68321d': '#573a26'
    }) + arc(100, 100, 89, 106, 8.6, 'British Columbia, Canada', '#b84125', 'serif', true, 0.02)
  )
}

// The lapel pin has continuous metal divisions, including around the flowers,
// and a narrow gold rim in place of the printed stock's white border.
function quesnel(parent) {
  const metal = '#99702e'
  const enamel = repaint(parent.content, {
    '#222027': metal,
    '#242321': metal,
    '#173b62': metal,
    '#819238': '#d3a357',
    '#22251d': '#245437',
    '#1f271f': '#17492b',
    '#648c34': '#1d6743',
    '#628e36': '#266139',
    '#659444': '#267042',
    '#4d762e': '#326538',
    '#5094bd': '#4074a4',
    '#4d90b7': '#327eaf',
    '#f1bc30': white,
    '#b87339': '#ac7338',
    '#ca8546': '#743e1e',
    '#27221b': '#4c2c18',
    '#8e572e': '#693915',
    '#68321d': '#af7c38',
    '#d6581b': '#a5211b',
    '#d1510c': '#b13224',
    '#3193b1': '#225588'
  })
  return enamel + layer('Metal border', l(parent.edge, metal, 6) + l(parent.edge, '#f5d688', 2))
}

// Both available photographs of the mountain scene show a walking pair.
// The stance, the direction of the animal and their relative size all change.
const ridge = '#35431f'
const rock = layer(
  'Mountain silhouette',
  p(
    'M-3 65L42 28L52 24L62 21L67 22L76 10L85 20L96 24L104 32L111 32L115 38L122 31L129 33L147 20L159 23L166 16L187 40L205 59L205 207H-3Z',
    '#79c8bb'
  ) +
    p(
      'M0 53L29 27L45 29L63 23L79 14L92 27L98 28L109 36L122 30L135 20L143 24L155 17L164 19L165 34L147 39L134 46L126 55L131 43L143 35L124 40L111 48L84 79L110 42L108 39L100 42L103 35L93 33L87 41L87 33L77 37L64 53L72 37L70 35L56 45L28 78L38 61L8 79L20 60L15 53L32 41L44 32L19 43L0 61Z',
      ridge
    ) +
    p(
      'M67 54L68 49L47 72L54 70L51 79L60 67ZM172 31L210 67L192 65L176 53L181 52L158 38ZM68 69L72 85L77 88L78 100L67 95ZM1 106L25 95L36 99L42 117L57 134L66 148L62 157L52 164L60 147L52 139L52 122L36 124L38 120L19 122L24 114L8 113Z',
      ridge
    ) +
    p(
      'M147 157L165 133L170 136L172 124L182 119L195 133L184 110L191 109L191 91L197 91L201 71L209 146L183 157L168 148L176 145L173 141ZM122 119L142 81L147 111L162 95L162 78L170 80L163 111L145 132L135 145L141 124L126 143Z',
      ridge
    ) +
    p(
      'M94 152L102 146L115 145L108 136L118 135L107 127L121 127L133 142L122 150L135 157L132 165L108 165L101 161L105 158L96 158L99 155Z',
      ridge
    )
)
const black = '#16171a'
const shirt = '#bc2d28'
const grey = '#d5c9bc'
const prospector = layer(
  'Walking prospector',
  // Boots, bent knee and walking stick.
  p('M113 111L133 111L133 124L121 145L126 148L135 143L134 134L143 121L146 111L134 102L114 101Z', black) +
    p(
      'M114 114L126 111L120 122L130 118L128 133L119 144L120 140L115 142L119 128L116 124L118 119L112 124L115 117L109 118Z',
      grey,
      black,
      1.2
    ) +
    p('M134 125L142 116L137 134L129 143L133 136L129 138Z', grey, black) +
    l('M130 102L153 141', black, 3.1) +
    p('M114 83L127 75L137 80L140 91L136 106L116 112L107 107L107 93Z', shirt, black, 1.3) +
    p('M110 95L124 88L132 77L133 96L139 89L134 111L114 115L111 108L120 108L125 101Z', black) +
    l('M112 87L117 84M112 91L121 88L116 94M112 99L129 105M136 88L133 99', shirt, 1.6) +
    p('M133 82L138 81L137 92L130 99L128 96Z', '#b9a899', black) +
    l('M115 103L128 105L131 102M131 90L129 102', '#c99853', 1.2) +
    p('M106 102L113 104L114 107L112 112L109 110L106 112L105 108Z', grey, black) +
    p('M127 68L137 65L140 68L139 73L143 75L139 76L139 82L134 86L127 81L127 76L123 74Z', grey, black, 1.3) +
    p(
      'M121 70Q126 63 128 69L133 69L135 73L132 72L134 77L141 78L139 85L136 89L134 83L127 79L124 75L119 76L122 73L119 73Z',
      black
    ) +
    c(137, 71, 0.9, black) +
    p('M121 67L128 65L128 61L131 62L136 60L139 66L145 67L141 70L126 69Z', black, black) +
    p('M129 63L136 62L137 66L130 66Z', grey)
)
const animal = layer(
  'Loaded pack animal',
  p('M58 126L62 134L60 155L56 161L62 159L65 139L73 158L78 158L74 146L73 132L74 122Z', black, black, 1.5) +
    p('M63 131L62 153L65 148L67 133ZM70 135L74 154L76 155L73 136Z', grey, black) +
    p(
      'M58 107L77 100L91 100L84 128L87 151L90 165L87 166L82 154L80 137L78 131L77 145L81 166L77 166L73 145L73 133L63 129L56 123Z',
      grey,
      black,
      1.4
    ) +
    p(
      'M79 99L88 98L84 91L94 96L96 100L102 101L106 107L114 111L115 116L112 120L100 116L92 116L86 124L78 129L78 112L71 115Z',
      grey,
      black,
      1.5
    ) +
    p(
      'M70 115L76 104L85 99L89 101L84 105L89 105L84 111L85 116L81 108L77 121L75 118L75 126L73 114ZM94 108L100 105L104 110L100 110L99 108L96 111ZM83 133L83 140L80 132L81 129ZM79 164L82 164L83 168H78ZM87 165H91L92 168H87Z',
      black
    ) +
    l(
      'M87 101L94 98L96 92L98 98M93 106L92 114L98 114M108 109L105 115L112 118M109 113L110 114M68 129L67 134M79 133L79 137',
      black,
      1.15
    ) +
    p('M49 109L65 97L80 101L74 115L68 117L64 129L53 126L46 126Z', black, black) +
    p('M54 100L74 98L76 113L65 116L53 111Z', shirt, black) +
    p('M49 113L55 121L47 123Z', '#e7cb45', black) +
    repeat(5, (i) => rot(-11, 68, 101, e(78 - i * 5, 101, 4.4, 4, '#e5c54d', black, 1))) +
    e(54, 109, 4.5, 5, '#765c4e', black, 1.2) +
    e(60, 122, 8, 8, grey, black, 1.4) +
    e(59, 122, 5, 5.5, '#b2a19a', black) +
    l('M55 118L52 114M66 124L68 112L74 107M49 111L56 107L57 110L52 112', black, 1.2)
)
const mountains =
  rock +
  prospector +
  animal +
  arc(100, 102, 84, 168, 18, '3 VALLEY GAP', '#c62c25', 'heavy', false, 0.02).replaceAll(
    '<path ',
    '<path paint-order="stroke fill" stroke="#15171b" stroke-width="145" '
  ) +
  t(62, 171, 81, 8, 'British Columbia', '#822621', 'serif') +
  t(87, 183, 35, 7, 'Canada', '#822621', 'serif')

export function leadArt(lead, parent) {
  const draw = (base, content = parent.content) => {
    const drawing = face({ ...parent, id: lead.id, title: lead.title, base, content })
    return drawing.replace('</desc>', ' ' + xml(lead.note) + '</desc>')
  }
  switch (lead.id) {
    case 'super-coral':
      return draw('#fff0d0', repaint(parent.content, { '#25633c': '#df6949' }))
    case 'super-orange':
      return draw('#df4c26')
    case 'super-caramel':
      return draw('#8c301a')
    case 'good-time-swedish':
      return draw(parent.base, swedish(parent.content))
    case 'victoria-all':
      return draw(parent.base, victoria(parent.content))
    case 'gap-forest':
      return draw('#719aac', forest(parent.content))
    case 'gap-mountains':
      return draw('#d7c8de', mountains)
    case 'quesnel-metal':
      return draw('#bc9046', quesnel(parent))
    default:
      return null
  }
}
