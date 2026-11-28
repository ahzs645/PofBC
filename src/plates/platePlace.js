/** URL state for the host catalogue. Definitions and specimen parts remain in PlateForge. */
export const readPlatePlace = (search, { families, formats, subtypesForFamily, span }) => {
  const params = new URLSearchParams(search)
  const family = families.some(item => item.id === params.get('family')) ? params.get('family') : null
  const subtype = subtypesForFamily(family || undefined).some(item => item.id === params.get('subtype')) ? params.get('subtype') : null
  const format = formats.find(item => item.id === params.get('plate'))
  const specimen = format?.specimens?.some(item => item.id === params.get('specimen')) ? params.get('specimen') : null
  const year = Number(params.get('year'))
  return {family, subtype, plate: format?.id ?? null, specimen,
    year: Number.isInteger(year) && year >= span[0] && year <= span[1] ? year : null}
}

export const plateUrl = (base, {family, subtype, plate, specimen, year}) => {
  const url = new URL(base)
  url.searchParams.set('view', 'plates')
  for (const [key, value] of Object.entries({family, subtype, plate, specimen: plate ? specimen : null, year})) {
    if (value !== null && value !== undefined && value !== '') url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  return url
}
