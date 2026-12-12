import { fineThread } from './patchRendering.js'

// Draw Patcher's actual needle paths. One small texture sheet per thread colour
// contains several stitch lengths and light levels. Its size is independent of
// the number of stitches, patches visited, monitor scale and PNG export size.
const pitches = [2, 4, 7, 12, 18]
const levels = 12
const cell = 16
const cache = new Map()
const widths = { fill: 0.48, underlay: 0.31, satin: 0.39, border: 0.72 }

function surface(width, height) {
  const c = document.createElement('canvas')
  c.width = width
  c.height = height
  return c
}

// Limit the foil effect to gold and brass shades in the digitized palette.
// The thread chart and needle paths remain identical for every finish.
export function goldThread(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r >= 135 && r >= g && r - g < 70 && g - b >= 22 && r - b >= 42
}

function sheet(hex, finish) {
  const glossy = finish === 'glossy'
  const metal = finish === 'metallic'
  const key = hex + finish
  if (cache.has(key)) return cache.get(key)
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const w = cell * pitches.at(-1)
  const canvas = surface(w, cell * levels * pitches.length)
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(canvas.width, canvas.height)
  // Shade the curved thread in cross-section. The two helical plies catch
  // different amounts of light. Dimming at each end suggests a needle hole.
  for (let a = 0; a < pitches.length; a++) {
    const len = pitches[a] * cell
    for (let y = 0; y < cell; y++) {
      const v = (y + 0.5) * 2 / cell - 1
      const crown = Math.sqrt(1 - v * v)
      const glint = Math.exp(-((v + 0.25) ** 2) * (glossy ? 19 : 7))
      for (let x = 0; x < len; x++) {
        const end = Math.min(x + 0.5, len - 0.5 - x) / cell
        const alpha = Math.max(0, Math.min(1, (end - (1 - crown) * 0.42) * cell))
        if (!alpha) continue
        const ply = Math.cos(2 * Math.PI * (x / (cell * 0.52) - 0.75 * v))
        const diffuse = (0.64 + 0.40 * crown + 0.055 * ply) * (1 - 0.27 * Math.exp(-end * 4))
        // A flattened wrap has a narrow highlight and a dark seam between turns.
        const foil = metal ? Math.cos(2 * Math.PI * (x / (cell * 0.87) - 0.46 * v)) : 0
        const flash = metal ? Math.exp(-((v + 0.22 + 0.17 * foil) ** 2) * 14) : 0
        for (let j = 0; j < levels; j++) {
          const light = j / (levels - 1)
          const tone = diffuse * (metal ? 0.67 + 0.52 * light + 0.105 * foil : 0.85 + 0.2 * light)
          const spec = metal ? flash * light * (0.96 + 0.33 * foil) :
            glint * light * (glossy ? 0.43 : 0.095) * (1 + ply * 0.2)
          const offset = ((cell * (a * levels + j) + y) * w + x) * 4
          for (let c = 0; c < 3; c++) image.data[offset + c] = rgb[c] * tone + (255 - rgb[c]) * spec
          image.data[offset + 3] = alpha * 255
        }
      }
    }
  }
  ctx.putImageData(image, 0, 0)
  if (cache.size >= 28) cache.delete(cache.keys().next().value)
  cache.set(key, canvas)
  return canvas
}

