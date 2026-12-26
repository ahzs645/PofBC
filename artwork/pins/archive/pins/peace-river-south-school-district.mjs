const ID = 'peace-river-south-school-district'
const [WHITE, SKY, GREEN, FOREST] = ['#f6f5f3', '#1a74d0', '#3b9567', '#1d3a17']
const CUT = 'M150 0A150 150 0 1 1 150 300A150 150 0 1 1 150 0Z'

export default {
  id: ID,
  title: 'School District 59, Peace River South', place: 'Dawson Creek', topic: 'north',
  listings: ['147699161782'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Forest, foothills and three ears of wheat, all sketched in gold.',
  about: ['The school district round Dawson Creek put its whole landscape into one line drawing: spruce on the left, low hills behind, and wheat leaning across the front.', 'The same drawing headed the district’s letters. On the pin it gets a bright blue sky and a wide green field.'],
  details: [
    { part: 'Scene', label: 'Trees, hills and wheat', words: 'Three wheat stalks grow from the edge of the field and cross in front of the hills.' },
    { part: 'Name', label: 'The name', words: 'Rounded gold capitals run right round the white band.' }
  ],
  links: [{ label: 'SD59 · Peace River South identity', to: { view: 'gallery', logos: 'collected-school-district-59' } }],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const part = (name, fill) => k.p(k.traced(ID, name), fill)
    const word = { cx: 150, cy: 150, font: 'nunito-900', fill: k.metal }
    return [
      k.layer('Ground', k.p(CUT, WHITE)),
      k.layer('Scene', k.c(150.500, 151, 105, k.metal), part('sky', SKY), part('dark', FOREST), part('green', GREEN), part('white', WHITE), k.c(150.500, 151, 125.500, 'none', WHITE, 38), k.c(150.500, 151, 104, 'none', k.metal, 5.500)),
      k.layer('Name', [['SCHOOL', -54, 45], ['DISTRICT', 19, 60], ['#59', 75.500, 19]].map(([text, at, span]) => k.arcText(text, { ...word, r: 114, h: 25, at, span })),
        [['PEACE', 232, 40], ['RIVER', 183.500, 32], ['SOUTH', 133, 42]].map(([text, at, span]) => k.arcText(text, { ...word, r: 139, h: 22, at, span, inside: true }))),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 10))
    ]
  }
}
