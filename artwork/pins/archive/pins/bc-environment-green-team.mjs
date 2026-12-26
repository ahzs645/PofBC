const NIGHT = '#262019'
const GREEN = '#8cb63c'
const BLUE = '#4f97bd'
const SITE = 'public/identity-collected/bc-environment/bc-environment.svg'

export default {
  id: 'bc-environment-green-team',
  title: 'Green Team',
  place: 'British Columbia',
  topic: 'public',
  listings: ['114625743296'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: NIGHT,
  blurb: 'Reduce, reuse, recycle, in cut paper letters round a small blue Earth.',
  about: ['The provincial environment ministry’s Green Team button puts the planet at the bottom of a bright green triangle, on black splashed with white.', 'Everything looks cut out with scissors, from the chunky title to the three words that run round the edge.'],
  details: [
    { part: 'Triangle', label: 'Reduce, reuse, recycle', words: 'One word to a side, in dark letters snipped out of the green border.' },
    { part: 'Earth', label: 'The Earth', words: 'A little globe, with blue seas and green land, sits where the triangle narrows.' },
    { part: 'Name', label: 'BC Environment', words: 'The ministry’s name climbs the right side, with its small waving flag.' }
  ],
  uses: [SITE],
  links: [{ label: 'Environment Youth Team (BC E-Team)', to: { view: 'initiatives', initiative: 'environment-youth-team' } }],
  backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), NIGHT)),
      k.layer('Splashes', k.p(k.traced(this.id, 'specks'), '#e6dccb')),
      k.layer('Triangle', k.p(k.traced(this.id, 'green'), GREEN)),
      k.layer('Earth', k.p(k.traced(this.id, 'blue'), BLUE)),
      k.layer('Name', k.move(172, 216, `<g transform="rotate(-61.500)">${k.text('BC', { x: -31, y: 5, h: 9.5, w: 15, align: 'left', font: 'arimo-400', fill: GREEN })}${k.reuse(SITE, { crop: [319, 238, 103, 66], x: -14, y: -3.500, w: 8, h: 7, all: GREEN })}${k.text('Environment', { x: -3, y: 5, h: 9.500, w: 57, align: 'left', font: 'arimo-400', fill: GREEN })}</g>`)),
      k.layer('Copyright', k.c(240, 95, 5.600, 'none', GREEN, 1.200), k.text('C', { x: 240, y: 98.200, h: 6.400, font: 'arimo-400', fill: GREEN }))
    ]
  }
}
