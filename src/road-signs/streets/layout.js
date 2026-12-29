// These additions use the pinned sheetmetalsigns drawing kit. Keep the drawing in millimetres
// all the way through to the library’s SVG, measurement and font collectors.
export { drawing, panel, plate, frame, rect, path, polygon, put, center } from '../../../vendor/sheetmetalsigns/src/drawing.ts'
export { lettering, sign, styled, hung, split } from '../../../vendor/sheetmetalsigns/src/kit.ts'
export { towns } from '../../../vendor/sheetmetalsigns/src/bcTowns.ts'

export const white = '#fafaf7'
export const black = '#161719'
export const green = '#087655'
export const blue = '#085d9e'

// Keep a blank the specified length even when using a wider substitute typeface.
export const fit = (run, limit) => run.width > limit
  ? { ...run, width: limit, stretch: (run.stretch ?? 1) * limit / run.width }
  : run

/** Move a whole sign, including its outline, when two plates share a post. */
export const offset = (d, dx, dy = 0) => ({
  ...d,
  items: d.items.map((item) => ({ ...item, x: item.x + dx, y: item.y + dy })),
  outline: d.outline.map((points) => points.map(([x, y]) => [x + dx, y + dy]))
})

export const ordinal = (name) => {
  const [, number, suffix] = /^(.*?\d)(st|nd|rd|th)$/i.exec(name) ?? []
  return { number: number ?? name, suffix: suffix ?? '' }
}
