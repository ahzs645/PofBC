const GREEN = '#0f4f33'

export default {
  id: 'prince-george-forest-expo',
  title: 'Forest Expo, Prince George',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['186541540528'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 160], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'Half a spruce gives this Forest Expo pin its slanted side.',
  about: ['Forest Expo was Prince George’s forestry show, and its pin is all timber green on gold.', 'Half a spruce stands against a column of lettering, and the pin itself is cut on the same slant as the branches.'],
  details: [
    { part: 'Spruce', label: 'Half a spruce', words: 'Five rows of branches step down the left side. The other half of the tree is a straight edge that holds up the words.' },
    { part: 'Name', label: 'Forest Expo', words: 'A plain bold FOREST sits over a fat slab-serif EXPO, with a rule under each.' },
    { part: 'Place', label: 'Prince George B.C. Canada', words: 'The city is small and tight, and CANADA is stretched out in thin capitals.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M75 0H295Q300 0 300 5V155Q300 160 295 160H3Q-1 160 0.500 156.500L70.500 3Q72 0 75 0Z',
  draw(k) {
    const type = (words, y, h, font, more = {}) => k.text(words, { x: 109, y, h, align: 'left', font, fill: GREEN, ...more })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Spruce', k.p('M107.500 7.500V153H12L56 128H25L62 110H38L74 87H47L82 65H63Z', GREEN)),
      k.layer('Name', type('FOREST', 41.500, 27.500, 'archivo-black-400', { x: 112, w: 173, track: 0.07 }), k.p(k.rect(181, 4.500, 0, 109, 45), GREEN),
        type('EXPO', 97.500, 44, 'rokkitt-800', { x: 113, w: 176, track: 0.06, stroke: GREEN, strokeWidth: 1 }), k.p(k.rect(182, 4.500, 0, 109, 102.500), GREEN)),
      k.layer('Place', type('PRINCE GEORGE B.C.', 121, 9.800, 'arimo-700', { x: 116, w: 174, track: 0.2, stroke: GREEN, strokeWidth: 0.6 }),
        k.p('M134 133V130Q134 125.500 129 125.500H126Q121 125.500 121 130V147Q121 152 126 152H129Q134 152 134 147V143.500M149 153L155.500 125.500H158.500L165 153M151.500 143H162.500M181 153V125.500H183L193 153H194.500V125.500M210 153L216.500 125.500H219.500L226 153M212.500 143H223.500M242 126.500H250Q258 128 258 139Q258 151 250 152.500H242ZM272 153L278.500 126H281.500L288 153M274.500 143.500H285.500', 'none', GREEN, 3.300))
    ]
  }
}
