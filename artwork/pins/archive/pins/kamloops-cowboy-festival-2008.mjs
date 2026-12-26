import { horseshoe, shape } from './kamloops-cowboy-festival-2007.mjs'

export default {
  id: 'kamloops-cowboy-festival-2008',
  title: 'Kamloops Cowboy Festival 2008',
  listings: ['134484246027'],
  ...shape, ground: '#f3cb22', when: '2008',
  blurb: 'The festival’s horseshoe comes round again, this time on sunny yellow.',
  about: [
    'A year later the Kamloops Cowboy Festival kept its horseshoe and changed the colour. The gold cowboy now stands against bright yellow, so the whole pin glows.',
    'Festival pins like these are made to be collected as a string, one for every year you turned up.'
  ],
  details: [
    { part: 'Cowboy', label: 'The cowboy', words: 'The same profile and broad hat, with BCCHS for the BC Cowboy Heritage Society down the middle.' },
    { part: 'Horseshoe', label: 'The horseshoe', words: 'Dark western letters run round the shoe from one heel to the other.' },
    { part: 'Year', label: 'The year', words: 'Only the last number and the colour changed from the year before.' }
  ],
  draw: horseshoe('#f3cb22', '2008')
}
