const WHITE = '#f2f3f5'
const GREEN = '#4aa83a'
const BLUE = '#14459c'
export const HYDRO = 'public/identity-collected/northern-bc-travel-guides/bc-hydro-for-generations-2012.svg'

export default {
  id: 'bc-hydro-power-smart',
  title: 'Power Smart',
  place: 'British Columbia',
  topic: 'public',
  listings: ['325664548432'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 160], mm: 18, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'BC Hydro’s own symbol becomes the O in Power Smart.',
  about: ['Power Smart is BC Hydro’s campaign for using less electricity. This little pin has its early lettering, with thick white letters drawn in fine gold lines.', 'The utility’s green and blue symbol steps in for the O of Power.'],
  details: [
    { part: 'Symbol', label: 'The BC Hydro symbol', words: 'A rounded square split into green above and blue below, with white points reaching both ways from the middle.' },
    { part: 'Lettering', label: 'Power Smart', words: 'Rounded, squared off capitals in two lines of the same width. The E has a curved back.' }
  ],
  uses: [HYDRO],
  links: [{ label: 'Power Smart', to: { view: 'initiatives', initiative: 'power-smart' } }, { label: 'Power Smart identity', to: { view: 'gallery', logos: 'collected-power-smart' } }, { label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } }],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M10 0H290Q300 0 300 10V150Q300 160 290 160H10Q0 160 0 150V10Q0 0 10 0Z',
  draw(k) {
    const symbol = (all, more = '') => k.reuse(HYDRO, { crop: [89.300, 41.100, 11.200, 10.700], x: 65, y: 22, w: 60, h: 60, colours: { '#4fb848': GREEN, '#00aeef': BLUE }, all }).replace(/stroke="none"/g, more || 'stroke="none"')
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Lettering', k.p(k.traced(this.id, 'letters'), WHITE, k.metal, 2.8)),
      k.layer('Symbol', symbol(k.metal, `stroke="${k.metal}" stroke-width="0.900"`), symbol()),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
