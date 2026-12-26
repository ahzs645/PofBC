const WHITE = '#f5f5f1'
const NAVY = '#1c2f8f'
const RED = '#cf2335'

export default {
  id: 'bc-paper-push-champion',
  title: 'Paper Push Champion',
  place: 'British Columbia',
  topic: 'public',
  listings: ['123978208824'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, maker: 'Creative Incentives Ltd.',
  blurb: 'Praise for pushing paper, as long as it goes in the recycling.',
  about: ['For once, pushing paper is something to be proud of. This button cheers on the people who got their office recycling.', 'The province’s flag with its rising sun streams off to the left and turns into a wide blue banner for the recycling arrows.'],
  details: [
    { part: 'Words', label: 'Paper Push Champion', words: 'Big, friendly red letters fill the top half of the button.' },
    { part: 'Flag', label: 'The flag and the arrows', words: 'A white sun with ragged rays rises between the crosses of the flag and its blue waves. The three chasing arrows ride on the banner beside it.' }
  ],
  links: [],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  edgeText: { text: 'CREATIVE INCENTIVES LTD. 604-299-7485', at: 180, cap: 1.05 },
  draw(k) {
    const red = (bottom) => k.traced(this.id, 'red').split(/(?=M)/).filter((d) => (+d.match(/M\S+ ([\d.]+)/)[1] > 148) === bottom).join('')
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), WHITE)),
      k.layer('Words', k.p(red(false), RED)),
      k.layer('Flag', k.p(k.traced(this.id, 'navy'), NAVY), k.p(red(true), RED))
    ]
  }
}
