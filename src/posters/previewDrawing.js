// Open on a lightweight image in the drawing's coordinates and fetch the vector for zoom and export.
export const previewDrawing = ({ drawingUrl, previewUrl, title, view, background = '#ffffff' }) => {
  const { x, y, w, h } = view
  const frame = `x="${x}" y="${y}" width="${w}" height="${h}"`
  const svgRaw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}">`
    + `<title>${title} (preview while the drawing loads)</title>`
    + `<rect id="paper" ${frame} fill="${background}"/>`
    + `<image href="${previewUrl}" ${frame} preserveAspectRatio="none"/>`
    + '</svg>'

  let drawing
  const upgrade = () => {
    drawing ??= fetch(drawingUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`${title}: ${response.status} fetching the drawing`)
        return response.text()
      })
      .catch((error) => {
        drawing = undefined
        throw error
      })
    return drawing
  }

  return () => {
    upgrade().catch(() => {})
    return { svgRaw, upgrade }
  }
}
