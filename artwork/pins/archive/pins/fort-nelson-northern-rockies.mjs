const SITE = 'public/identity-collected/reconstructions/tourism-northern-rockies-2015.svg'
const [PAPER, NAVY] = ['#e9e8e2', '#2e318d']

export default {
  id: 'fort-nelson-northern-rockies',
  title: 'Northern Rockies, Fort Nelson',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['166389195467'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 184], mm: 25, sizeFrom: 'usual', ground: PAPER,
  blurb: 'The Northern Rockies mark under a clear dome, with the peaks shaping the top of the pin.',
  about: ['Fort Nelson is the hub of the Northern Rockies, and its pin carries the region’s bright tourism mark with the town’s name set underneath.', 'The letters run from blue to gold and from lime to deep green. A thin green orbit loops round the last letter, and the silver edge rises to follow the mountains.'],
  details: [
    { part: 'Mark', label: 'Northern Rockies', words: 'Blue peaks, two lines of outlined capitals and a sweeping green loop.' },
    { part: 'Town', label: 'Fort Nelson', words: 'The town signs off in leaning navy letters at the lower right.' }
  ],
  uses: [SITE],
  links: [{ label: 'Northern Rockies identity', to: { view: 'gallery', logos: 'collected-municipality-northern-rockies' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 56Q0 36 20 35.500L42 35Q52 33 60 27L88 7Q98 0 112 0Q124 1 134 6L158 16Q166 20 172 28L180 34Q186 38 198 38.500L270 42Q300 44 300 66V162Q300 184 278 184H22Q0 184 0 162Z',
  draw(k) {
    // The site's drawing says Tourism where this pin has open mountain.
    const mark = k.reuse(SITE, { x: 20, y: 18, w: 262, h: 131 }).replace(/<path\b[^>]*\/>/g, (path) => path.includes('fill="#ffffff" stroke="none"') ? '' : path)
    return [
      k.layer('Ground', k.p(this.cut, PAPER)),
      k.layer('Mark', mark),
      k.layer('Town', k.text('Fort Nelson', { x: 214, y: 163, h: 15.500, w: 125, font: 'arimo-700i', fill: NAVY })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
