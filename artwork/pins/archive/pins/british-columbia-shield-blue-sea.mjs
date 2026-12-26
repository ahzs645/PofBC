import base, { shield } from './british-columbia-shield-white-sea.mjs'

const WHITE = '#f3f4f6'
const INK = '#17181c'

export default {
  ...base,
  id: 'british-columbia-shield-blue-sea',
  title: 'British Columbia shield, blue sea',
  listings: ['147580128031'], lot: true,
  metal: 'silver', ground: '#c3c8cc', mm: 17, sizeFrom: 'ruler',
  blurb: 'The provincial shield in silver, with a bright blue sea and a white ribbon.',
  about: [
    'This version of the provincial shield keeps the sea blue. The flag, the waves and the setting sun are all drawn in dark line, with a silver edge round the whole pin.',
    'The ribbon is white, and its ends fold away behind the shield.'
  ],
  details: [
    { part: 'Flag', label: 'The Union flag', words: 'A crown sits at the centre of the cross, for the province’s royal name.' },
    { part: 'Sun', label: 'Sun and sea', words: 'A yellow half sun throws rays up through rows of blue waves.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The name is in black on a white ribbon with folded ends.' }
  ],
  backing: { pattern: 'waffle' }, backSeen: true,
  draw(k) { return shield(k, { sea: '#2f93b4', navy: '#1b2360', red: '#d8202f', ribbon: WHITE, words: INK, ends: WHITE, foot: WHITE, line: '#2b2d33' }) }
}
