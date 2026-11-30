import { readPack } from 'brandkit/pack'
import { loadBrandFonts } from 'brandkit/fonts'
import { guideBrand } from './guideTools.js'

const loaded = new Map()

/** Loads on demand. Failed requests leave the cache so Retry can fetch again. */
export const loadGuidePack = (id) => {
  if (loaded.has(id)) return loaded.get(id)
  const source = guideBrand(id)
  if (!source) return Promise.reject(new Error('Choose one of the available historical brand packs.'))
  const request = (async () => {
    const response = await fetch(source.packUrl, { credentials: 'omit' })
    if (!response.ok) throw new Error(`The ${source.label} pack could not be loaded (${response.status}).`)
    const { brand, files } = readPack(new Uint8Array(await response.arrayBuffer()))
    if (brand.id !== source.id) throw new Error(`The downloaded pack identifies itself as ${brand.id}, not ${source.id}.`)
    const fonts = await loadBrandFonts(brand, async (path) => {
      const bytes = files.get(path)
      if (!bytes) throw new Error(`The pack is missing ${path}.`)
      return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
    })
    if (fonts.failures?.length) throw new Error(`The pack's fonts could not be loaded: ${fonts.failures.map(({ key }) => key).join(', ')}.`)
    return { brand, fonts }
  })().catch((error) => { loaded.delete(id); throw error })
  loaded.set(id, request)
  return request
}
