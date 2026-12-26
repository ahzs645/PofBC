const BLUE = '#1f4a82'
const SITE = 'public/identity-vectors/bc-buildings-corporation-2003.svg'

export default {
  id: 'bc-buildings-corporation-20-years',
  title: 'BC Buildings Corporation, 20 years',
  place: 'British Columbia',
  topic: 'public',
  listings: ['296872249445'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [102, 300], mm: 10, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A slim blue tower of a pin for the province’s landlord.',
  about: ['The BC Buildings Corporation looked after the offices, courthouses and other buildings the provincial government worked in. This pin marks its twentieth year.', 'It is a tall, narrow bar, rather like a building itself, with the corporation’s name stacked at the foot.'],
  details: [
    { part: 'Twenty Years', label: '20 Years', words: 'Tall, narrow figures fill a frame of their own at the top of the pin, touching its sides.' },
    { part: 'Name', label: 'BC Buildings Corporation', words: 'The big BC above two smaller lines is how the corporation stacked its name.' }
  ],
  uses: [SITE],
  backing: {}, backSeen: true,
  cut: 'M2 0H100Q102 0 102 2V298Q102 300 100 300H2Q0 300 0 298V2Q0 0 2 0Z',
  draw(k) {
    const line = (d, width) => k.p(d, 'none', k.metal, width)
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Twenty Years',
        line('M10 9H91V169H10Z', 2.6),
        // The figures are one even line, bent.
        k.p('M10.5 17.500Q43 11 43 40V54C43 74 26 82 25.500 100V113.500H49V124H14.500V101C14.500 78 31.500 71 31.500 54V40Q31.500 23.500 20 24.500V40H10.500Z', k.metal),
        k.p('M53 33Q53 13 72 13Q91 13 91 33V103Q91 122 74 122Q57 122 57 103ZM63.500 34L67.500 103Q67.500 112.500 74 112.500Q81 112.500 81 103L79.500 34Q79.500 22.500 71.500 22.500Q63.500 22.500 63.500 34Z', k.metal).replace('<path', '<path fill-rule="evenodd"'),
        line('M11.500 131L20 146L28 130M20 146V167M42 131H33V167H42M33 148H41M47.500 167V139Q47.500 131 54 131Q60.500 131 60.500 139V167M47.500 150H60.500M66 167V131H70Q78 131 78 140Q78 149 70 149H66M71.500 149L79 167M90.500 130Q82.500 130 82.500 138.500C82.500 148 90 149 90 158Q90 166 81.500 166', 3.4)),
      k.layer('Name',
        k.text('BC', { x: 51.5, y: 239, h: 60, w: 82, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 2.2 }),
        k.text('Buildings', { x: 51.5, y: 266.5, h: 15.5, w: 82, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.5 }),
        k.text('Corporation', { x: 51.5, y: 288, h: 14, w: 84, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.5 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
