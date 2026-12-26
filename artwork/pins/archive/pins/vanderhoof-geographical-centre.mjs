const ID = 'vanderhoof-geographical-centre'
const [WHITE, GOLD, BLUE] = ['#dde6f2', '#b39a58', '#3f7fd2']

export default {
  id: ID,
  title: 'Vanderhoof, Geographical Center of B.C.', place: 'Vanderhoof', topic: 'north',
  listings: ['296872241177'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 18, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A blue goose crosses a pebbled gold field, right in the middle of the province.',
  about: ['Vanderhoof bills itself as the geographical centre of British Columbia, and this little round pin makes the claim in full.', 'A bright blue goose flies over a gold ground beaten into tiny pebbles. It is the same bird that flies on the town’s other pins.'],
  details: [
    { part: 'Goose', label: 'The goose', words: 'One flat blue, with cut feathers along the wings.' },
    { part: 'Field', label: 'The gold field', words: 'Rows of small raised beads catch the light behind the bird.' },
    { part: 'Words', label: 'Geographical Center of B.C.', words: 'Plain capitals circle the pale ring, with Vanderhoof along the bottom.' }
  ],
  links: [{ label: 'Vanderhoof identity', to: { view: 'gallery', logos: 'collected-municipality-vanderhoof' } }, { label: 'Vanderhoof goose', to: { view: 'pins', pin: 'vanderhoof-goose' } }],
  backing: { pattern: 'smooth', fitting: 'locking-clutch', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  draw(k) {
    const beads = k.repeat(21, (j) => k.repeat(21, (i) => { const [x, y] = [50 + 10 * i + (j % 2) * 5, 50 + 10 * j]; return Math.hypot(x - 150, y - 150) < 102 ? `M${x} ${y}h.01` : '' }))
    const arc = (text, o) => k.arcText(text, { cx: 150, cy: 150, h: 14, font: 'jost-500', fill: k.struck, stroke: k.struck, strokeWidth: 0.8, ...o })
    return [
      k.layer('Ground', k.c(150, 150, 150, WHITE)),
      k.layer('Field', k.c(150, 150, 109, GOLD), k.l(beads, '#dcc98c', 4.600), k.c(150, 150, 109, 'none', k.metal, 4)),
      k.layer('Goose', k.p('M61 111Q90 114 113 131Q140 147 157 167Q170 152 185 132Q205 124 214 116L225 99L228 106L233 102L232 110L239 108L234 117L240 118L233 126L238 129L229 135L232 141L223 145L224 151L213 154L201 164L205 170L199 175L207 180L197 184L200 190L191 194L188 202Q180 209 172 210L166 205L160 208L155 203L147 204Q133 198 124 188Q105 188 90 184Q75 183 61 179L70 176L82 172Q92 172 100 176L134 175Q100 158 84 146Q66 132 61 111Z', BLUE, k.metal, 3),
        k.l('M157 167Q180 173 200 175M218 122L228 119M213 130L224 128M212 138L222 137M80 118L84 122M94 125L98 130M108 134L112 139M185 192L193 190M170 200L176 197', k.metal, 2), k.c(82, 177, 1.600, k.metal)),
      k.layer('Words', arc('GEOGRAPHICAL', { r: 115.500, at: -60.500, span: 83 }), arc('CENTER', { r: 115.500, at: 14, span: 41 }), arc('OF', { r: 115.500, at: 54, span: 13 }), arc('B.C.', { r: 115.500, at: 85, span: 24 }), arc('VANDERHOOF', { r: 129.500, inside: true, span: 80 })),
      k.layer('Rim', k.c(150, 150, 147, 'none', k.metal, 8))
    ]
  }
}
