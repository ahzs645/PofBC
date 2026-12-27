// The look-up lists that need every law's connections: forms, section headings, full text, organizations,
// ministries, and laws by what they mention or how they changed.
import { useDeferredValue, useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { DirectoryFilter, DirectoryStatus, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { usePageTitle } from '../site/pageTitle.js'
import { formatDate } from '../site/dates.js'
import { Legal, useAsset } from './LawParts.jsx'
import { LawHeading } from './LawPieces.jsx'
import { LawTools } from './LawTools.jsx'
import { topicChoice } from './discover.js'
import { codeMatches, codeNumber } from './criminalCode.js'
import { assignments, indexHeadings, lawAsset, normalize } from './laws.js'
import { displayTitle, findDocuments, recordKind, retired, visibleHeadings } from './directory.js'
import { searchHeadings, subsectionQuery } from './headings.js'
import { findForms } from './forms.js'
import { searchOrganizations } from './organizationSearch.js'
import { OrganizationList } from './OrganizationResults.jsx'
import { useFullText } from './useFullText.js'
import { count } from './lawIndex.js'
import { lawLink, portfolioLink, portfolios } from './links.js'

const kinds = [['History', 'Changed laws'], ['Federal', 'Laws that name a federal Act'], ['Constitution', 'Laws that name the Constitution'],
  ['Organizations', 'Organizations named in law'], ['Records', 'Laws linked to other records'], ['Portfolio', 'Acts with a ministry']]
const assignedOn = formatDate('2026-11-20')
const portfoliosByName = [...portfolios].sort((a, b) => a.title.localeCompare(b.title)).map(item => ({
  ...item, rows: assignments.filter(row => item === row.portfolio)
}))

/** The part of a law a list is about. */
export function resultTarget(law, kind, text) {
  if (kind === 'History' && ((!law.count && !law.supplements) || retired(law))) return lawLink(law.key, null, { lawTab: 'sections' })
  if (kind === 'Records') return lawLink(law.key, null, { lawTab: 'records' })
  if (kind === 'Portfolio') return lawLink(law.key, null, { lawTab: 'administration' })
  const target = topicChoice(law.key, text)
  if (kind === 'Federal' && target?.lawMatch === 'text') return target
  return lawLink(law.key, null, { lawTab: 'references' })
}

export const FormRow = ({ form }) => <li><SiteLink to={form.to}><strong>{form.heading}</strong><span>{form.label}</span></SiteLink></li>
export const SectionRow = ({ result, subsection = null }) => <li><SiteLink to={lawLink(result.key, result.site, {
  lawTab: 'sections', lawSection: subsection, lawCode: result.lawCode
})}>
  <strong>{result.heading || displayTitle(result.law)}</strong>
  <span>{result.heading && displayTitle(result.law) + ' · '}{result.label}</span>
</SiteLink></li>

function WordingResults({ search, page, clear, change }) {
  const { query, enough, done, total, failed, searching, retry, rows } = search
  const size = new Set(rows.map(r => r.key)).size
  const description = !enough ? 'Type at least two characters' :
    searching ? 'Searching the full text…' + (total ? ' ' + Math.floor(100 * done / total) + '%' : '') :
      (failed ? 'Partial results · ' : '') + count(rows.length, 'section') + ' in ' + count(size, 'law')
  return <>
    <DirectoryStatus count={description} onClear={query ? clear : undefined} />
    <section className="law-shelf">
      {!enough ? <div className="law-empty">
        <h2>Find a phrase in a law</h2>
        <p>Search the wording of available sections, schedules and tables.</p>
        <div className="law-row">{['wildlife tree', 'snowflake', 'strata fees'].map(term =>
          <button key={term} type="button" onClick={() => change(term)}>{term}</button>)}</div>
      </div> : <>
        {failed > 0 && !searching && <p className="law-loading" role="alert">
          Some laws couldn’t be searched. <button type="button" onClick={retry}>Try again</button>
        </p>}
        {searching && !rows.length && <p className="law-note">Looking for “{query}” in the available sections…</p>}
        {!searching && !rows.length && !failed && <div className="law-empty">
          <h2>No matching passages</h2><p>Try a shorter phrase or a different spelling.</p>
        </div>}
        <ul className="law-list law-results law-excerpts" ref={page.list}>
          {page.shown.map(({ law, key, site, label, heading, match }) =>
            <li key={key + '/' + site}><SiteLink to={lawLink(key, site, { lawTab: 'sections', lawSection: query, lawMatch: 'text' })}>
              <strong>{displayTitle(law)}</strong>
              <span>{label}{heading && !label.includes(heading) && ' · ' + heading}</span>
              <p>{match[0]}<mark>{match[1]}</mark>{match[2]}</p>
            </SiteLink></li>)}
        </ul>
        <ShowMore page={page} noun="sections" />
      </>}
    </section>
  </>
}

const Empty = ({ children }) => <div className="law-empty"><h2>No matches</h2>{children}</div>

export function Library() {
  const [query, setQuery] = useAddressText('lawQuery')
  const [scope] = useAddressText('lawScope')
  const [type, setKind] = useAddressText('lawKind')
  const ministries = scope === 'ministries'
  const inSections = !ministries && (scope === 'sections' || type === 'Headings')
  const kind = !ministries && !inSections && kinds.some(([id]) => id === type) ? type : 'All'
  const term = useDeferredValue(query.trim())
  const full = inSections && type === 'Text'
  const formMode = inSections && type === 'Forms'
  const byOrganization = kind === 'Organizations'
  const passages = useFullText(full ? term : '')
  const code = !byOrganization && !full && !formMode && !ministries && codeNumber(term)
  const forms = useMemo(() => inSections && !full ? findForms(term, formMode) : null, [inSections, full, formMode, term])
  const headings = !forms && (Boolean(code) || (inSections && !full))
  const subsection = headings && !code ? subsectionQuery(term) : null
  const lookup = useAsset(headings && !code ? lawAsset('reading-headings.json.gz') : null)
  const index = useMemo(() => lookup.data && headings ? indexHeadings(visibleHeadings(lookup.data.headings), lookup.data.numbered) : [], [lookup.data, headings])
  const results = useMemo(() => {
    if (full) return passages.rows
    if (byOrganization) return searchOrganizations(term)
    if (forms) return forms
    if (code) return codeMatches(code, kind)
    if (headings) return searchHeadings(index, term)
    if (ministries) {
      const text = normalize(term)
      return portfoliosByName.filter(p => normalize([p.title, p.former, p.code, ...p.rows.map(r => r.title)].join(' ')).includes(text))
    }
    return findDocuments(term, kind)
  }, [code, forms, headings, ministries, index, term, kind, full, passages.rows, byOrganization])
  const page = useShowMore(results)
  const change = next => { page.reset(); setQuery(next) }
  const filter = next => { page.reset(); setKind(next === 'All' ? '' : next) }
  const clear = query ? () => change('') : undefined
  const title = ministries ? 'Acts by ministry' : full ? 'Full text' : formMode ? 'Forms' : inSections ? 'Section headings' : kinds.find(([id]) => id === kind)[1]
  usePageTitle(title)
  const label = full ? 'Search for a word or phrase' : formMode ? 'Search form names and numbers' : inSections ? 'Search section headings'
    : ministries ? 'Search ministries or Acts' : byOrganization ? 'Organization or initials' : 'Search by title or number'
  const waiting = headings && !code && !lookup.data
  const hasGroupNotice = forms && results.some(row => row.groupNotice)
  const description = hasGroupNotice ? [results.length > 1 && count(results.length - 1, 'form'), '1 repeal notice']
    : forms ? [count(results.length, 'form')]
      : code ? ['Criminal Code s. ' + code, count(results.length, 'BC section')]
        : headings ? [waiting ? (lookup.failed ? 'Sections unavailable' : 'Opening sections…') : count(results.length, 'section')]
          : ministries ? [count(results.length, 'portfolio'), assignedOn] : [count(results.length, byOrganization ? 'organization' : 'law')]
  return <>
    <LawTools tab="look" label={label} placeholder={formMode ? 'Form name or number' : label} value={query} onChange={change}>
      {inSections && <DirectoryFilter label="Search in" value={full ? 'Text' : formMode ? 'Forms' : 'All'} onChange={filter}>
        <option value="All">Headings</option>
        <option value="Forms">Forms</option>
        <option value="Text">Full text</option>
      </DirectoryFilter>}
      {!inSections && !ministries && <DirectoryFilter label="Show" value={kind} onChange={filter}>
        {kinds.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </DirectoryFilter>}
    </LawTools>
    <div className="law-list-title"><LawHeading>{title}</LawHeading></div>
    {full ? <WordingResults search={passages} page={page} clear={() => change('')} change={change} /> : <>
      <DirectoryStatus count={description.filter(Boolean).join(' · ')} onClear={clear}>
        {inSections && !code && term.length > 1 && <button type="button" className="law-wording" onClick={() => filter('Text')}>Search full text</button>}
      </DirectoryStatus>
      {byOrganization ? <><OrganizationList page={page} /><ShowMore page={page} noun="organizations" /></> : <>
        {waiting && lookup.failed && <p className="law-shelf" role="alert">Couldn’t open the sections. <button type="button" onClick={lookup.retry}>Try again</button></p>}
        {!waiting && <section className="law-shelf">
          {ministries && <p className="law-note">Choose a ministry to see which Acts it looks after. Ministries can share responsibility for an Act.</p>}
          {code ? results.length > 0 && <p className="law-note">These BC sections mention this provision of the Criminal Code.</p>
            : kind === 'Federal' && <p className="law-note">Try “Criminal Code section 730”.</p>}
          {!results.length && <Empty>
            {forms ? <p>Try just the form number, such as “Form F102”, or search the full text.</p> : code ? <>
              <p>We couldn’t find a direct mention of this provision here.</p>
              <SiteLink to={{ view: 'laws', lawScope: 'laws', lawKind: 'Federal', lawQuery: 'C-46' }}>Browse BC laws that mention the Criminal Code</SiteLink>
            </> : <>
              <p>Try fewer words, or search every law.</p>
              <SiteLink to={{ view: 'laws', lawQuery: query }}>Search every law for “{term}”</SiteLink>
            </>}
          </Empty>}
          <ul className="law-list law-results" ref={page.list}>
            {page.shown.map((result, i) => {
              if (forms) return <FormRow key={i} form={result} />
              if (headings) return <SectionRow key={i} result={result} subsection={subsection} />
              if (ministries) return <li key={result.code}><SiteLink to={portfolioLink(result.code)}>
                <strong>{result.title}</strong><span>{count(result.rows.length, 'assignment')}</span>
              </SiteLink></li>
              return <li key={result.key}><SiteLink to={resultTarget(result, kind, term)}>
                <strong>{result.title}</strong><span>{recordKind(result)}</span>
              </SiteLink></li>
            })}
          </ul>
          <ShowMore page={page} noun={forms ? 'forms' : headings ? 'sections' : ministries ? 'ministries' : 'laws'} />
        </section>}
      </>}
    </>}
    <Legal />
  </>
}
