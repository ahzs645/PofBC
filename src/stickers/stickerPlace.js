const movedDecals = new Set(['go-bc-ferries', 'queen-of-sidney'])

/** The two ferry decals used to open from the Posters shelf. */
export function movedStickerPlace({ view, poster, ...params }) {
  if (view !== 'posters' || !movedDecals.has(poster)) return null
  return { view: 'stickers', ...params, sticker: poster }
}

export function movedStickerUrl(href) {
  const url = new URL(href)
  const dest = movedStickerPlace(Object.fromEntries(url.searchParams))
  if (!dest) return null
  url.searchParams.delete('poster')
  for (const [key, value] of Object.entries(dest)) url.searchParams.set(key, value)
  return url
}
