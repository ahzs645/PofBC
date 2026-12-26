const NAVY = '#211f3d'
const RED = '#861c2b'

export default {
  id: 'bc-bus-roadeo-1998',
  title: 'BC Bus Roadeo ’98', place: 'British Columbia',
  topic: 'transit', when: '1998',
  listings: ['257582928865'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 176], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'BuS in letters big enough to be the vehicle, riding on a red banner.',
  about: ['For 1998 the BC Bus Roadeo let one word do the work. A great leaning BuS in navy enamel makes the whole top of the pin.', 'The dark red panel underneath has its lower corners scooped out, a little like the arches over a pair of wheels.'],
  details: [
    { part: 'Bus', label: 'BuS', words: 'Fat leaning letters with a small u in the middle, their outline cut right into the edge of the pin.' },
    { part: 'Words', label: 'BC Roadeo ’98', words: 'The name and year are in loose, leaning gold letters on the red panel.' }
  ],
  links: [{ label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0.500 7Q-1 2 6 2H62Q96 6 98 36V28H190Q192 4 212 0H234Q262 6 273 27Q274 35 267 38Q290 48 299 68Q301 80 300 92V136Q300 140 296 140H286Q252 144 243 172Q242 176 238 176H95Q91 176 90 172Q82 140 42 140H38Q34 140 34 136V98Q34 94.500 38 94.500H46Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Panel', k.p('M38 98.500H296V135.500H286Q249 139 239 171.500H94Q84 136 42 135.500H38Z', RED)),
      k.layer('Bus', k.p(k.traced('bc-bus-roadeo-1998', 'bus'), NAVY)),
      k.layer('Words', k.p(k.traced('bc-bus-roadeo-1998', 'words'), k.metal), k.p(k.traced('bc-bus-roadeo-1998', 'year'), k.metal))
    ]
  }
}
