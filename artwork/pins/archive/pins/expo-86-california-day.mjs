const ORANGE = '#e09a16'
const SLATE = '#28363d'
const ID = 'expo-86-california-day'

export default {
  id: ID,
  title: 'California Day at Expo ’86', place: 'Vancouver', topic: 'expo-pne',
  listings: ['336724077124'],
  kind: 'round', size: [300, 300], mm: 38, sizeFrom: 'ruler', ground: ORANGE, when: '1986',
  blurb: 'The bear walks out of the map of California for one day at Expo 86.',
  about: [
    'August 6, 1986 was California Day at the world’s fair in Vancouver, and this small orange button marked it.',
    'The map of the state is a dark shape down the left side. The bear from California’s flag is cut out of it, so the button’s own orange does the drawing.'
  ],
  details: [
    { part: 'California', label: 'State and bear', words: 'The bear’s head, belly and feet bite into the state’s outline, and the coast runs off the rim.' },
    { part: 'Words', label: 'California Day', words: 'The occasion and its date are set in a bookish serif, lined up to the right of the bear.' }
  ],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }], backSeen: true,
  draw(k) {
    const line = (words, x, y, h, w) => k.text(words, { x, y, h, w, align: 'left', font: 'tinos-400', fill: SLATE, stroke: SLATE, strokeWidth: 0.5 })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), ORANGE)),
      k.layer('California', k.p(k.traced(ID, 'state'), SLATE)),
      k.layer('Words',
        line('California', 107, 90, 22, 141), line('Day', 104, 123, 21, 56), line('at Expo ’86', 103, 164, 21, 174), line('August 6, 1986', 142, 194, 12, 129))
    ]
  }
}
