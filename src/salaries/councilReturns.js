import returns from './councilReturns.generated.json' with { type: 'json' }

export const councilReturns = (slug) => Object.hasOwn(returns, slug) ? returns[slug] : null

export const councilReturnLink = (slug, year) => councilReturns(slug)?.years.includes(year)
  ? { view: 'salaries', employer: slug, 'employer-year': year, show: 'people', 'employer-category': 'elected-officials' }
  : null

export const councilRatesLink = (slug, year) => councilReturns(slug)?.years.includes(year)
  ? { view: 'salaries', browse: 'council', 'council-municipality': returns[slug].council }
  : null
