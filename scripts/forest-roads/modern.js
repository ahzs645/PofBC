// SVG interiors, one unit per millimetre. See research/road-signs/forest-roads/forms.md for the form and field variants.
import { entry, separate, small, overlay, long } from './fi008Paths.js'

const black = '#131412'
const yellow = '#ffda43'
const red = '#d41d31'
const white = '#ffffff'
const unknown = 'RR-…'

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const path = (d, fill = black) => `<path d="${d}" fill="${fill}" fill-rule="evenodd"/>`
const text = (value, x, y, size, width, fill = black) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="ClearviewHwy, Roboto Condensed, Arial, sans-serif" font-size="${size}" font-weight="700" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="${fill}">${escape(value)}</text>`
const fit = (value, size, limit) => Math.min(limit, Math.max(1, String(value).length) * size)
const quoted = call => `"${String(call || '…').replace(/^["“]|["”]$/g, '')}"`

// The later forms use separate rows for the heading and sample call. Their arrows,
// direction labels and calling patterns are fixed vector groups.
function formInstructions(shapes, call, baseline) {
  const example = quoted(call)
  return [
    path(shapes.label),
    text(example, 600, baseline, 98, fit(example, 57, 1060), red),
    path(shapes.arrows || shapes.upArrow + shapes.downArrow),
    path(shapes.directions || shapes.upLabel + shapes.downLabel, yellow),
    path(shapes.instructions),
    path(shapes.accents, red),
  ].join('')
}

// Earlier road-entry examples put the call on one line and use a qualifier.
// These proportions follow the Gorge photograph and the BCAS field-guide examples.
function fieldInstructions(call) {
  const example = quoted(call)
  return [
    text('Radio Call:', 258, 89, 99, 381),
    text(example, 818, 89, 95, fit(example, 44, 650), red),
    text('EXCEPT WHERE POSTED:', 600, 176, 74, 753),
    '<g transform="translate(28 78) scale(.79 .67)">',
    path(separate.upArrow), path(separate.upLabel, white), '</g>',
    '<g transform="translate(28 130) scale(.79 .67)">',
    path(separate.downArrow), path(separate.downLabel, white), '</g>',
    text('Traffic', 446, 267, 78, 190),
    text('CALL ALL EVEN', 775, 267, 76, 407, red),
    text('Kms', 1065, 267, 77, 131),
    text('[UP Traffic is increasing Km 1,2,3…]', 728, 331, 56, 756),
    text('Traffic', 446, 442, 78, 190),
    text('CALL ALL ODD', 775, 442, 76, 407, red),
    text('Kms', 1065, 442, 77, 131),
    text('[DOWN Traffic is decreasing Km …3,2,1]', 743, 506, 56, 786),
  ].join('')
}

export function combined({ name = '…', channel = unknown, call, variant = 'field' } = {}) {
  const label = channel || unknown
  if (variant === 'form') {
    return [
      path(entry.background, white), path(entry.frame),
      text(name, 600, 115, 82, fit(name, 54, 1070)),
      path(entry.band, yellow), path(entry.heading),
      text(label, 600, 361, 180, fit(label, 104, 1060)),
      formInstructions(entry, call, 589),
    ].join('')
  }
  return [
    path(entry.background, white),
    '<rect x="22.5" y="22.5" width="1155" height="1155" rx="23" fill="none" stroke-width="15" stroke="' + black + '"/>',
    text(name, 600, 174, 116, fit(name, 65, 1060)),
    '<rect x="30" y="351" width="1140" height="239" fill="' + yellow + '"/>',
    '<g transform="translate(60 232) scale(.9)">', path(entry.heading), '</g>',
    text(label, 600, 558, 144, fit(label, 93, 1050)),
    '<g transform="translate(0 590)">', fieldInstructions(call), '</g>',
  ].join('')
}

export function procedure({ call, variant = 'form' } = {}) {
  return [
    path(separate.background, white), path(separate.frame),
    variant === 'field'
      ? `<g transform="translate(0 22)">${fieldInstructions(call)}</g>`
      : formInstructions(separate, call, 204),
  ].join('')
}

// The 13b overlay has no border. Its artwork is a few millimetres larger than the
// order size, so preserve its internal spacing while mapping to the requested blank.
export function channelPlate({ channel = unknown, width = 450, height = 300, variant } = {}) {
  const label = channel || unknown
  // A single line is visible on the Harrison East channel-change assembly.
  if (variant === 'single') {
    return [
      `<g transform="scale(${width / 1200} ${height / 300})">`,
      path(long.background, yellow), path(long.frame),
      text(`Road Channel ${label}`, 600, 202, 143, 980), '</g>',
    ].join('')
  }
  const shapes = width / height < 3 ? small : width / height > 4.4 ? overlay : long
  const [w, h, y, size, advance] = shapes === small ? [450, 300, 231, 144, 70]
    : shapes === overlay ? [1138.733, 238.836, 218, 179, 104] : [1200, 300, 249, 179, 104]
  return [
    `<g transform="scale(${width / w} ${height / h})">`,
    path(shapes.background, yellow), shapes.frame ? path(shapes.frame) : '', path(shapes.heading),
    text(label, w / 2, y, size, fit(label, advance, w - 80)), '</g>',
  ].join('')
}
