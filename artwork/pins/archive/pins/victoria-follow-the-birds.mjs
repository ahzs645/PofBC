const ID = 'victoria-follow-the-birds'
const [PAPER, INK, RED, YELLOW, LIME, GREEN, TEAL, GREY] = ['#f6f4ef', '#19191b', '#d9332b', '#efb02c', '#ebdd4b', '#5ea250', '#7fbcab', '#a5a5a4']
const PARLIAMENT = 'M167 135V116L171 110L174 113L180 108L183 110L194 109L196 95L201 91L205 95V100L212 99L216 92L217.500 82L221 76L225 73L226 66L227.500 73L232 76L235 82L236 90L240 100L258 106L260 97L266 96L270 105L277 107L278 115L281.500 117L282 135Z'

export default {
  id: ID,
  title: 'Victoria B.C., Follow the Birds',
  place: 'Victoria',
  topic: 'towns',
  listings: ['153553039812'],
  kind: 'round',
  size: [300, 300], mm: 89, sizeFrom: 'ruler', ground: PAPER,
  blurb: 'Seven Victoria sights crowd onto one big button.',
  about: [
    'This is a day out in Victoria on a single button. The Parliament Buildings, the Empress Hotel, a white steamship and a red double-decker bus are all packed together under the flag.',
    'A totem pole stands at the left topped by a bird with a big yellow beak. Beside it a killer whale leaps out of the water towards a trainer who leans from a little platform.',
    'The green roofed sign points the way to the Classic Car Museum. Along the bottom is the advice to visitors: Follow the Birds.'
  ],
  details: [
    { part: 'Totem pole', label: 'The totem pole', words: 'The figures are painted in teal, yellow, red and grey, and the wings of the top one spread wide behind it.' },
    { part: 'Whale', label: 'The killer whale', words: 'It rises straight out of the spray, higher than the hotel roof.' },
    { part: 'City', label: 'The sights', words: 'The bus carries the message See Victoria along its side.' },
    { part: 'Slogan', label: 'Follow the Birds', words: 'The slogan curves along the bottom edge under the harbour.' }
  ],
  links: [
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } },
    { label: 'Parliament Buildings, 100 years', to: { view: 'pins', pin: 'parliament-buildings-100-years-1998' } },
    { label: 'Victoria, arms flag', to: { view: 'flags', flag: 'commons-flag-of-victoria-canada' } }
  ],
  backing: { pattern: 'smooth', fitting: 'safety-pin' }, backSeen: true, backColor: '#8d8986',
  draw(k) {
    const t = (name, colour) => k.p(k.traced(ID, name), colour)
    return [
      k.layer('Ground', k.p('M-5 -5H305V305H-5Z', PAPER)),
      k.layer('Flag', k.p('M122.500 22.500H135.500V46.500H122.500ZM156.500 22H169V46H156.500Z', RED), k.p(k.shift(k.leaf, { x: 138.500, y: 24, sx: 0.172, sy: 0.178 }), RED)),
      k.layer('City', k.p(PARLIAMENT, GREY), k.p('M218 86L218.500 81L222 76.500H230.500L234 81L235 86ZM198 95L200.500 91.500L204 95ZM262 97L264 92.700L266.500 97Z', TEAL), t('green', GREEN), t('teal', TEAL), k.p('M218 128.500V124L238.500 117.500L268 122.500L270 128L240 121Z', PAPER),
        k.p('M224.500 150L240 146V182.500L225.500 184.500ZM243 146L265.500 148.500L264.500 184.500L243 182.500Z', LIME),
        k.l('M220 129L214 146.500M224 127.500L219.500 144M228 126L223.500 143M232.500 124.500L228 141.500M236 123L231.500 140.500M241 122.500L245.500 140M246 122.500L251.500 141M251.500 123.500L257 141.500M257 124.500L262.500 142.500M262.500 125L268 143M267.500 126.500L273 143.500', '#d5e6cc', 0.900),
        t('yellow', YELLOW), t('red', RED), k.l('M195 213.500Q222 211 250 213', YELLOW, 1.300), k.p('M220.500 205.500L246.500 208.500L246 211.500L220 209.500Z', PAPER),
        t('see', INK), t('parl', INK), t('black', INK), t('bus', INK), t('sign', INK), k.l('M213.500 146H223.500M266.800 146.200H272.500M223.300 150V184M223 183.600H267M267 149V184', INK, 0.900)),
      k.layer('Whale', t('grey', GREY), t('grey-whale', GREY), t('ink-whale', INK), k.l('M138 95.500L147 106.500M160 121.500L166 130', INK, 0.900)),
      k.layer('Totem pole', t('grey-totem', GREY), t('green-totem', GREEN), t('teal-totem', TEAL), t('yellow-totem', YELLOW), t('red-totem', RED), t('ink-totem', INK)),
      k.layer('Name', t('words', INK)),
      k.layer('Slogan', t('slogan', INK))
    ]
  }
}
