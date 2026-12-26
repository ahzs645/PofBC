import { treatyAct } from '../laws/recordLinks.js'
import { datesInText, formatDate } from '../site/dates.js'
import { useEffect, useState } from 'react'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink, SourceList } from '../site/SourceList.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { assetUrl } from '../site/assetUrl.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import './nations.css'
import {
  ACKNOWLEDGEMENT_KINDS, ACKNOWLEDGEMENT_TOOL, FEDERAL_LISTING, LOGO_STATUS_NOTES, NATIONS_NOTICE, NATIONS_RESEARCHED, NATION_COUNCILS,
  NATION_COUNTS, NATION_LANGUAGES, NATION_SHOW_OPTIONS, NATION_SORT_OPTIONS,
  nationById, nationMembers, nationOtherNames, nationPlace, nationSources, primaryNationLogo, searchNations
} from './nations.js'

const DESCRIPTION = 'First Nations in British Columbia, with their names, languages and the logos they publish.'
const plural = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`

const readPlace = () => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  const known = (key, options, otherwise) => options.includes(params.get(key)) ? params.get(key) : otherwise
  return {
    nation: params.get('nation') ?? '', query: params.get('nation-query') ?? '',
    language: known('nation-language', NATION_LANGUAGES, ''), council: known('nation-council', NATION_COUNCILS, ''),
    show: known('nation-show', NATION_SHOW_OPTIONS.map(({ value }) => value), 'all'),
    sort: known('nation-sort', NATION_SORT_OPTIONS.map(({ value }) => value), 'logo')
  }
}
// The directory's filters travel with a Nation's address, so the way back keeps them.
const preserved = (place) => ({
  ...(place.query ? { 'nation-query': place.query } : {}), ...(place.language ? { 'nation-language': place.language } : {}),
  ...(place.council ? { 'nation-council': place.council } : {}),
  ...(place.show !== 'all' ? { 'nation-show': place.show } : {}), ...(place.sort !== 'logo' ? { 'nation-sort': place.sort } : {})
})

// A Nation's logo is always shown in the colours it was published in. Nothing is recoloured for the
// dark page, as the gallery does with other vectors: the logo stands on the ground it was drawn for.
const Logo = ({ nation, className = '' }) => {
  const logo = primaryNationLogo(nation)
  return <div className={`nations__logo ${className}`} data-ground={logo?.ground} data-empty={logo ? undefined : ''}>
    {logo ? <img src={assetUrl(logo.previewFile)} alt={logo.label} loading="lazy" /> : <span>Logo not yet collected</span>}
  </div>
}

const NationCard = ({ nation, place }) => <SiteLink className="nations__card" to={nationPlace(nation, preserved(place))}>
  <Logo nation={nation} />
  <div className="nations__card-copy">
    <h3>{nation.name}</h3>
    {nation.languages.length > 0 && <p>{nation.languageGroups.join(' · ')}</p>}
  </div>
</SiteLink>

const sourceBadge = (logo) => `${logo.isVector ? 'Source vector' : 'Published image'} · ${logo.format.toUpperCase()}${logo.width ? ` · ${logo.width} × ${logo.height}` : ''}`

const Logos = ({ nation }) => <section className="nations__section" id="nation-logos" aria-labelledby="nation-logos-title">
  <div className="nations__section-heading"><h3 id="nation-logos-title">Logos</h3></div>
  {nation.logos.length
    ? <>
      <div className="nations__artworks">{nation.logos.map((logo) => <figure key={logo.id} className="nations__artwork">
        <div className="nations__artwork-image" data-ground={logo.ground}><img src={assetUrl(logo.previewFile)} alt={logo.label} loading="lazy" /></div>
        <figcaption>
          <div className="nations__artwork-meta"><strong>{logo.label}</strong><span className="nations__badge">{sourceBadge(logo)}</span></div>
          {logo.notes && <p className="nations__muted">{datesInText(logo.notes)}</p>}
          <p className="nations__muted">Seen {formatDate(logo.observedDate)} · published by {logo.publisher}</p>
          <div className="nations__artwork-links">
            <a href={assetUrl(logo.file)} download>Download {logo.format.toUpperCase()}</a>
            <ExternalLink href={logo.sourcePage}>Official source</ExternalLink>
          </div>
        </figcaption>
      </figure>)}</div>
      <p className="nations__notice">{NATIONS_NOTICE}</p>
    </>
    : <p className="nations__empty">{LOGO_STATUS_NOTES[nation.logoStatus]}{nation.logoNote ? ` ${nation.logoNote}` : ''}</p>}
</section>

const Fact = ({ label, children }) => <div><dt>{label}</dt><dd>{children}</dd></div>

const About = ({ nation }) => {
  const otherNames = nationOtherNames(nation)
  const parent = nation.partOf && nationById(nation.partOf)
  const members = nationMembers(nation)
  return <section className="nations__section" id="nation-about" aria-labelledby="nation-about-title">
    <div className="nations__section-heading"><h3 id="nation-about-title">About</h3></div>
    <dl className="nations__facts">
      {nation.languages.length > 0 && <Fact label={nation.languages.length > 1 ? 'Languages' : 'Language'}>{nation.languages.join('; ')}</Fact>}
      {otherNames.length > 0 && <Fact label="Also listed as">{otherNames.join('; ')}</Fact>}
      {parent && <Fact label="Part of"><SiteLink to={nationPlace(parent)}>{parent.name}</SiteLink></Fact>}
      {members.length > 0 && <Fact label="Village governments">{members.map((member, at) => <span key={member.id}>{at > 0 && '; '}<SiteLink to={nationPlace(member)}>{member.name}</SiteLink></span>)}</Fact>}
      {nation.treaty && <Fact label="Modern treaty">{nation.treaty.name}, in effect {formatDate(nation.treaty.effective)}</Fact>}
      {treatyAct(nation.id) && <Fact label="Provincial implementing Act">
        <SiteLink to={{ view: 'laws', law: treatyAct(nation.id), section: 'body:3' }}>Section 3 · Effect of the final agreement →</SiteLink>
      </Fact>}
      {nation.tribalCouncils.length > 0 && <Fact label="Tribal council, as listed federally">{nation.tribalCouncils.join('; ')}</Fact>}
      {nation.bandNumber && <Fact label="Federal band number">{nation.bandNumber}</Fact>}
      {nation.fireDepartments.length > 0 && <Fact label="Fire department">{nation.fireDepartments.map(({ id, name }, at) => <span key={id}>{at > 0 && '; '}<SiteLink to={{ view: 'fire-departments', fire: id }}>{name}</SiteLink></span>)}</Fact>}
    </dl>
  </section>
}

const Acknowledgement = ({ nation }) => nation.acknowledgement.length > 0 && <section className="nations__section" id="nation-acknowledgement" aria-labelledby="nation-acknowledgement-title">
  <div className="nations__section-heading"><h3 id="nation-acknowledgement-title">Acknowledgement</h3></div>
  {nation.acknowledgement.map(({ quote, url, kind }) => <figure key={quote} className="nations__quote">
    <blockquote cite={url}>“{quote}”</blockquote>
    <figcaption>{ACKNOWLEDGEMENT_KINDS[kind]} · <ExternalLink href={url}>{new URL(url).hostname.replace(/^www\./, '')}</ExternalLink></figcaption>
  </figure>)}
</section>

const NationDetail = ({ nation, place }) => <article className="nations__detail">
  <Breadcrumbs label="First Nations" steps={[{ label: 'All First Nations', to: nationPlace(null, preserved(place)) }, { label: nation.name }]} />
  <header className="nations__detail-head"><div>
    <h2>{nation.name}</h2>
    {nation.languages.length > 0 && <p className="nations__detail-subtitle">{nation.languageGroups.join(' · ')}</p>}
    <div className="nations__actions">
      {nation.website && <ExternalLink href={nation.website}>Official website</ExternalLink>}
    </div>
  </div><Logo nation={nation} className="nations__hero-logo" /></header>
  <nav className="nations__section-nav" aria-label="Nation sections">
    <a href="#nation-logos">Logos</a><a href="#nation-about">About</a>
    {nation.acknowledgement.length > 0 && <a href="#nation-acknowledgement">Acknowledgement</a>}
    <a href="#nation-sources">Sources</a>
  </nav>
  <Logos nation={nation} /><About nation={nation} /><Acknowledgement nation={nation} />
  <section className="nations__section" id="nation-sources" aria-labelledby="nation-sources-title">
    <div className="nations__section-heading"><h3 id="nation-sources-title">Sources</h3></div>
    <SourceList sources={nationSources(nation)} />
  </section>
</article>

export const FirstNationsView = () => {
  const [place, setPlace] = useState(readPlace)
  const selected = nationById(place.nation)
  useEffect(() => {
    const restore = () => setPlace(readPlace())
    globalThis.addEventListener('popstate', restore)
    return () => globalThis.removeEventListener('popstate', restore)
  }, [])
  usePageTitle(selected?.name ?? (place.nation && 'First Nation not found'), DESCRIPTION)
  const changeFilters = (patch) => {
    const next = { ...place, ...patch }; setPlace(next); page.reset()
    const url = new URL(globalThis.location.href); url.search = new URLSearchParams(nationPlace(null, preserved(next))).toString(); url.hash = ''
    writeHistory(url, { replace: true })
  }
  const results = searchNations(place)
  const page = useShowMore(results)
  if (place.nation && !selected) return <div className="nations"><RecordNotFound noun="First Nation"><SiteLink to={nationPlace()}>Browse all First Nations →</SiteLink></RecordNotFound></div>
  if (selected) return <div className="nations"><NationDetail nation={selected} place={place} /></div>
  const withLogo = results.filter(({ logos }) => logos.length).length
  const logosFirst = place.sort === 'logo' && withLogo > 0 && withLogo < results.length
  const filtered = Boolean(place.query || place.language || place.council || place.show !== 'all')
  return <div className="nations">
    <DirectoryTools label="Find First Nations">
      <DirectorySearch label="Search First Nations" value={place.query} placeholder="Name or language" onChange={(query) => changeFilters({ query })} />
      <DirectoryFilter label="Language" value={place.language} onChange={(language) => changeFilters({ language })}>
        <option value="">All languages</option>
        {NATION_LANGUAGES.map((language) => <option key={language} value={language}>{language}</option>)}
      </DirectoryFilter>
      <DirectoryFilter label="Tribal council" value={place.council} onChange={(council) => changeFilters({ council })}>
        <option value="">All</option>
        {NATION_COUNCILS.map((council) => <option key={council} value={council}>{council}</option>)}
      </DirectoryFilter>
      <DirectoryFilter label="Logo" value={place.show} onChange={(show) => changeFilters({ show })}>
        {NATION_SHOW_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </DirectoryFilter>
      {/* With only logos, or only Nations without one, both orders are the same. */}
      <DirectoryFilter label="Sort" value={place.sort} disabled={place.show !== 'all'} onChange={(sort) => changeFilters({ sort })}>
        {NATION_SORT_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </DirectoryFilter>
    </DirectoryTools>
    <DirectoryStatus count={`${plural(results.length, 'record')}${place.query ? ` matching “${place.query}”` : ''}${logosFirst ? ` · ${withLogo} with a logo, shown first` : ''}`}
      onClear={filtered && (() => changeFilters({ query: '', language: '', council: '', show: 'all' }))}>
      <time dateTime={NATIONS_RESEARCHED}>Checked {formatDate(NATIONS_RESEARCHED)}</time>
    </DirectoryStatus>
    <h2 className="visually-hidden">First Nations</h2>
    <div className="nations__grid" ref={page.list}>{page.shown.map((nation) => <NationCard key={nation.id} nation={nation} place={place} />)}</div>
    <ShowMore page={page} noun="Nations" />
    {!results.length && <div className="nations__empty"><h3>No matching First Nations</h3><p>Try another spelling, a former name or a language. Accents and apostrophes can be left out.</p></div>}
    <footer className="nations__about">
      <p className="nations__muted">{NATION_COUNTS.nations} records: the First Nations listed in British Columbia, six of them with offices in Yukon or the Northwest Territories, and the Haida and Nisg̱a’a national governments. {NATION_COUNTS.withLogos} have a logo collected from the Nation’s own site. {NATIONS_NOTICE}</p>
      <div className="nations__about-links">
        <ExternalLink href={FEDERAL_LISTING.url}>Federal First Nations listing</ExternalLink>
        <ExternalLink href={ACKNOWLEDGEMENT_TOOL.url}>Land acknowledgement research</ExternalLink>
        <a href={assetUrl('first-nations/catalogue.json')} download>Download the sourced catalogue</a>
      </div>
    </footer>
  </div>
}
