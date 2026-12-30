// The typefaces some street-name signs are set in: free stand-ins for Helvetica, Times and others, from
// the sheetmetalsigns submodule and the local Gurmukhi face. (The road signs, and most street signs, are drawn as outlines and need
// none.) Each is fetched when a sign that uses it is drawn, and written into the files saved.

const FILES = import.meta.glob('../../vendor/sheetmetalsigns/fonts/{arimo,archivo-narrow,barlow,dinish,roboto-slab,tinos,overpass,noto-sans-coast}-*.woff2', { query: '?url', import: 'default', eager: true })
const LOCAL = import.meta.glob('./fonts/*.woff2', { query: '?url', import: 'default', eager: true })
const SONG = import.meta.glob('../../vendor/sheetmetalsigns/fonts/MetroSongTC-Medium.woff2', { query: '?url', import: 'default', eager: true })
const urlOf = ({ file }) => {
  const path = `../../vendor/sheetmetalsigns/fonts/${file}`
  return FILES[path] ?? SONG[path] ?? LOCAL[`./fonts/${file}`]
}

const asked = new Set()

/** Adds the faces to the page; the text is redrawn in each as it arrives. One that fails is asked for again. */
export const showFonts = (fonts) => {
  if (!globalThis.document?.fonts) return
  for (const font of fonts) {
    const url = urlOf(font)
    if (!url || asked.has(font.file)) continue
    asked.add(font.file)
    const face = new FontFace(font.family, `url("${url}")`, { weight: String(font.weight) })
    document.fonts.add(face)
    face.load().catch(() => { asked.delete(font.file); document.fonts.delete(face) })
  }
}

const base64 = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1))
  reader.onerror = () => reject(reader.error)
  reader.readAsDataURL(blob)
})

/** The drawing with its faces inside it, so it looks the same with none of them installed. */
export const embedFonts = async (svg, fonts) => {
  if (!fonts.length) return svg
  const faces = await Promise.all(fonts.map(async (font) => {
    const url = urlOf(font)
    const response = url && await fetch(url)
    if (!response?.ok) throw new Error('The sign’s lettering could not be fetched. Check the connection and try again.')
    return `@font-face{font-family:"${font.family}";font-weight:${font.weight};src:url(data:font/woff2;base64,${await base64(await response.blob())}) format("woff2")}`
  }))
  return svg.replace(/<svg\b[^>]*>/, (open) => `${open}<style>${faces.join('')}</style>`)
}
