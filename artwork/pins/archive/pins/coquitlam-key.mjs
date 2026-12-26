const BLUE = '#2b5199'
const WHITE = '#f0f1f3'
const GREEN = '#4f7d2f'

export default {
  id: 'coquitlam-key',
  title: 'Coquitlam, Home of the Dogwood key',
  place: 'Coquitlam',
  topic: 'towns',
  listings: ['336935435472'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 109], mm: 28, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A golden key to the district, with a dogwood flower for its handle.',
  about: ['The District of Coquitlam gave its pin the shape of a ceremonial key, the kind a mayor hands to an honoured guest.', 'A dogwood sits in the round handle, and the shaft reads “Home of the Dogwood”.'],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Five white petals circle a knot of gold beads, with green tips showing in between.' },
    { part: 'District', label: 'District of Coquitlam', words: 'The district and the province share the blue ring round the flower.' },
    { part: 'Shaft', label: 'Home of the Dogwood', words: 'The slogan fills a blue panel along the shaft.' }
  ],
  links: [
    { label: 'Flag of the District of Coquitlam', to: { view: 'flags', flag: 'cha-1458-flag-2' } },
    { label: 'Coquitlam identity', to: { view: 'gallery', logos: 'collected-municipality-coquitlam' } }
  ],
  backing: { fitting: 'bar-pin' },
  // A scalloped bow, a collared shaft and two teeth.
  cut: 'M0 54.500C0 46 4 40 11 37C10 29 16 25 25 25C26 14 34 10 46 12C64 -4 90 -4 108 12C120 10 128 14 129 25C138 25 144 29 143 37H156C156 32 170 32 170 37H292Q300 37 300 45V59Q300 67 292 67H288V95H272V88H262V95H242V67H170C170 72 156 72 156 67H143C144 80 138 84 129 84C128 95 120 99 108 97C90 113 64 113 46 97C34 99 26 95 25 84C16 84 10 80 11 72C4 69 0 63 0 54.500Z',
  draw(k) {
    const M = k.metal
    const round = { cx: 77, cy: 54.5, h: 10.5, font: 'nunito-900', fill: M }
    const petals = ['M70.2 40C67.4 39.2 61.8 37.6 59.5 36.3C57.8 35.2 56.4 33.9 56.8 31.9C57.2 29.9 60.4 26 62 24C62.7 24.9 63.9 26.6 65.8 27.3C67.7 28 71.4 28.1 73.3 28.1L77.7 40L70.2 40Z', 'M80.2 40L80.8 26.9L95.8 26.9C96 28.3 96.2 31.2 95.8 33.2C95.4 35.1 95.1 37.1 93.3 38.8C91.4 40.6 86.8 42.7 84.6 43.8L80.2 40Z', 'M83.3 48.8C85.6 47.5 90.2 44.8 93.3 44.4C96.4 44 100.2 45.5 102.1 46.3C102.3 48.3 102.9 52.4 103.9 53.8C105 55.2 107.2 54.7 108.3 54.4C107.1 56.8 104.8 61.6 102.1 62.6C99.4 63.5 95.1 61.5 92.1 60.1C89 58.6 85.6 55.4 83.9 53.8L83.3 48.8Z', 'M77 57.6C78 57.4 79.9 57.2 81.4 58.2C83.6 59.5 88 63.6 90.2 65.7C88.7 67.1 85.7 69.9 84.6 71.3C83.8 72.4 83.6 73.7 83.6 74.4C82.2 73.8 79.4 72.5 77 71.9C74.7 71.4 71.3 71.3 69.5 71.3C69.1 69.9 68.3 67.1 68.9 65.1C69.5 63 72 60.2 73.3 58.8L77 57.6Z', 'M70.2 47.5C69.9 50.5 69.4 56.5 68.3 58.8C67.3 60.8 65.5 61.3 63.3 61.3C60.6 61.3 54.9 59.6 52 58.8C51.1 57.4 49.2 54.6 49.3 52.5C49.4 50.5 50.7 47.5 52.7 46.3C54.6 45 58.7 45 60.8 45L70.2 47.5Z']
    const tips = ['M71.4 25.6L75.8 20L79.6 25.6L77.7 29.4Z', 'M95.2 38.8L98.3 34.4L107.1 35.7L102.1 43.2L95.8 43.8Z', 'M47.6 38.8L55.8 37.5L56.4 43.8L48.9 43.8Z', 'M46.4 68.8L51.4 61.3L59.5 63.2L54.5 68.8Z', 'M52 77.6L59.5 63.2L68.3 65.1L63.3 71.3Z', 'M92.1 66.3L102.1 66.3L105.2 76.3Z', 'M102.1 62.6L107.1 58.8L112.7 68.2L108.3 67.6Z']
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Disc', k.c(77, 54.5, 50, BLUE)),
      k.layer('District', k.arcText('DISTRICT OF COQUITLAM', { ...round, r: 37.5, at: 0, span: 178 }), k.arcText('BRITISH COLUMBIA', { ...round, r: 47.5, inside: true, span: 138 })),
      k.layer('Dogwood', tips.map((d) => k.p(d, GREEN, M, 2.4)), petals.map((d) => k.p(d, WHITE, M, 2.6)), k.c(77.5, 49, 6.5, M), k.repeat(6, (i) => k.c(+(77.5 + 4.6 * Math.cos(i * Math.PI / 3)).toFixed(1), +(49 + 4.6 * Math.sin(i * Math.PI / 3)).toFixed(1), 1.1, k.struck)), k.c(77.5, 49, 1.1, k.struck)),
      k.layer('Shaft', k.p('M147 41H155C158 37 168 37 171 41H290Q296 41 296 46V58Q296 63 290 63H171C168 67 158 67 155 63H147Z', BLUE), k.text('HOME OF THE DOGWOOD', { x: 221, y: 59.6, h: 15, w: 145, track: 0.08, font: 'archivo-narrow-700', fill: M }))
    ]
  }
}
