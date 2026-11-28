// A publication as a 3D object: its covers, spine and page block, built to the record's own
// proportions and binding, with each surface's artwork painted on.
//
// After the two MIT-licensed projects reviewed for this view, written afresh for PofBC rather than
// copied: elishacoad/3d-bookshelf's idea of a book as independent width, height and thickness with
// a generated spine where none was photographed, and irma-book's separate front, back, spine and
// wrap inputs over binding-specific geometry. Unlike irma-book's default, artwork is never cropped to
// fit: the model is built to the artwork's proportions, so a crest or an imprint at the edge stays.
//
// The book stands on its tail, centred on the origin, spine to the left (−x), front cover facing +z.
// Its height is 10 units whatever its record's units are.

import * as THREE from 'three'
import { modelBindingOf, proportionsOf, wrapRegions } from './catalogue.js'
import { assetUrl } from './assets.js'

export const BOOK_HEIGHT = 10

const loadImage = (url) => new Promise((resolve, reject) => {
  const image = new Image()
  image.decoding = 'async'
  image.onload = () => resolve(image)
  image.onerror = () => reject(new Error(`Could not load ${url}`))
  image.src = url
})

const canvasOf = (width, height) => {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(2, Math.round(width))
  canvas.height = Math.max(2, Math.round(height))
  return canvas
}

/**
 * The part of a surface's image it shows, in the image's own pixels: its crop (or the whole image),
 * and of a flattened wrap, this face's slice of that.
 */
export const sourceRect = (record, name, surface, width, height) => {
  const base = surface.crop ?? { x: 0, y: 0, w: width, h: height }
  if (surface.from !== 'wrap') return base
  const part = wrapRegions(record)[name]
  return { x: base.x + part.x * base.w, y: base.y, w: part.w * base.w, h: base.h }
}

/**
 * One face's picture at `width` × `height` pixels: the surface's file (cropped, or its part of the
 * wrap), turned upright where it was drawn lying down; or, with no artwork, a generated stand-in.
 */
const paintSurface = async (record, name, surface, width, height) => {
  const canvas = canvasOf(width, height)
  const g = canvas.getContext('2d')
  g.fillStyle = record.stock ?? '#e9e4d8'
  g.fillRect(0, 0, canvas.width, canvas.height)
  const url = assetUrl(record, surface.file)
  if (url) {
    const image = await loadImage(url)
    const iw = image.naturalWidth || image.width
    const ih = image.naturalHeight || image.height
    const rect = sourceRect(record, name, surface, iw, ih)
    g.save()
    // A spine drawn lying down reads top to bottom on the book: a quarter turn clockwise.
    const lying = surface.orientation === 'horizontal'
    if (lying) {
      g.translate(canvas.width, 0)
      g.rotate(Math.PI / 2)
    }
    const dw = lying ? canvas.height : canvas.width
    const dh = lying ? canvas.width : canvas.height
    // The whole image is drawn at the scale that fits its chosen part to the face, offset so only
    // that part lands on the canvas: an SVG is rasterised at the size it is drawn, so it stays sharp.
    const sx = dw / rect.w
    const sy = dh / rect.h
    g.drawImage(image, -rect.x * sx, -rect.y * sy, iw * sx, ih * sy)
    g.restore()
    return canvas
  }
  if (name === 'spine') paintGeneratedSpine(g, record, canvas)
  else if (name === 'front') paintPlaceholderFront(g, record, canvas)
  return canvas
}

/** A spine lettered from the title, reading top to bottom, for finding the book; not the real one. */
const paintGeneratedSpine = (g, record, canvas) => {
  g.save()
  g.translate(canvas.width, 0)
  g.rotate(Math.PI / 2)
  const length = canvas.height
  const across = canvas.width
  let size = across * 0.5
  g.font = `600 ${size}px Georgia, 'Times New Roman', serif`
  const fit = (length * 0.86) / g.measureText(record.title).width
  if (fit < 1) size *= fit
  g.font = `600 ${size}px Georgia, 'Times New Roman', serif`
  g.fillStyle = 'rgba(28, 25, 23, 0.82)'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(record.title, length / 2, across / 2)
  g.restore()
}

