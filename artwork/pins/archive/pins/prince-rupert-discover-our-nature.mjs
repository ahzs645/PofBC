const BLUE = '#0d5ca8'
const SITE = 'public/identity-collected/northern-bc-travel-guides/prince-rupert-discover-our-nature-2015.svg'

export default {
  id: 'prince-rupert-discover-our-nature',
  title: 'Prince Rupert, Discover Our Nature', place: 'Prince Rupert', topic: 'north',
  listings: ['257719273740'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 200], mm: 25, sizeFrom: 'usual', ground: BLUE,
  blurb: 'Raindrops on one side, leaves on the other, and together a bird in flight.',
  about: ['Look twice at the silver emblem. The left wing is made of raindrops and the right wing of leaves, so rain and forest lift off as one bird.', 'It is the mark Tourism Prince Rupert used with the slogan “Discover our nature”, here in silver on a plain blue bar.'],
  details: [
    { part: 'Emblem', label: 'The bird', words: 'Thirteen drops meet a wing of split leaves above the bird’s tail.' },
    { part: 'Name', label: 'Prince Rupert', words: 'Wide, calm capitals stretch across the pin.' },
    { part: 'Slogan', label: 'Discover our nature', words: 'The slogan sits underneath in the same wide letters.' }
  ],
  uses: [SITE],
  links: [{ label: 'Tourism Prince Rupert identity', to: { view: 'gallery', logos: 'collected-tourism-prince-rupert' } }],
  backing: { fitting: 'butterfly-clutch' },
  cut: 'M4 0H296Q300 0 300 4V196Q300 200 296 200H4Q0 200 0 196V4Q0 0 4 0Z',
  draw(k) {
    // Emblem, name and slogan are one shape in the source, so each layer shows its own band of it.
    const band = (id, y, h) => `<clipPath id="${id}"><rect x="0" y="${y}" width="300" height="${h}"/></clipPath><g clip-path="url(#${id})">${k.reuse(SITE, { x: 22, y: 25, w: 255, all: k.metal })}</g>`
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Emblem', band('emblem', 10, 112)),
      k.layer('Name', band('name', 125, 34)),
      k.layer('Slogan', band('slogan', 160, 30)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
