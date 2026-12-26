const NAVY = '#28357d'
const SITE = 'public/identity-collected/bc-150-years/bc-150-years.svg'

export default {
  id: 'bc-150-years-2008',
  title: 'BC 150 Years',
  place: 'British Columbia',
  topic: 'public',
  listings: ['296872250771'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 168], mm: 30, sizeFrom: 'ruler', ground: NAVY, when: '2008',
  blurb: 'Fireworks go off behind the province’s 150th birthday mark.',
  about: ['In 2008 British Columbia marked 150 years since it became a Crown colony, and this pin carries the anniversary’s mark.', 'White and gold lettering sits over a burst of fireworks on deep blue, inside a plain gold frame.'],
  details: [
    { part: 'Mark', label: 'BC 150 Years', words: 'The big gold 150 overlaps the C of BC, with a firework bursting behind them both. Underneath is the slogan of the day, “The Best Place on Earth”.' }
  ],
  uses: [SITE],
  links: [{ label: 'BC150', to: { view: 'events', event: 'bc150' } }, { label: 'BC150 anniversary flag', to: { view: 'flags', flag: 'bc150-anniversary-flag' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M3 0H297Q300 0 300 3V165Q300 168 297 168H3Q0 168 0 165V3Q0 0 3 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Mark', k.reuse(SITE, { x: 24.6, y: 32, w: 254.4, h: 124, colours: { '#004b8d': '#eef0f6', '#fdb813': '#b0913f', '#ffce6d': '#b0913f' } })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 13))
    ]
  }
}
