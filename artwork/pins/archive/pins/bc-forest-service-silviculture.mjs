import { EMBLEM } from './bc-forest-service-15-years-accident-free.mjs'
const DARK = '#10180f'

export default {
  id: 'bc-forest-service-silviculture',
  title: 'BC Forest Service, Silviculture',
  place: 'British Columbia',
  topic: 'public',
  listings: ['366761720045'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [294, 300], mm: 22, sizeFrom: 'usual', ground: DARK,
  blurb: 'A gold tree for the people who planted the next forest.',
  about: ['Silviculture is the growing of forests: planting, thinning and tending the trees that follow the harvest. This pin was for the Forest Service people who did it.', 'The service’s oval, turned to gold on near black, stands on a name plate of its own.'],
  details: [
    { part: 'Emblem', label: 'The Forest Service oval', words: 'Tree, hills and lettering are all raised gold, with dark enamel between.' },
    { part: 'Plate', label: 'Silviculture', words: 'The word leans across the plate in bold book lettering.' }
  ],
  uses: [EMBLEM],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  cut: 'M4 236H90Q88 230 80 221C62 200 50 163 50 122C50 53 93 0 148 0C203 0 246 53 246 122C246 163 234 200 216 221Q208 230 206 236H290Q294 236 294 240V296Q294 300 290 300H4Q0 300 0 296V240Q0 236 4 236Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Emblem', k.reuse(EMBLEM, { x: 55, y: 6, w: 186, h: 228, colours: { '#ffffff': DARK, '#000000': k.metal } }),
        k.p('M94 171Q120 163 148 169Q176 163 201 171Q188 203 148 205Q107 203 94 171Z', k.metal), k.l('M100 176Q122 170 146 176M152 176Q176 170 196 176M108 186Q148 180 188 186M118 195Q148 190 178 195', k.struck, 1.600)),
      k.layer('Plate', k.p(k.rect(272, 45, 2, 11, 245.500), DARK), k.text('SILVICULTURE', { x: 147, y: 279.500, h: 22, w: 240, font: 'tinos-700i', fill: k.metal, stroke: k.metal, strokeWidth: 0.4 }))
    ]
  }
}
