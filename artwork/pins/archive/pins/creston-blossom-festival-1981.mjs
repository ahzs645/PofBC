import { blossomOval } from './creston-apple-blossom-1980.mjs'

const RED = '#8a1a30'

export default {
  id: 'creston-blossom-festival-1981',
  title: 'Creston Valley Blossom Festival, 40th anniversary',
  place: 'Creston',
  topic: 'festivals',
  listings: ['296872239651'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 208], mm: 35, sizeFrom: 'ruler', ground: RED, when: '1981',
  blurb: 'The festival’s flower turns deep red for its 40th anniversary.',
  about: ['The Creston Valley Blossom Festival began in 1941, and forty years later it gave its oval pin a new coat of ruby red.', 'The flower is the one from the year before, with plain dark green leaves this time and both dates above it.'],
  details: [
    { part: 'Blossom', label: 'The blossom', words: 'Red petals round a yellow centre, each edged in raised gold.' },
    { part: 'Dates', label: '1941 to 1981', words: 'The first festival and the fortieth anniversary stand side by side.' },
    { part: 'Festival', label: 'Blossom Festival, 40th Anniversary', words: 'A small twist of gold separates the festival from its birthday.' }
  ],
  links: [{ label: 'The 1980 pin', to: { view: 'pins', pin: 'creston-apple-blossom-1980' } }, { label: 'Creston identity', to: { view: 'gallery', logos: 'collected-municipality-creston' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 104A150 104 0 0 1 300 104A150 104 0 0 1 0 104Z',
  draw(k) {
    return blossomOval(k, this.cut, { band: RED, petal: '#96182f', leaf: '#1d5438', dates: '1941-1981', dateWidth: 84, line: 'BLOSSOM FESTIVAL ~ 40th ANNIVERSARY' })
  }
}
