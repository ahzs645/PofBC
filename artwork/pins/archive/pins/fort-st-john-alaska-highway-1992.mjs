const ID = 'fort-st-john-alaska-highway-1992'
const [TEAL, YELLOW, WHITE, TREE, RED] = ['#1f5f6b', '#f7be0f', '#f1f2f3', '#10291f', '#a92a2a']

export default {
  id: ID,
  title: 'Fort St. John, Alaska Highway 1942 to 1992',
  place: 'Fort St. John',
  topic: 'north',
  listings: ['168211077762'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 22, sizeFrom: 'ruler', ground: TEAL, when: '1992',
  blurb: 'A derrick, a spruce and a grain elevator blaze with opportunity on the highway’s 50th birthday.',
  about: ['The Alaska Highway was built in 1942, and in 1992 Fort St. John marked fifty years beside it with this pin.', 'One word runs over the top: OPPORTUNITY. Under it stand the things the town was built on, with an oil derrick, a forest tree and a red grain elevator in front of a burst of flame and sunlight.'],
  details: [
    { part: 'Derrick', label: 'The derrick', words: 'White enamel shows between every brace of the tower.' },
    { part: 'Tree', label: 'The spruce', words: 'Dark green for the forest, with a gold line slanting down its side.' },
    { part: 'Elevator', label: 'The grain elevator', words: 'Red, with raised gold siding.' },
    { part: 'Highway', label: 'Alaska Highway', words: 'The white band is the road through the middle, with 1942 at one end and 1992 at the other.' }
  ],
  links: [
    { label: 'Fort St. John identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-john' } },
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } },
    { label: 'Fort St. John North Peace Museum identity', to: { view: 'gallery', logos: 'collected-fort-st-john-north-peace-museum' } }
  ],
  backing: { pattern: 'lettered', fitting: 'butterfly-clutch', repeat: 'TAIWAN' }, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const type = { cx: 150, cy: 150, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.800 }
    const small = { h: 11, font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.5 }
    const barn = 'M183 124L201 114.500L218 124V159L238 175L234 179V203H222L183 196Z'
    return [
      k.layer('Ground', k.c(150, 150, 151, TEAL)),
      k.layer('Highway', k.p('M0 118H300V189H0Z', k.metal), k.p('M8 122H118V185H8ZM184 122H292V185H184Z', WHITE), k.text('ALASKA', { ...small, x: 49, y: 152, w: 54 }), k.text('1942', { ...small, x: 46, y: 171, w: 31 }), k.text('HIGHWAY', { ...small, x: 257, y: 154, w: 61 }), k.text('1992', { ...small, x: 268, y: 174, w: 31 })),
      k.layer('Burst', k.p(k.traced(ID, 'yellow'), k.metal, k.metal, 5), t('yellow', YELLOW)),
      k.layer('Derrick', k.p(k.traced(ID, 'column'), k.metal, k.metal, 5), t('white', WHITE)),
      k.layer('Tree', k.p(k.traced(ID, 'tree'), k.metal, k.metal, 5), t('tree', TREE)),
      k.layer('Elevator', k.p(barn, k.metal, k.metal, 5), k.p(barn, RED), k.l('M184 131H217M184 139.500H217M184 148H217M184 156.500H217M184 165H224M184 173.500H236M184 182H234M184 190.500H234M196 198H234', k.metal, 3)),
      k.layer('Lettering', k.arcText('OPPORTUNITY', { ...type, h: 17, r: 116, span: 97 }), k.arcText('FORT ST. JOHN', { ...type, h: 17.500, r: 133, at: 181, inside: true, span: 111 })),
      k.layer('Rim', k.c(150, 150, 146.500, 'none', k.metal, 7))
    ]
  }
}
