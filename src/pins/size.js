// The catalogue GLBs use one root node with explicit scale in metres. This
// creates an independent study. Preserve the original millimetres in depth,
// including relief, and leave embedded texture and geometry buffers untouched.
export function scaleModel(bytes, ratio) {
  const buf = new DataView(bytes)
  if (
    buf.getUint32(0, true) !== 0x46546c67 ||
    buf.getUint32(4, true) !== 2 ||
    !(ratio > 0 && Number.isFinite(ratio))
  )
    throw Error('Invalid model or scale')
  const length = buf.getUint32(12, true)
  const model = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 20, length)))
  const root = model.nodes[model.scenes[model.scene].nodes[0]]
  root.scale[0] *= ratio
  root.scale[1] *= ratio
  root.extras = { study: 'Resized in the face plane. Hardware is illustrative.', ratio }
  const json = new TextEncoder().encode(JSON.stringify(model)),
    size = Math.ceil(json.length / 4) * 4
  const out = new Uint8Array(bytes.byteLength - length + size)
  out.set(new Uint8Array(bytes, 0, 20))
  out.fill(32, 20, 20 + size)
  out.set(json, 20)
  out.set(new Uint8Array(bytes, 20 + length), 20 + size)
  const header = new DataView(out.buffer)
  header.setUint32(8, out.byteLength, true)
  header.setUint32(12, size, true)
  return out
}

export const heightAt = (item, mm) => +((mm * item.profile.box[3]) / item.profile.box[2]).toFixed(3)
export function sizedSvg(item, mm, art = null) {
  if (!(mm > 0 && Number.isFinite(mm))) throw Error('Invalid size')
  const [x, y, w, h] = item.profile.box
  const pad = art ? 0 : (w / mm) * 0.5
  const box = [x - pad, y - pad, w + 2 * pad, h + 2 * pad]
  const width = mm + (art ? 0 : 1),
    height = heightAt(item, mm) + (art ? 0 : 1)
  const tag =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width +
    'mm" height="' +
    height.toFixed(3) +
    'mm" viewBox="' +
    box.join(' ') +
    '" stroke-linejoin="round" stroke-linecap="round">'
  const body = art
    ? art.slice(art.indexOf('>') + 1, art.lastIndexOf('</svg>'))
    : '<title>' +
      item.id +
      ' · ' +
      mm +
      ' mm</title><path d="' +
      item.profile.cut +
      '" fill="none" stroke="#152d2a" stroke-width="' +
      (w / mm) * 0.15 +
      '"/>'
  return tag + body + '</svg>'
}

export function sizeOptions(item) {
  const circular = item.kind === 'Button' && item.profile.circular
  const inches = circular
    ? [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 3.5, 4, 6]
    : item.kind === 'Button'
      ? [1, 1.5, 2, 2.5, 3]
      : []
  if (inches.length) return inches.map((n) => ({ mm: +(n * 25.4).toFixed(3), label: n + '″' }))
  const widths =
    item.kind === 'Patch'
      ? [75, 90, 100, 110, 120, 150]
      : item.kind === 'Brooch'
        ? [38, 44, 50, 57, 64]
        : [16, 20, 25, 30, 38]
  return widths.map((mm) => ({ mm, label: mm + ' mm' }))
}