// Shade at the stitch planner's resolution, regardless of output dimensions.
// Sample a small neighbourhood in millimetres rather than output pixels.
function relief(ctx, result, lx, ly) {
  const { rasterW: w, rasterH: h, height: z, pxPerMm } = result
  const map = surface(w, h)
  const c = map.getContext('2d')
  const pixels = c.createImageData(w, h)
  const r = Math.max(1, Math.round(pxPerMm * 0.19))
  for (let y = r; y < h - r; y++) {
    for (let x = r; x < w - r; x++) {
      const i = y * w + x
      const dx = z[i - r] - z[i + r]
      const dy = z[i - r * w] - z[i + r * w]
      const value = (dx * lx + dy * ly) / Math.sqrt(0.36 + dx * dx + dy * dy)
      const o = i * 4
      if (value > 0) pixels.data[o] = pixels.data[o + 1] = pixels.data[o + 2] = 255
      pixels.data[o + 3] = Math.abs(value) * (value > 0 ? 42 : 105)
    }
  }
  c.putImageData(pixels, 0, 0)
  ctx.save()
  ctx.globalCompositeOperation = 'source-atop'
  ctx.drawImage(map, 0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.restore()
}

export function renderStitched(result, { scale, finish, lightDeg }, target) {
  const w = Math.round(result.widthMm * scale)
  const h = Math.round(result.heightMm * scale)
  const cloth = surface(w, h)
  const ctx = cloth.getContext('2d')
  const angle = lightDeg * Math.PI / 180
  const lx = Math.cos(angle)
  const ly = Math.sin(angle)
  const backing = result.coverage.indexOf(Math.max(...result.coverage))
  ctx.fillStyle = result.palette[backing] || '#777777'
  ctx.beginPath()
  for (const path of result.outlines) {
    ctx.moveTo(path[0] * scale, path[1] * scale)
    for (let i = 2; i < path.length; i += 2) ctx.lineTo(path[i] * scale, path[i + 1] * scale)
    ctx.closePath()
  }
  if (!result.fabric) ctx.fill('evenodd')
  const fine = fineThread(result.profile, result.id)
  let seed = 627
  for (const block of result.blocks) {
    const { points, jumps, kind, raised } = block
    const metal = finish === 'metallic' && goldThread(block.color)
    const thread = sheet(block.color, metal ? 'metallic' : finish === 'glossy' ? 'glossy' : 'matte')
    const threadScale = fine && kind !== 'border' ? 0.76 : 1
    const diameter = (raised && kind === 'satin' ? 0.42 : widths[kind]) * scale * threadScale
    // One outline per block gives raised satin a contact shadow without
    // drawing connections across trims. Skip underlay shadows.
    if (kind !== 'underlay') {
      ctx.beginPath()
      const offset = (raised ? 0.18 : 0.085) * scale
      const skip = new Set(jumps)
      for (let j = 0; j < points.length; j += 2) {
        const x = points[j] * scale - lx * offset
        const y = points[j + 1] * scale - ly * offset
        if (j === 0 || skip.has(j / 2)) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineCap = ctx.lineJoin = 'round'
      ctx.lineWidth = diameter * (raised ? 1.33 : 1.1)
      ctx.strokeStyle = raised ? 'rgba(0,0,0,0.24)' : 'rgba(0,0,0,0.17)'
      ctx.stroke()
    }
    let jump = 0
    for (let j = 2; j < points.length; j += 2) {
      while (jump < jumps.length && jumps[jump] < j / 2) jump++
      if (jumps[jump] === j / 2) continue
      const x = points[j - 2] * scale
      const y = points[j - 1] * scale
      const dx = points[j] * scale - x
      const dy = points[j + 1] * scale - y
      const len = Math.hypot(dx, dy)
      if (len < 0.02 * scale) continue
      const u = dx / len
      const v = dy / len
      const sheen = Math.abs(v * lx - u * ly)
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const variation = seed / 4294967296 - 0.5
      const light = 0.21 + 0.62 * sheen + variation * (kind === 'fill' ? 0.35 : 0.18)
      const level = Math.round((metal ? Math.min(1, Math.max(0, 0.18 + 0.78 * sheen + 0.52 * variation)) : light) * (levels - 1))
      const ext = kind === 'satin' ? -Math.min(len * 0.15, diameter * 0.18) : diameter * 0.09
      const length = len + 2 * ext
      const aspect = length / diameter
      const a = aspect < 3 ? 0 : aspect < 5.5 ? 1 : aspect < 9.5 ? 2 : aspect < 15 ? 3 : 4
      // Keep the light on the same side of neighbouring, reversed stitches.
      const flip = u * ly - v * lx > 0 ? -1 : 1
      ctx.setTransform(u, v, -v * flip, u * flip, x - ext * u, y - ext * v)
      ctx.drawImage(thread, 0, (a * levels + level) * cell, pitches[a] * cell, cell,
        0, -diameter / 2, length, diameter)
    }
    ctx.resetTransform()
  }
  relief(ctx, result, lx, ly)
  const canvas = target || surface(w, h)
  canvas.width = w
  canvas.height = h
  const out = canvas.getContext('2d')
  out.shadowColor = result.fabric ? 'transparent' : 'rgba(0,0,0,0.34)'
  out.shadowBlur = 1.15 * scale
  out.shadowOffsetX = -lx * 0.7 * scale
  out.shadowOffsetY = -ly * 0.7 * scale
  out.drawImage(cloth, 0, 0)
  return canvas
}
