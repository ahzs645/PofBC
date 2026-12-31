import { grantsFor } from '../grants/recipients.js'
import { treatyAct } from '../laws/recordLinks.js'
import { datesInText, formatDate } from '../site/dates.js'
import { useEffect, useState } from 'react'
import { ArtworkComparison } from '../site/ArtworkComparison.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink, SourceList } from '../site/SourceList.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { assetUrl } from '../site/assetUrl.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { artworkLinks, logoVariant, versionName } from './logoVariants.js'
import './nations.css'
import {
  ACKNOWLEDGEMENT_KINDS, ACKNOWLEDGEMENT_TOOL, FEDERAL_LISTING, LOGO_STATUS_NOTES, NATIONS_NOTICE, NATIONS_RESEARCHED, NATION_COUNCILS,
  NATION_COUNTS, NATION_LANGUAGES, NATION_SHOW_OPTIONS, NATION_SORT_OPTIONS,
  nationById, nationDesigns, nationPreview, nationMembers, nationOtherNames, nationPlace, nationSources, primaryNationLogo, searchNations
} from './nations.js'

const DESCRIPTION = 'First Nations in British Columbia, with their names, languages, published artwork and provisional vector reconstructions.'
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

// Keep the ground chosen for each design, including white lettering in a reverse version.
const Logo = ({ nation, className = '' }) => {
  const logo = primaryNationLogo(nation)
  const drawing = logo?.reconstruction
  return <div className={`nations__logo ${className}`} data-ground={logo?.ground} data-empty={logo ? undefined : ''}>
    {logo ? <img src={assetUrl(nationPreview(logo))} alt={logo.label} loading="lazy" /> : <span>Artwork not yet collected</span>}
    {drawing && <span className="nations__drawing-label">Reconstruction</span>}
  </div>
}

const NationCard = ({ nation, place }) => <SiteLink className="nations__card" to={nationPlace(nation, preserved(place))}>
  <Logo nation={nation} />
  <div className="nations__card-copy">
    <h3>{nation.name}</h3>
    {nation.languages.length > 0 && <p>{nation.languageGroups.join(' · ')}</p>}
  </div>
</SiteLink>

const sourceBadge = logo => `${logo.isVector ? 'Source vector' : 'Published image'} · ${logo.format.toUpperCase()}${logo.width ? ` · ${logo.width} × ${logo.height}` : ''}`
const SourceFile = ({ logo }) => <>
  {logo.notes && <p className="nations__muted">{datesInText(logo.notes)}</p>}
  <p className="nations__muted">Seen {formatDate(logo.observedDate)} · {logo.publisher}</p>
  <div className="nations__artwork-links">
    <a href={assetUrl(logo.file)} download>Download {logo.extraction ? (logo.isVector ? 'source vector' : 'extracted image') : 'original'} ({logo.format.toUpperCase()})</a>
    <ExternalLink href={logo.sourcePage}>Official source</ExternalLink>
    {logo.extraction?.method === 'pdf' && <ExternalLink href={logo.sourceUrl}>PDF, page 1</ExternalLink>}
  </div>
</>

const LogoArtwork = ({ logo, nation }) => {
  const drawing = logo.reconstruction
  const smaller = nation.logos.find(item => item.id === logo.sameDesignAs)
  const related = artworkLinks(nation, logo)
  const variant = nation.logos.length > 1 && logoVariant(nation, logo)
  const linkTo = other => <a key={other.id} href={'#logo-' + other.id}>{versionName(nation, other)}</a>
  const crop = drawing?.crop && { rect: drawing.crop, width: logo.width, height: logo.height }
  return <figure id={'logo-' + logo.id} className="nations__artwork">
    {drawing || logo.comparisonFrame
      ? <ArtworkComparison source title={logo.label} drawing={assetUrl(drawing?.file ?? logo.file)}
        reference={assetUrl(drawing ? logo.file : smaller.file)} reverse={logo.ground === 'dark'} crop={crop} frame={logo.comparisonFrame} />
      : <div className="nations__artwork-image" data-ground={logo.ground}><img src={assetUrl(logo.previewFile)} alt={logo.label} loading="lazy" /></div>}
    <figcaption>
      <div className="nations__artwork-meta">
        <strong>{logo.label}{variant && ' · ' + variant}</strong>
        {drawing && <span className="nations__badge">Preliminary reconstruction · SVG{drawing.attention && ' · Needs closer review'}</span>}
        <span className="nations__badge">{sourceBadge(logo)}</span>
      </div>
      {drawing && <>
        <p>{datesInText(drawing.note)}</p>
        <div className="nations__artwork-links">
          <a href={assetUrl(drawing.file)} download>Download reconstruction (SVG)</a>
        </div>
      </>}
      {related.sources.length > 0 && <div className="nations__artwork-links">
        <span>Uses artwork from</span>{related.sources.map(linkTo)}
      </div>}
      {related.uses.length > 0 && <div className="nations__artwork-links">
        <span>Artwork also used in</span>{related.uses.map(linkTo)}
      </div>}
      <SourceFile logo={logo} />
      {smaller && <Disclosure className="nations__other-source" summary={`Same design · ${sourceBadge(smaller)}`}>
        <div className="nations__artwork-image" data-ground={smaller.ground}><img src={assetUrl(smaller.previewFile)} alt={smaller.label} loading="lazy" /></div>
        <SourceFile logo={smaller} />
      </Disclosure>}
    </figcaption>
  </figure>
}

