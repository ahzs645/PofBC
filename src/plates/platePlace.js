/** The 3D view's materials: as the plate was made, or what it would be in another. */
export const MODEL_MATERIALS = ['made', 'leather', 'porcelain', 'pressed']

/** What a pressed plate's letter dies pushed it into, when not as it was made. */
export const MODEL_PRESSES = ['steel', 'rubber']

/** URL state for the host catalogue. Definitions and specimen parts remain in PlateForge. */
export const readPlatePlace = (search, { families, formats, subtypesForFamily, span, decals = [] }) => {
  const params = new URLSearchParams(search)
  const family = families.some(item => item.id === params.get('family')) ? params.get('family') : null
  const subtype = subtypesForFamily(family || undefined).some(item => item.id === params.get('subtype')) ? params.get('subtype') : null
  const format = formats.find(item => item.id === params.get('plate'))
  const specimen = format?.specimens?.some(item => item.id === params.get('specimen')) ? params.get('specimen') : null
  const rawYear = Number(params.get('year'))
  const year = Number.isInteger(rawYear) && rawYear >= span[0] && rawYear <= span[1] ? rawYear : null
  const decade = Number(params.get('decade'))
  const byDecade = year === null && Number.isInteger(decade) && decade % 10 === 0 && decade + 9 >= span[0] && decade <= span[1]
  const model = format && MODEL_MATERIALS.includes(params.get('model')) ? params.get('model') : null
  // The dies are only modelled; the totem of a 1952–54 plate is drawn alone too.
  const shows = params.get('show') === 'dies' ? model : params.get('show') === 'totem' ? format : null
  // `section=decals` is the list of renewal decals and `decal` one of them; beside a plate, the decal it opens wearing.
  const section = !format && params.get('section') === 'decals' ? 'decals' : null
  const decal = (format || section) && decals.some(item => item.id === params.get('decal')) ? params.get('decal') : null
  return {family, subtype, plate: format?.id ?? null, specimen,
    year, ...(byDecade ? { decade } : {}), ...(model ? { model } : {}),
    ...(model && MODEL_PRESSES.includes(params.get('press')) ? { press: params.get('press') } : {}), ...(shows ? { show: params.get('show') } : {}),
    ...(section ? { section } : {}), ...(decal ? { decal } : {}) }
}

export const plateUrl = (base, {family, subtype, plate, specimen, year, decade, model, press, show, section, decal}) => {
  const url = new URL(base)
  url.searchParams.set('view', 'plates')
  for (const [key, value] of Object.entries({family, subtype, plate, specimen: plate ? specimen : null, model: plate ? model : null, press: plate && model ? press : null, show: plate && (model || show === 'totem') ? show : null, year, decade: year == null ? decade : null, section: plate ? null : section, decal: plate || section ? decal : null})) {
    if (value !== null && value !== undefined && value !== '') url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  return url
}
