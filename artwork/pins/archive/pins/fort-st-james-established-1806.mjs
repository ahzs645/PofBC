const ID = 'fort-st-james-established-1806'
const [WHITE, BLUE, GREEN, LEAF] = ['#f2f3f2', '#5aa9ee', '#1a7d1c', '#2f8a1f']

export default {
  id: ID,
  title: 'Fort St. James, established 1806',
  place: 'Fort St. James',
  topic: 'north',
  listings: ['405137814284'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 18, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Trees, fish, moose, lake and crossed tools, all packed into a disc the size of a dime.',
  about: ['Fort St. James dates itself to 1806, and the pin puts the year right on the rim.', 'The middle is laid out like a coat of arms. A row of trees stands across the top, a fish and a moose look out from the sides, and a shoreline, white hills and a pair of crossed tools fill the shield between them.'],
  details: [
    { part: 'Trees', label: 'Five trees', words: 'Five green trees with their trunks showing, on a solid gold field.' },
    { part: 'Shield', label: 'The shield', words: 'White hills and a green shore above, crossed tools on green below.' },
    { part: 'Fish and moose', label: 'Fish and moose', words: 'Left in bare gold on blue, one on each side of the shield.' },
    { part: 'Name', label: 'Fort St. James, B.C.', words: 'The name circles the top and EST. 1806 answers it underneath.' }
  ],
  links: [
    { label: 'Fort St. James identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-james' } },
    { label: 'Friends of Fort St. James National Historic Site identity', to: { view: 'gallery', logos: 'collected-friends-of-fort-st-james' } }
  ],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const type = { cx: 150, cy: 150, h: 17.500, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.300 }
    return [
      k.layer('Ground', k.c(150, 150, 151, k.metal), k.c(150, 150, 140, WHITE), k.c(150, 150, 108, k.metal)),
      k.layer('Trees', t('trees', LEAF)),
      k.layer('Waves', t('waveblue', BLUE), t('wavewhite', WHITE)),
      k.layer('Fish and moose', t('sides', BLUE)),
      k.layer('Shield', t('shieldblue', BLUE), t('shieldwhite', WHITE), t('shieldgreen', GREEN)),
      k.layer('Name', k.arcText('FORT ST. JAMES. B.C.', { ...type, r: 114, span: 168 }), k.arcText('EST. 1806', { ...type, r: 132, at: 180, inside: true, span: 74 }), k.c(27, 177, 3.800, k.metal), k.c(273, 177, 3.800, k.metal)),
      k.layer('Rim', k.c(150, 150, 147, 'none', k.metal, 6))
    ]
  }
}