const Logos = ({ nation }) => <section className="nations__section" id="nation-logos" aria-labelledby="nation-logos-title">
  <div className="nations__section-heading"><h3 id="nation-logos-title">Artwork</h3></div>
  {nation.logos.length
    ? <>
      {nation.logoUse && <p className="nations__notice"><ExternalLink href={nation.logoUse.url}>{nation.logoUse.title}</ExternalLink></p>}
      <div className="nations__artworks">{nationDesigns(nation).map(logo => <LogoArtwork key={logo.id} logo={logo} nation={nation} />)}</div>
      <p className="nations__notice">{NATIONS_NOTICE}</p>
    </>
    : <div className="nations__empty">
      {nation.artworkResearch?.status === 'located' && <strong>Source located · file pending</strong>}
      <p>{nation.artworkResearch?.note ?? [LOGO_STATUS_NOTES[nation.logoStatus], nation.logoNote].filter(Boolean).join(' ')}</p>
    </div>}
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
      {grantsFor('nation:' + nation.id) && <SiteLink to={grantsFor('nation:' + nation.id)}>Federal grants under this name →</SiteLink>}
    </div>
  </div><Logo nation={nation} className="nations__hero-logo" /></header>
  <nav className="nations__section-nav" aria-label="Nation sections">
    <a href="#nation-logos">Artwork</a><a href="#nation-about">About</a>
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
      <DirectoryFilter label="Artwork" value={place.show} onChange={(show) => changeFilters({ show })}>
        {NATION_SHOW_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </DirectoryFilter>
      {/* With only logos, or only Nations without one, both orders are the same. */}
      <DirectoryFilter label="Sort" value={place.sort} disabled={place.show !== 'all'} onChange={(sort) => changeFilters({ sort })}>
        {NATION_SORT_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </DirectoryFilter>
    </DirectoryTools>
    <DirectoryStatus count={`${plural(results.length, 'record')}${place.query ? ` matching “${place.query}”` : ''}${logosFirst ? ` · ${withLogo} with artwork, shown first` : ''}`}
      onClear={filtered && (() => changeFilters({ query: '', language: '', council: '', show: 'all' }))}>
      <time dateTime={NATIONS_RESEARCHED}>Checked {formatDate(NATIONS_RESEARCHED)}</time>
    </DirectoryStatus>
    <p className="nations__key">Source vectors appear first. Where only an image is available, you can compare the provisional drawing with the original. {NATION_COUNTS.vectors} Nations have source vectors. {NATION_COUNTS.drawings} drawings are available for comparison.</p>
    <h2 className="visually-hidden">First Nations</h2>
    <div className="nations__grid" ref={page.list}>{page.shown.map((nation) => <NationCard key={nation.id} nation={nation} place={place} />)}</div>
    <ShowMore page={page} noun="Nations" />
    {!results.length && <div className="nations__empty"><h3>No matching First Nations</h3><p>Try another spelling, a former name or a language. Accents and apostrophes can be left out.</p></div>}
    <footer className="nations__about">
      <p className="nations__muted">The {NATION_COUNTS.nations} records include the First Nations listed in British Columbia, six with offices in Yukon or the Northwest Territories, and the Haida and Nisg̱a’a national governments. {NATION_COUNTS.withLogos} have artwork collected from the Nation’s own site. {NATIONS_NOTICE}</p>
      <div className="nations__about-links">
        <ExternalLink href={FEDERAL_LISTING.url}>Federal First Nations listing</ExternalLink>
        <ExternalLink href={ACKNOWLEDGEMENT_TOOL.url}>Land acknowledgement research</ExternalLink>
        <a href={assetUrl('first-nations/catalogue.json')} download>Download the sourced catalogue</a>
      </div>
    </footer>
  </div>
}
