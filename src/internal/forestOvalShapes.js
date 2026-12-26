// The Forest Oval's own geometry, for the options forestOval.js adds: plain numbers and path strings,
// with no page needed. Units are the engine's drawing units.

/** The oval's outer rule: the centre line of the engine's tree frame, and its width. */
export const FRAME = { cx: 338.337, cy: 420.969, rx: 318.813, ry: 406.6, rule: 16.33 }
/** Where the engine places its source tree scene. */
export const SOURCE_TRANSFORM = 'translate(-353.61901156 -234.70751182) scale(11.61682669)'

export const LAKESHORE = {
  sky: '#6da9d4', hills: '#5cb850', brush: '#e3d02c', treeline: '#1f5a40', water: '#3040a8',
  bank: '#1f5a40', tree: '#1f5a40', trunk: '#4c3122'
}

const n = (value) => String(Math.round(value * 100) / 100)
const at = ([x, y]) => `${n(x)} ${n(y)}`
const RADIANS = Math.PI / 180
const TILT = 22, CORNER = 34

/** Half of the rocker: its right-hand cut, from the oval's rule out to the rounded shoulder. */
const shoulder = (depth, halfSpan) => {
  const { cx, cy, rx, ry } = FRAME
  const outer = { rx: rx + depth, ry: ry + depth }
  const t = halfSpan * RADIANS
  const foot = [cx + rx * Math.sin(t), cy - ry * Math.cos(t)]
  // The cut leaves the oval square to it, leaning up by TILT.
  const normal = Math.atan2(Math.sin(t) / rx, Math.cos(t) / ry) - TILT * RADIANS
  const [dx, dy] = [Math.sin(normal), -Math.cos(normal)]
  // Where it meets the outer ellipse.
  const [px, py] = [(foot[0] - cx) / outer.rx, (foot[1] - cy) / outer.ry]
  const [qx, qy] = [dx / outer.rx, dy / outer.ry]
  const a = qx * qx + qy * qy, b = px * qx + py * qy, c = px * px + py * py - 1
  const reach = (-b + Math.sqrt(b * b - a * c)) / a
  const corner = [foot[0] + dx * reach, foot[1] + dy * reach]
  const before = [corner[0] - dx * CORNER, corner[1] - dy * CORNER]
  // The same distance back along the outer ellipse.
  const s = Math.atan2((corner[0] - cx) / outer.rx, -(corner[1] - cy) / outer.ry)
  const back = s - CORNER / Math.hypot(outer.rx * Math.cos(s), outer.ry * Math.sin(s))
  const after = [cx + outer.rx * Math.sin(back), cy - outer.ry * Math.cos(back)]
  // Start inside the rule, so the oval covers the join.
  const root = [foot[0] - dx * 40, foot[1] - dy * 40]
  return { outer, root, before, corner, after }
}
const mirror = ([x, y]) => [2 * FRAME.cx - x, y]

/** The banner over the oval: concentric with it, cut at `halfSpan` degrees each side, with rounded shoulders. */
export const rocker = (depth, halfSpan) => {
  const { outer, root, before, corner, after } = shoulder(depth, halfSpan)
  return `M${at(mirror(root))}L${at(mirror(before))}Q${at(mirror(corner))} ${at(mirror(after))}` +
    `A${n(outer.rx)} ${n(outer.ry)} 0 0 1 ${at(after)}Q${at(corner)} ${at(before)}L${at(root)}` +
    `A${n(FRAME.rx - 20)} ${n(FRAME.ry - 20)} 0 0 0 ${at(mirror(root))}Z`
}
/** How far left the rocker's shoulder comes. */
rocker.reach = (depth, halfSpan) => {
  const { before, corner, after } = shoulder(depth, halfSpan)
  return mirror([0.25 * before[0] + 0.5 * corner[0] + 0.25 * after[0], 0])[0]
}

/** The outlines a sewn edge follows: the oval, and its banner if it has one. */
export const edgePaths = (banner) => {
  const { cx, cy, rx, ry } = FRAME
  return [...(banner ? [banner] : []),
    `M${at([cx, cy - ry])}A${n(rx)} ${n(ry)} 0 0 1 ${at([cx, cy + ry])}A${n(rx)} ${n(ry)} 0 0 1 ${at([cx, cy - ry])}Z`]
}

/** The lakeshore's bands. The hills, the tree and the treeline's tops are the engine's own paths. */
export const lakeshoreShapes = () => {
  const box = (top, bottom) => `M100 ${top}H576V${bottom}H100Z`
  return {
    aboveTreeline: 'M0 0H676V520H0Z',
    belowTree: 'M0 520H676V900H0Z',
    hills: box(542, 558),
    brush: box(550, 620),
    treeline: box(600, 640),
    water: box(630, 675),
    trunk: 'M322 420H350V680H322Z',
    bank: 'M100 668Q338 652 576 668V760H100Z'
  }
}