/** A plain cover with the title set on it, for a record with no cover artwork yet. */
const paintPlaceholderFront = (g, record, canvas) => {
  const pad = canvas.width * 0.1
  g.strokeStyle = 'rgba(28, 25, 23, 0.25)'
  g.lineWidth = Math.max(2, canvas.width * 0.006)
  g.strokeRect(pad / 2, pad / 2, canvas.width - pad, canvas.height - pad)
  g.fillStyle = 'rgba(28, 25, 23, 0.85)'
  const size = canvas.width * 0.09
  g.font = `600 ${size}px Georgia, 'Times New Roman', serif`
  const words = record.title.split(/\s+/)
  const lines = []
  for (const word of words) {
    const last = lines.at(-1)
    if (last && g.measureText(`${last} ${word}`).width < canvas.width - pad * 2) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  lines.forEach((line, i) => g.fillText(line, pad, pad * 1.6 + size * (i + 1) * 1.15))
  g.font = `${size * 0.42}px system-ui, sans-serif`
  g.fillStyle = 'rgba(28, 25, 23, 0.55)'
  g.fillText('No cover artwork recorded', pad, canvas.height - pad * 1.2)
}

/** Page edges: the paper colour, finely ruled where the leaves meet, across or along the face. */
const paintPageEdge = (record, across) => {
  const canvas = canvasOf(256, 256)
  const g = canvas.getContext('2d')
  g.fillStyle = record.pages ?? '#f1ece0'
  g.fillRect(0, 0, 256, 256)
  // Seeded, so a book looks the same each time it is opened.
  let seed = 7
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  for (let i = 0; i < 256; i += 1 + Math.floor(random() * 2)) {
    g.fillStyle = `rgba(90, 76, 52, ${0.05 + random() * 0.12})`
    if (across) g.fillRect(0, i, 256, 1)
    else g.fillRect(i, 0, 1, 256)
  }
  return canvas
}

const texture = (canvas, renderer, { repeat = false } = {}) => {
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  if (repeat) map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.needsUpdate = true
  return map
}

/**
 * Paints every face the book needs, at a resolution fit for the screen: `budget` is the tallest
 * texture in pixels (smaller on a phone, and never past what the GPU allows).
 */
export const paintBook = async (record, surfaces, renderer, budget = 2048) => {
  const { width, thickness } = proportionsOf(record)
  const tall = Math.min(budget, renderer.capabilities.maxTextureSize)
  const [front, spine, back] = await Promise.all([
    paintSurface(record, 'front', surfaces.front, tall * width, tall),
    paintSurface(record, 'spine', surfaces.spine, Math.max(24, tall * thickness), tall),
    paintSurface(record, 'back', surfaces.back, tall * width, tall)
  ])
  return {
    front: texture(front, renderer),
    spine: texture(spine, renderer),
    back: texture(back, renderer),
    foreEdge: texture(paintPageEdge(record, false), renderer),
    headEdge: texture(paintPageEdge(record, true), renderer)
  }
}

/**
 * The book itself, as a group whose box is centred on the origin. `maps` comes from paintBook. The
 * group's `userData.dispose` frees its geometry and materials; the maps are the caller's.
 */
export const buildBook = (record, maps) => {
  const binding = modelBindingOf(record)
  const p = proportionsOf(record)
  const H = BOOK_HEIGHT
  const W = p.width * H
  const T = Math.max(p.thickness * H, 0.04)
  const group = new THREE.Group()
  group.name = record.id
  const owned = []
  const keep = (thing) => { owned.push(thing); return thing }
  const matte = (options) => keep(new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, ...options }))
  const stock = matte({ color: new THREE.Color(record.stock ?? '#e9e4d8') })
  const inside = matte({ color: new THREE.Color(record.stock ?? '#e9e4d8').multiplyScalar(0.96) })
  const front = matte({ map: maps.front })
  const back = matte({ map: maps.back })
  const spine = matte({ map: maps.spine })
  const foreEdge = matte({ map: maps.foreEdge })
  const headEdge = matte({ map: maps.headEdge })
  const paper = matte({ color: new THREE.Color(record.pages ?? '#f1ece0') })

  // BoxGeometry's faces, in its order: +x, −x, +y, −y, +z, −z.
  const box = (w, h, d, materials, [x, y, z]) => {
    const mesh = new THREE.Mesh(keep(new THREE.BoxGeometry(w, h, d)), materials)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    group.add(mesh)
    return mesh
  }

  if (binding === 'hardcover') {
    // Boards a little larger than the leaves (the squares) over a stiff spine.
    const b = Math.max(H * 0.012, 0.08)
    const s = H * 0.014
    box(W, H, b, [stock, stock, stock, stock, front, inside], [0, 0, T / 2 - b / 2])
    box(W, H, b, [stock, stock, stock, stock, inside, back], [0, 0, -T / 2 + b / 2])
    box(b, H, T, [inside, spine, stock, stock, stock, stock], [-W / 2 - b / 2, 0, 0])
    const pw = W - s
    box(pw, H - 2 * s, T - 2 * b, [foreEdge, paper, headEdge, headEdge, paper, paper], [-W / 2 + pw / 2, 0, 0])
  } else {
    // A card cover round the leaves: a paperback's glued to a square spine, a stapled booklet's
    // folded and stitched through the fold.
    const c = binding === 'stapled' ? Math.max(T * 0.08, 0.01) : Math.max(T * 0.035, 0.014)
    const inset = binding === 'stapled' ? 0.015 : 0.03
    box(W, H, c, [stock, stock, stock, stock, front, inside], [0, 0, T / 2 - c / 2])
    box(W, H, c, [stock, stock, stock, stock, inside, back], [0, 0, -T / 2 + c / 2])
    box(c, H, T, [inside, spine, stock, stock, stock, stock], [-W / 2 - c / 2, 0, 0])
    const pw = W - inset
    box(pw, H - 2 * inset, Math.max(T - 2 * c, 0.005), [foreEdge, paper, headEdge, headEdge, paper, paper], [-W / 2 + pw / 2, 0, 0])
    if (binding === 'stapled') {
      const metal = keep(new THREE.MeshStandardMaterial({ color: '#b9bcbf', roughness: 0.35, metalness: 0.9 }))
      const staple = keep(new THREE.BoxGeometry(0.012, H * 0.07, Math.min(T * 0.35, 0.05)))
      for (const y of [-H * 0.27, H * 0.27]) {
        const mesh = new THREE.Mesh(staple, metal)
        mesh.position.set(-W / 2 - c - 0.004, y, 0)
        group.add(mesh)
      }
    }
  }

  // Centre the whole book, spine included, on the origin, so it turns about its own middle.
  const bounds = new THREE.Box3().setFromObject(group)
  const centre = bounds.getCenter(new THREE.Vector3())
  for (const child of group.children) child.position.sub(centre)
  const size = bounds.getSize(new THREE.Vector3())
  group.userData = {
    size,
    binding,
    dispose: () => owned.forEach((thing) => thing.dispose())
  }
  return group
}
