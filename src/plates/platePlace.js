/** The 3D view's materials: as the plate was made, or what it would be in another. */
export const MODEL_MATERIALS = ['made', 'leather', 'porcelain', 'pressed']

/** URL state for the host catalogue. Definitions and specimen parts remain in PlateForge. */
export const readPlatePlace = (search, { families, formats, subtypesForFamily, span }) => {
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
  return {family, subtype, plate: format?.id ?? null, specimen,
    year, ...(byDecade ? { decade } : {}), ...(model ? { model } : {}) }
}

export const plateUrl = (base, {family, subtype, plate, specimen, year, decade, model}) => {
  const url = new URL(base)
  url.searchParams.set('view', 'plates')
  for (const [key, value] of Object.entries({family, subtype, plate, specimen: plate ? specimen : null, model: plate ? model : null, year, decade: year == null ? decade : null})) {
    if (value !== null && value !== undefined && value !== '') url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  return url
}
