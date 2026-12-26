const NAVY = '#0d0c5c'
const ID = 'pne-1988-pacific-pin-club'

export default {
  id: ID,
  title: 'Pacific Pin Club at the PNE ’88', place: 'Vancouver', topic: 'expo-pne',
  listings: ['296872243394'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [196, 300], mm: 18, sizeFrom: 'ruler', ground: NAVY, when: '1988', maker: 'Kelbert Trophies',
  blurb: 'A pin made by pin collectors, with the fair’s pinwheel cut into a maple leaf.',
  about: [
    'Vancouver’s Pacific Pin Club made this one for the Pacific National Exhibition of 1988. Only 150 were struck, and the back says so.',
    'Everything is gold on navy. The banner is too wide for the plate, so its ends stick out past both sides.'
  ],
  details: [
    { part: 'Leaf', label: 'Leaf and pinwheel', words: 'The blades of the fair’s pinwheel are navy windows in a gold maple leaf.' },
    { part: 'Banner', label: 'Pin Club banner', words: 'A waving ribbon carries the club’s name and breaks the straight edge of the pin.' },
    { part: 'Pacific', label: 'Pacific', words: 'The first word is a flowing script with a long f.' }
  ],
  links: [], backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['KELBERT TROPHIES', 'TAIWAN', '1 OF 150'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M18.5 0H177.5V62L187 57L179 78L196 87L177.5 92.5V300H18.5V101.5L6 105L17 85L0 72L18.5 71Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Rim', k.p('M18.5 0H177.500V300H18.500Z', 'none', k.metal, 7)),
      k.layer('Pacific', t('pacific', k.metal)),
      k.layer('Banner',
        k.p('M0 72L37 69.500L41 94L56 94Q58 97 52 98L22 101.500L6 105L17 85ZM135 70Q135 68 143 68Q142 65.500 150 65L177 62L187 57L179 78L196 87L177.500 92.500L161 96L154 72L138 72Q135 72 135 70Z', k.metal),
        k.p('M37 61Q56 56 94 65T152.500 70L157 102Q148 109 112 100T43 92.500Z', k.metal, NAVY, 2.500), t('banner-letters', NAVY)),
      k.layer('Vancouver', t('vancouver', k.metal)),
      k.layer('Leaf', t('leaf', k.metal)),
      k.layer('PNE 88', t('pne', k.metal))
    ]
  }
}
