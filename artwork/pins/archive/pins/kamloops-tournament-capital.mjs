const ID = 'kamloops-tournament-capital'
const SITE = 'public/identity-display/municipal-kamloops-annual-report-2025.light.svg'
const WHITE = '#e4e6f0'
const AMBER = '#d6981c'
const BLUE = '#2f86c4'
const GREEN = '#4c8c1e'
const YELLOW = '#e2cf1f'
const ORANGE = '#e8742a'
const RED = '#c22f23'

export default {
  id: ID,
  title: 'Kamloops, Canada’s Tournament Capital', place: 'Kamloops', topic: 'towns',
  listings: ['296872238074'],
  kind: 'enamel', enamel: 'soft', metal: 'black',
  size: [300, 200], mm: 25, sizeFrom: 'ruler', ground: WHITE, maker: 'Dapper S.A.P.',
  blurb: 'The city logo in solid enamel, ribbon, medal and all.',
  about: [
    'Kamloops hosts so many games that it calls itself Canada’s Tournament Capital, and hangs a medal from its own name to prove it.',
    'The city’s logo is usually shaded from colour to colour. On this pin each part becomes one clean pool of enamel inside black metal.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'Red, orange and yellow peaks catch the sun of a dry valley.' },
    { part: 'Kamloops', label: 'Kamloops', words: 'Fat amber letters climb across the hills, with a tail that sweeps under the whole word.' },
    { part: 'Ribbon', label: 'Ribbon and river', words: 'The blue folds are a medal ribbon and the Thompson River at once.' },
    { part: 'Medal', label: 'The medal', words: 'A maple leaf on a gold disc hangs from the middle of the ribbon.' }
  ],
  uses: [SITE],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'stippled', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['DAPPER S.A.P.', '(250) 828-6669'], style: 'raised' }] }, backSeen: true,
  cut: 'M8.7 199.6C8.6 199.4 8 199 7.2 198.6 4.8 197.5 3.1 195.7 2.1 192.9 1.9 192.3 1.8 183.9 1.7 161.9L1.6 131.6 0.9 129.4C-0.4 125.3-0.3 121.5 1.2 115.6 1.6 114.1 2 111.6 2.2 110.1 2.9 103.4 6.3 96 11.9 89.4 14.9 85.8 14.5 86.9 14.8 80.3 15 73.2 15.2 73.7 11.4 68.6 7.5 63.3 7.8 64.4 8 55.9 8.3 46.1 6.2 47.4 24.4 46.2 41.9 45.1 38.8 46.2 47.9 38.4 55.7 31.7 52.7 33.2 72.6 26.3 92.4 19.6 89.7 20.1 96.9 21.9 104 23.8 104 23.8 105.1 23.4 106.5 22.9 135.5 1.3 135.7 0.6 135.8-0.1 157.8-0.4 158.5 0.3 158.6 0.4 159.4 0.7 160.3 0.9 162 1.3 187.3 13.1 189.8 14.6 190.5 15.1 194.3 17.7 198.4 20.5 207 26.4 206.3 26.1 210.8 26.6 217.7 27.4 222.2 28 223.2 28.1 226.2 28.4 233 27.1 239 24.9 246.1 22.5 245.9 22.5 253.3 23.7 261.1 25 259.3 23.4 270.3 38.3 282.2 54.2 280.2 52.2 286.2 54.7 289.6 56.2 289.4 55.6 289.7 64.6 289.9 68.8 290.2 73 290.4 74.1 290.8 76.6 290.8 78.2 290.4 80.7 289.8 83.9 289.8 84.1 291.6 87 294.6 91.7 296.3 95.6 296.9 99.3 297 100.3 297.7 102.8 298.3 104.8 300.5 111.9 300.6 116.2 298.7 121.6 297.7 124.5 297.7 124.9 298.2 126.9 298.8 129 298.8 190.4 298.3 192.4 297.5 195.4 295.7 197.4 293.1 198.6 292.3 199 291.7 199.4 291.6 199.6 291.4 200.2 8.9 200.2 8.7 199.6Z',
  draw(k) {
    const t = (name) => k.traced(ID, name)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Slogan', k.reuse(SITE, { crop: [306, 287, 180.500, 13], x: 9, y: 169.500, w: 281, h: 19, all: k.metal })),
      k.layer('Outline', k.p(t('edge'), k.metal, k.metal, 2)),
      k.layer('Mountains', k.p(t('mountains'), ORANGE),
        k.p('M43 46.500L58.500 36L92 24.600L113 30L136 50C131 51 126 53 120 56C112 57 106 60 100 64L90 61.500L81 44Z', RED),
        k.p('M207 30.500L224 32.500L246 26.500L257.500 29L275 51C269 50 264 50 261 52C256 45 250 44 243 43.500L225 43C221 40 218 39 216 38Z', YELLOW),
        k.p(t('patches'), YELLOW, k.metal, 2)),
      k.layer('Hills', k.p(t('hills'), GREEN)),
      k.layer('Kamloops', k.p(t('letters'), AMBER)),
      k.layer('Ribbon', k.p(t('ribbon'), BLUE)),
      k.layer('Medal', k.p(t('medal'), YELLOW), k.p(t('leaf'), RED)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
