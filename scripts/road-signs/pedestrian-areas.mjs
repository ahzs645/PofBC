// These windows use fractions of the registered panel. Newly recovered signs have no baseline.
export function pedestrianAreas(id) {
  const list = []
  const icon = (name, ...box) => list.push({ name, box, kind: 'pictogram' })
  const text = (name, ...box) => list.push({ name: 'text ' + name, box, kind: 'lettering' })
  const arrow = (y,b) => list.push({ name: 'arrow', box: [.07,y,.93,b], kind: 'geometry' })
  if (id === 'PS-001-2') icon('schoolhouse',.16,.2,.85,.91)
  if (id === 'PS-002') icon('crosswalk',.22,.19,.76,.75)
  if (id === 'PS-006') icon('playground',.24,.21,.79,.74)
  if (id === 'PS-008') {
    arrow(.07,.26)
    icon('school bus',.2,.27,.8,.71)
  }
  if (id === 'PS-009') {
    text('DO NOT PASS',.07,.05,.93,.21)
    icon('school bus',.14,.24,.86,.62)
    text('WHEN LIGHTS FLASHING',.06,.64,.94,.94)
  }
  if (id === 'PS-011-Ru') icon('no rollerblading',.08,.08,.92,.92)
  if (/^PS-01[59]-/.test(id)) {
    const timer = id.startsWith('PS-015-5') || id.includes('c-')
    const first = id.startsWith('PS-015') ? (timer ? .21 : .26) : .31
    const last = timer ? .62 : .58
    icon('walk signal',.1,.055,.3,.19)
    text('Crossing instructions',.31,.055,.91,first-.02)
    icon('flashing hand',.09,first+.01,.34,first+.2)
    text('Wait instructions',.35,first+.015,.92,first+.19)
    if (timer) {
      icon('countdown',.1,.45,.31,.6)
      text('TIME REMAINING',.34,.44,.92,.6)
    }
    icon('steady hand',.1,last+.015,.31,.78)
    text('DON’T CROSS',.34,last+.015,.92,.78)
    arrow(.81,.95)
  }
  if (id === 'PS-016') {
    icon('pedestrian',.35,.05,.66,.27)
    text('FREEWAY CROSSING',.11,.29,.89,.51)
    text('Directions',.11,.53,.89,.92)
  }
  if (id.startsWith('PS-020-')) {
    const variant = +id.at(-1)
    if ([5,6].includes(variant)) arrow(.05,.21)
    if ([3,4,7,8].includes(variant)) arrow(.8,.94)
    const top = [5,6].includes(variant) ? .22 : .06
    const low = variant <= 2 ? .48 : top + .38
    text('Crossing route',.09,top,.91,low)
    icon('pedestrian and ramp',.1,low,.9,variant <= 2 || [5,6].includes(variant) ? .92 : .79)
  }
  if (id === 'PS-021') {
    text('DIAGONAL CROSSING OK',.12,.06,.88,.43)
    icon('diagonal crossing',.15,.44,.85,.92)
  }
  if (id === 'PS-030-1u') icon('no diving',.08,.08,.92,.92)
  if (id === 'PS-050-u') icon('no dogs',.08,.08,.92,.92)
  if (id === 'PS-052') {
    icon('no dogs',.1,.08,.9,.62)
    text('IN PICNIC AREA',.1,.62,.9,.92)
  }
  if (id === 'PS-054') {
    icon('dog walking',.1,.08,.9,.62)
    text('DOG WALK',.09,.62,.91,.78)
    arrow(.8,.95)
  }
  if (id === 'PS-056') {
    text('DOG WALK',.13,.06,.87,.19)
    icon('dog and owner',.1,.2,.9,.6)
    text('Clean-up instructions',.14,.61,.86,.93)
  }
  if (id === 'PS-066') text('STAY BEHIND CHAIN',.06,.24,.94,.76)
  return list
}
