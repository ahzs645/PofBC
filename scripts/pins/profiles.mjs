import { dimensions } from './geometry.mjs'

// These links represent design variants, not all pieces with a common printer,
// public body, symbol or campaign theme. Keep all IDs addressable independently.
export const series = [
  [
    'Super Smile',
    'Colour',
    { 'super-green': 'Green on cream', 'super-blue': 'Blue on cream', 'super-reverse': 'Cream on green' }
  ],
  ['Special Smile', 'Colour', { 'special-red': 'Red', 'special-blue': 'Blue' }],
  ['Sunshine', 'Wording', { fun: 'Have fun', 'good-time': 'Have a good time', 'mor-dem': 'Mor Dem' }],
  [
    'Provincial flag plaques',
    'Inscription',
    { 'bc-initials': 'BC', 'bc-full': 'Full name', 'bc-high': 'Higher setting' }
  ],
  ['1989 ceremonies', 'Event', { 'games-opening': 'Opening', 'games-closing': 'Closing' }],
  ['Vancouver shoulder titles', 'Inscription', { 'vpd-city': 'Vancouver City', vpd: 'Vancouver' }],
  [
    'Matsqui insignia',
    'Format',
    { 'matsqui-enamel': 'Shield pin', 'matsqui-cloth': 'Shoulder patch', 'matsqui-badge': 'Badge' }
  ],
  ['Mackenzie', 'Layout', { mackenzie: 'Cream', williston: 'Williston Lake' }],
  ['Three Valley Gap', 'Scene', { gap: 'Mule on lead', 'gap-arrival': 'I made it' }]
].map(([name, axis, members]) => ({ name, axis, members }))
export const variantFor = (id) => series.find((s) => Object.hasOwn(s.members, id))

// Ratios in the upright reverse photograph. Vertical origin is the centre,
// positive up. Positive angle rises from left to right as seen from behind.
// The whole object may have been turned between a front and a back photo.
const wires = {
  parks: [0.84, 0.005, 43, 'Long diagonal wire'],
  fun: [0.55, 0.105, -18, 'Sloping wire'],
  coquihalla: [0.51, 0.24, 16, 'High angled wire'],
  gap: [0.3, 0.105, 0, 'Short wire through twin ports'],
  stanley: [0.49, -0.065, 5, 'Folded square with hanging hole'],
  'fall-love': [0.52, 0.135, 9, 'Sloping wire'],
  'fall-friends': [0.52, 0.135, 3, 'Horizontal wire'],
  'super-green': [0.54, 0.16, 0, 'Horizontal wire'],
  'special-red': [0.53, 0.095, -4, 'Horizontal wire'],
  quesnel: [0.64, 0.21, -2, 'Bar on clear tab'],
  williston: [0.56, 0.26, 0, 'Bar on clear tab'],
  mackenzie: [0.65, 0.23, 0, 'Bar on clear tab']
}
export function profile(d) {
  const metrics = dimensions(d)
  const [span, offset, angle, mount] = wires[d.id] || [0.51, 0.14, 0, 'Wire pin']
  const sewn = d.kind === 'Patch',
    plate = d.kind === 'Brooch',
    pressed = d.kind === 'Button'
  const construction = sewn
    ? 'Bound textile'
    : plate
      ? 'Flat printed brooch'
      : pressed
        ? metrics.circular
          ? 'Domed pinback'
          : 'Folded pinback'
        : d.kind === 'Plastic'
          ? 'Moulded plaque'
          : 'Metal relief'
  const fastening = sewn
    ? 'Sewn edge'
    : pressed || plate
      ? mount
      : d.kind === 'Plastic'
        ? 'Moulded post and clutch'
        : 'Post and clutch'
  const basis = d.back
    ? 'Reverse in frame ' + d.back[0] + (['bc-high', 'stanley'].includes(d.id) ? ' (thumbnail)' : '')
    : 'Inferred reverse'
  return {
    ...metrics,
    construction,
    fastening,
    basis,
    wire: pressed || plate ? { span, offset, angle } : null,
    cut: d.edge
  }
}
