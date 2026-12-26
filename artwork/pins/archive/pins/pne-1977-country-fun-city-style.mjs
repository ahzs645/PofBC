const YELLOW = '#efdc5e'
const BROWN = '#4a2014'
const ID = 'pne-1977-country-fun-city-style'

export default {
  id: ID,
  title: 'PNE ’77, Country Fun City Style', place: 'Vancouver', topic: 'expo-pne',
  listings: ['296872238083'],
  kind: 'round', size: [300, 300], mm: 82, sizeFrom: 'ruler', ground: YELLOW, when: '1977',
  blurb: 'A sheep, a butterfly and curling vines promise country fun at the 1977 fair.',
  about: [
    'The Pacific National Exhibition ran from August 20 to September 5 in 1977 under the slogan “Country Fun City Style”.',
    'Everything is one chocolate brown on yellow. The looping letters and vines belong to the 1970s, and the rim adds a salute to B.C.’s pioneers.'
  ],
  details: [
    { part: 'Slogan', label: 'Country Fun City Style', words: 'The slogan is set in fat, curling letters whose tails wrap round one another.' },
    { part: 'Butterfly', label: 'The butterfly', words: 'A patterned butterfly settles on the ring and breaks its line.' },
    { part: 'Sheep and vines', label: 'The sheep', words: 'A sheep looks out from a round-cornered block of brown, framed by a vine with a flower curled inside it.' },
    { part: 'Rim', label: 'Dates and salute', words: 'The fair’s dates run over the top, with “Saluting B.C.’s Pioneers” below.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name) => k.p(k.traced(ID, name), BROWN)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), YELLOW)),
      k.layer('Ring', k.c(147.8, 144.2, 98, 'none', BROWN, 5)),
      k.layer('Rim',
        k.arcText('PNE ’77! AUG. 20 TO SEPT. 5', { cx: 150, cy: 150, r: 124.500, h: 12.6, at: 0.3, span: 128, font: 'archivo-black-400', track: 0, fill: BROWN }),
        k.arcText('SALUTING B.C.’S PIONEERS', { cx: 150, cy: 150, r: 128.500, h: 12.6, at: 179, inside: true, span: 134, font: 'archivo-black-400', track: 0, fill: BROWN })),
      k.layer('Slogan', t('words')),
      k.layer('Sheep and vines', t('garden')),
      k.layer('Butterfly', k.p(k.traced(ID, 'wings'), YELLOW, YELLOW, 1.5), t('butterfly'))
    ]
  }
}
