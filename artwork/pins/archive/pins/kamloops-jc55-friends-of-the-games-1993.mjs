import kam100ps from './canada-games-1993-kam100ps.mjs'

const NAVY = '#121a56'
const RED = '#bb2f31'
const WHITE = '#eceeeb'
const ID = 'kamloops-jc55-friends-of-the-games-1993'

export default {
  id: ID,
  title: 'JC55, Friends of the Games, 1993',
  place: 'Kamloops',
  topic: 'games',
  listings: ['298403964741'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [236, 300], mm: 22, sizeFrom: 'ruler', ground: '#d6aa51', when: '1993', maker: 'Spectrum',
  blurb: 'A Kamloops country station cheers for the 1993 Canada Games.',
  about: [
    'JC55 played SuperCountry in Kamloops and counted itself among the friends of the 1993 Canada Games. Its cowboy leans on top of the C, which opens like a mouth and sends out sound waves.',
    'The station’s sign sits over the city’s own KAM100PS panel, and the whole thing ends in a sharp navy point like a map marker.'
  ],
  details: [
    { part: 'JC55', label: 'JC55', words: 'Red letters inside a wide navy outline, with four curved waves between the call letters and the number.' },
    { part: 'Cowboy', label: 'The cowboy', words: 'A white hat and folded arms rest on the C.' },
    { part: 'Friends', label: 'Friends of the Games', words: 'Slanting gold capitals on a navy banner.' },
    { part: 'Kamloops', label: 'KAM100PS', words: 'The “loo” in Kamloops turned into a hundred, for the city’s hundredth birthday.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'lettered', repeat: 'SPECTRUM (604) 682-6151' }, backSeen: true,
  cut: 'M4 49H17Q20 49 20 46V30Q20 27 24 27H43Q48 27 51 20L57 9Q62 0 78 0Q95 0 101 11Q107 25 118 32H226Q231 32 231 37L236 119Q236 122 234 124L217 152Q215 155 215 158L220 233Q220 237 216 237H181Q177 237 175 240L134.500 297.500Q131 303 127.500 297.500L85 241Q83 238 79 238H37Q33 238 33 234L30 157Q30 154 28 151L5 124Q3 122 3 119L0 53Q0 49 4 49Z',
  draw(k) {
    const g = k.metal
    const flat = (d, fill, line = 1.6) => k.p(d, fill, g, line) + k.p(d, fill)
    // The panel is a pin of its own, so its drawing is set in here without its frame.
    const panel = kam100ps.draw(k).slice(1, 5).map((part) => part.replace(/<g id="[^"]*" data-part="[^"]*">/, '<g>')).join('')
    const slope = { font: 'jost-700', slant: 12, fill: g, stroke: g, strokeWidth: 0.4 }
    const phrase = [['F', 40.5, 15, 9], ['RIENDS', 71, 11.500, 46], ['OF', 107, 11.500, 15], ['THE', 131, 11.500, 23], ['G', 156, 15, 13], ['AMES', 183.5, 11.500, 39]]
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('JC55', flat(k.traced(ID, 'navy'), NAVY), flat(k.traced(ID, 'red'), RED, 2.4)),
      k.layer('Cowboy', k.p('M52 46L56 32L62 22L68 12Q74 8 82 9Q90 12 92 22L104 32Q108 40 98 46L84 46L74 42L62 47Z', NAVY, g, 1), flat(k.traced(ID, 'white'), WHITE, 1)),
      k.layer('SuperCountry', k.p(k.traced(ID, 'country'), NAVY)),
      k.layer('Friends', k.p('M14 126H226L214 151H30Z', NAVY, g, 2), phrase.map(([words, x, h, w]) => k.text(words, { x, y: 145.500, h, w, ...slope })).join('')),
      k.layer('Kamloops', k.p('M37 154H210V228H40Z', WHITE, g, 2), `<g transform="matrix(0.605 0 0 0.590 33.500 148.500)">${panel}</g>`),
      k.layer('Point', k.p('M91 231H168L131 286Z', NAVY, g, 2)),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
