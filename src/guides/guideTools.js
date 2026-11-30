// Book URLs keep the manual library's existing `guide` / `page` parameters. These additional
// keys open a shared Brandkit tool with that source context.
export const GUIDE_BRANDS = [
  {
    id: 'bc-province-1977', label: 'Province of British Columbia, 1977',
    packUrl: 'https://projects.ahmadjalil.com/builds/configs/brandkit/bc-province-1977.zip',
    books: ['general', 'reproduction', 'sign', 'vehicle', 'policy-1982']
  },
  {
    id: 'bc-hydro-1983', label: 'BC Hydro, 1983',
    packUrl: 'https://projects.ahmadjalil.com/builds/configs/brandkit/bc-hydro-1983.zip',
    books: ['hydro']
  }
]

export const GUIDE_TOOL_PLACE_KEYS = ['guide-tool', 'guide-brand', 'guide-mode', 'connected']
export const guideBrandForBook = (bookId) => GUIDE_BRANDS.find((brand) => brand.books.includes(bookId)) ?? null
export const guideBrand = (id) => GUIDE_BRANDS.find((brand) => brand.id === id) ?? null

export const guideToolParams = ({ tool = 'builder', brandId, bookId, pageId, mode = 'adaptive', diagramId } = {}) => {
  const brand = guideBrand(brandId) ?? guideBrandForBook(bookId) ?? GUIDE_BRANDS[0]
  const book = brand.books.includes(bookId) ? bookId : undefined
  return {
    view: 'guides',
    'guide-tool': tool === 'connected' ? 'connected' : 'builder',
    'guide-brand': brand.id,
    ...(tool !== 'connected' && { 'guide-mode': ['adaptive', 'authored', 'manual'].includes(mode) ? mode : 'adaptive' }),
    ...(book && { guide: book, ...(pageId && { page: pageId }) }),
    ...(tool === 'connected' && diagramId && { connected: diagramId })
  }
}

export const readGuideTool = (search = globalThis.location?.search ?? '') => {
  const params = new URLSearchParams(search)
  const tool = params.get('guide-tool')
  if (!['builder', 'connected'].includes(tool)) return null
  const normalized = guideToolParams({
    tool, brandId: params.get('guide-brand'), bookId: params.get('guide'),
    pageId: params.get('page'), mode: params.get('guide-mode'), diagramId: params.get('connected')
  })
  return {
    tool: normalized['guide-tool'], brandId: normalized['guide-brand'],
    mode: normalized['guide-mode'], bookId: normalized.guide, pageId: normalized.page,
    diagramId: normalized.connected
  }
}

/** Return to the original page while removing the tool's own state. */
export const guideManualParams = ({ bookId, pageId } = {}) => ({
  view: 'guides', ...(bookId && { guide: bookId, ...(pageId && { page: pageId }) })
})
