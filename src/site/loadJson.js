const BASE = import.meta.env?.BASE_URL ?? '/'
const loaded = new Map()

/** A gzipped file, decompressed here; or plain JSON, if the server already undid the gzip. */
export const loadJson = (path, { reload = false } = {}) => {
  if (reload) loaded.delete(path)
  if (!loaded.has(path)) {
    const request = fetch(`${BASE}${path}`, { headers: { Accept: 'application/json' }, ...(reload ? { cache: 'reload' } : {}) }).then(async (response) => {
      if (!response.ok) throw new Error(`${response.status}`)
      const bytes = new Uint8Array(await response.arrayBuffer())
      if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
        return JSON.parse(await new Response(stream).text())
      }
      return JSON.parse(new TextDecoder().decode(bytes))
    }).catch((error) => { if (loaded.get(path) === request) loaded.delete(path); throw error })
    loaded.set(path, request)
  }
  return loaded.get(path)
}
