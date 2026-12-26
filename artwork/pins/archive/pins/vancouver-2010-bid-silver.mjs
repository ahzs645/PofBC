import gold, { bidPin } from './vancouver-2010-bid-gold.mjs'

export default {
  ...gold,
  id: 'vancouver-2010-bid-silver',
  listings: ['820519391911'], lot: true,
  title: 'Vancouver 2010 bid pin, silver',
  metal: 'silver', ground: '#c3c8cc',
  blurb: 'The silver twin of the bid pin, cool as the snow it was asking for.',
  about: [
    'This is the silver half of a pair made for Vancouver’s bid for the 2010 Winter Games. The leaf, the ridge and the wave stand in polished metal on a satin panel.',
    'In silver the mountain comes forward and the whole mark looks like winter.'
  ],
  draw(k) { return bidPin(k, '#eceff1', '#767d84') }
}
