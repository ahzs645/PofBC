/** Identification cards used to have their own Objects view. */
export function movedIdentificationUrl(href) {
  const url = new URL(href)
  const params = url.searchParams
  if (params.get('view') !== 'identification') return null
  const id = params.get('identification')
  params.set('view', 'cards')
  params.delete('identification')
  if (id) params.set('card', id)
  else params.delete('mode')
  return url
}
