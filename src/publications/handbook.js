// One assembly for the browser and the offline exporter. Each face stays a separately
// editable group. The paper underneath prevents hairlines at fractional fold positions.
export const BINDING_ORDER = ['back', 'spine', 'front']
export const HANDBOOK_SERIES = 'bc-provincial-museum-handbooks'

export const canUnfold = (record, surfaces = record.surfaces) =>
  record.series?.id === HANDBOOK_SERIES && Boolean(record.artworkCode) && BINDING_ORDER.every(name => {
    const part = surfaces?.[name]
    return part?.file?.endsWith('.svg') && part.file === record.surfaces[name]?.file &&
      !part.variantId && !part.crop && part.orientation !== 'horizontal' &&
      ['reconstruction', 'inferred'].includes(part.evidence)
  })

export const inferredParts = (surfaces) => ['spine', 'back'].filter(name => surfaces[name]?.evidence === 'inferred')

export const handbookFile = (record, name) => {
  const inferred = name === 'binding' ? inferredParts(record.surfaces).length > 0 : record.surfaces[name].evidence === 'inferred'
  return [record.artworkCode, record.id.replace(/^museum-handbook-\d+-/, ''), name, inferred && 'inferred']
    .filter(Boolean).join('-') + '.svg'
}

const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export const unfoldHandbook = (record, artwork) => {
  if (!canUnfold(record)) throw Error('A full cover needs three matching handbook drawings')
  let x = 0
  const groups = BINDING_ORDER.map(name => {
    const svg = artwork[name]?.trim()
    const root = svg?.match(/^<svg [^>]*viewBox="0 0 ([\d.]+) 1400"[^>]*>/)
    const width = Number(root?.[1])
    const expected = name === 'spine' ? 1400 * record.size.thickness / record.size.height : 1000
    if (!root || !svg.endsWith('</svg>') || !(width > 0) || Math.abs(width - expected) > 0.002) {
      throw Error('Unexpected drawing size for ' + record.artworkCode + ' ' + name)
    }
    const contents = svg.slice(root[0].length, -6).trim()
      .replaceAll(' id="', ' id="' + name + '-')
      .replaceAll('url(#', 'url(#' + name + '-')
    const group = '<defs><clipPath id="trim-' + name + '"><path d="M0 0H' + width + 'V1400H0Z"/></clipPath></defs>\n' +
      '<g id="' + name + '" transform="translate(' + x + ' 0)" clip-path="url(#trim-' + name + ')">\n' + contents + '\n</g>'
    x = Number((x + width).toFixed(6))
    return group
  })
  const guesses = inferredParts(record.surfaces)
  const title = [record.artworkCode, record.title, record.edition, 'Full cover'].filter(Boolean).join(' · ')
  const description = BINDING_ORDER.map(name => {
    const { evidence, note, modelCode } = record.surfaces[name]
    return name[0].toUpperCase() + name.slice(1) + ' (' + evidence + '). ' + (note ?? '') + (modelCode ? ' Model ' + modelCode + '.' : '')
  })
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + x + '" height="1400" viewBox="0 0 ' + x + ' 1400" role="img" aria-labelledby="title description">',
    '<title id="title">' + escapeXml(title) + (guesses.length ? ' · Inferred ' + guesses.join(' and ') : '') + '</title>',
    '<desc id="description">Back, spine and front from left to right. ' + escapeXml(description.join(' ')) + '</desc>',
    '<path id="binding-stock" d="M0 0H' + x + 'V1400H0Z" fill="' + record.stock + '"/>',
    ...groups,
    '</svg>\n'
  ].join('\n')
}
