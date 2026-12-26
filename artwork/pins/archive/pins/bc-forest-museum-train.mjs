const YELLOW = '#fdf021'
const BLACK = '#14120f'
const GREEN = '#5f9c2a'
const WHITE = '#fffef8'

export default {
  id: 'bc-forest-museum-train',
  title: 'B.C. Forest Museum',
  place: 'Duncan',
  topic: 'public',
  listings: ['407442533640'],
  kind: 'round',
  size: [300, 300], mm: 44, sizeFrom: 'usual', ground: YELLOW,
  blurb: 'Engine Number 1 steams straight at you between two evergreens.',
  about: [
    'The B.C. Forest Museum in Duncan tells the story of logging, and the way to see it is by steam train. That is the whole message of this button.',
    'The engine is drawn head on, puffing a big white cloud into a sky the colour of a traffic light. It has since become the BC Forest Discovery Centre.'
  ],
  details: [
    { part: 'Engine', label: 'Engine Number 1', words: 'The locomotive wears its number on the front of the boiler, under a round headlamp and a wide funnel stack.' },
    { part: 'Trees', label: 'The trees', words: 'A tall evergreen and a small one stand on either side, one flat green each.' },
    { part: 'Steam', label: 'The steam', words: 'The cloud drifts off to the right, outlined in a thin black line.' }
  ],
  links: [
    { label: 'Duncan identity', to: { view: 'gallery', logos: 'collected-municipality-duncan' } },
    { label: 'BC Forest Service Centenary', to: { view: 'events', event: 'forest-service-centenary' } }
  ],
  backSeen: true,
  draw(k) {
    const Y = '#f3efcf'
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), YELLOW)),
      k.layer('Trees', k.p(k.traced(this.id, 'trees'), GREEN)),
      k.layer('Steam', k.p('M160 111Q149 101 151 90Q153 79 161 76Q158 62 167 55Q174 50 181 51Q186 36 200 35Q208 35 213 39Q225 34 236 43Q250 56 250 67Q249 78 240 80Q230 89 213 85Q206 95 192 93Q188 102 174 106Q168 108 169 111Z', WHITE, BLACK, 1.1)),
      k.layer('Engine',
        k.l('M141 206V238M158 206V238', BLACK, 2.6), k.l('M136.500 220H163M136 232.500H163', BLACK, 2.2),
        k.p('M150.500 111H168.500L175 118.500V133L170 141H175L182.500 146.500L181.500 148.500H179V190H180.500V205L177 208.500H161L158 211H143L140 205H122V187.500H128V147H125.500L126.500 144.500L136 139.500L149 137L145 131V118.500Z', BLACK),
        k.l('M145.500 122H174.500M145.500 129.500H174.500M148 137.500L171 137.500', Y, 1.1),
        k.p(k.rect(13, 12.500, 1.500, 131, 147.500) + k.rect(9, 12.500, 1.500, 168, 148.500), WHITE), k.c(157.500, 149, 9.200, BLACK), k.c(157.500, 149, 7.300, WHITE),
        k.l('M128 169H141M128 178.500H141M140 187L145 177M176 187L170 177M174 169H179', Y, 1), k.c(157.500, 173, 14.600, BLACK, Y, 1.500), k.c(157.500, 173, 7.200, WHITE), k.text('1', { x: 157.300, y: 178, h: 10, font: 'rokkitt-800', fill: BLACK }),
        k.p('M147 198H154V199.800H147ZM147 202H154V203.800H147ZM147 206H154V207.800H147Z', Y)),
      k.layer('Name', k.arcText('B.C. FOREST MUSEUM', { cx: 150, cy: 150, r: 136, h: 23, inside: true, at: 183, span: 141, font: 'oswald-700', track: 0.03, fill: BLACK, stroke: BLACK, strokeWidth: 0.9 }))
    ]
  }
}
