const LIME = '#cbc65c'
const INK = '#23211d'
const RED = '#a72f33'
const ID = 'new-westminster-hyack-festival'

export default {
  id: ID,
  title: 'Hyack Festival, Canada’s foremost spring festival',
  place: 'New Westminster', topic: 'festivals',
  listings: ['285088114727'],
  kind: 'round', size: [300, 300], mm: 55, sizeFrom: 'ruler', ground: LIME,
  blurb: 'A uniformed gunner stands beside his anvil on a lime green button.',
  about: [
    'New Westminster’s Hyack Festival calls itself Canada’s foremost spring festival on this button.',
    'The man in the tall cap has a long staff in one hand and an anvil at his foot. The city’s Hyack Anvil Battery fires its salutes with anvils instead of cannon.'
  ],
  details: [
    { part: 'Gunner', label: 'The gunner', words: 'He is drawn almost entirely in solid black, with the button’s own green left for his collar, belt and tie.' },
    { part: 'Hyack Festival', label: 'Hyack Festival', words: 'The festival’s name is in chunky black letters that lean and jostle.' },
    { part: 'Slogan', label: 'The slogan', words: 'Four short lines of red capitals make the claim.' }
  ],
  links: [
    { label: 'New Westminster identity', to: { view: 'gallery', logos: 'collected-municipality-new-westminster' } },
    { label: 'Flag of the City of New Westminster', to: { view: 'flags', flag: 'cha-1606-flag-2' } }
  ],
  backing: {}, backSeen: true,
  draw(k) {
    const line = (words, y, w) => k.text(words, { x: 127.5, y, h: 16.8, w, align: 'left', font: 'jost-500', fill: RED, stroke: RED, strokeWidth: 0.6 })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), LIME)),
      k.layer('Gunner', k.l('M68.500 71V234', INK, 1.900), k.p(k.traced(ID, 'man'), INK),
        k.l('M88 98.500Q96 101.500 104 98.500M81 118Q84 135 97 135Q111 134 112.500 117', LIME, 0.9)),
      k.layer('Hyack Festival', k.p(k.traced(ID, 'name'), INK)),
      k.layer('Slogan', line('CANADA’S', 138.5, 93), line('FOREMOST', 161.8, 104), line('SPRING', 183.5, 67.500), line('FESTIVAL', 206, 74.500)),
      k.layer('New Westminster', [['NEW', 220, 18], ['WESTMINSTER,', 178, 53], ['B.C.', 143, 14]].map(([words, at, span]) => k.arcText(words, { cx: 150, cy: 150, r: 133.5, h: 15, at, span, inside: true, font: 'jost-500', fill: INK, stroke: INK, strokeWidth: 0.6 })).join(''))
    ]
  }
}
