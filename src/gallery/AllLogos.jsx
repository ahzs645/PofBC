// All logos: a card for every logo the site holds, whichever view holds it (logoIndex.js). Loaded only
// when it is opened, since it reads every directory's records.
import { useCallback, useMemo, useState } from 'react'
import { datesInText } from '../site/dates.js'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ForestLogo } from '../internal/ForestArtwork.jsx'
import { assetUrl } from './collectedCollections.js'
import { ModeSelect, Shelves, decadeShelf } from './GalleryModes.jsx'
import { LOGO_CATEGORIES, findLogoCards, heldLine } from './logoIndex.js'
import { MARK_ROLE_LABELS } from './markRoles.js'
import { logoScale, onPage, tileArt } from './tileArt.js'

const SORTS = [
  { value: 'organization', label: 'By category' },
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' }
]
const byDate = (direction) => (a, b) => (a.from === null) - (b.from === null) || direction * ((a.from ?? 0) - (b.from ?? 0))
const categories = new Map(LOGO_CATEGORIES.map((category) => [category.value, category]))

/** The logo as its own view draws it. A plate is the ground it was published for: a Nation's is never changed. */
const CardArt = ({ card, theme }) => {
  const { entry, art } = card
  if (entry) {
    return <span className="gallery__art" data-ground={onPage(entry, theme) ? 'page' : 'own'}
      // Built by this project's own renderers; every value is escaped where written.
      dangerouslySetInnerHTML={{ __html: tileArt(entry, theme) }} />
  }
  if (art.forest) return <span className="gallery__art gallery__art--forest" data-ground="page"><ForestLogo item={art.forest} name={card.label} decorative /></span>
  const name = theme === 'dark' ? 'dark' : 'light'
  return (
    <span className="gallery__art" data-ground="page" data-plate={art.plate}>
      <img className="gallery__directory-image" src={assetUrl(art.file(name))} alt="" loading="lazy"
        style={art.aspect ? { '--logo-scale': logoScale(art.aspect) } : undefined} />
    </span>
  )
}

/** What a card stands for: each version of the logo, and each place it is held, all a link away. */
const Held = ({ card }) => (
  <InfoDialog title={card.label} label={heldLine(card)} className="gallery__logo-held">
    {() => (
      <div className="gallery__logo-lists">
        {card.versions.length > 1 && (
          <section>
            <h3>Versions</h3>
            <ul>{card.versions.map(({ key, label, place }) => <li key={key}><SiteLink to={place}>{datesInText(label)}</SiteLink></li>)}</ul>
          </section>
        )}
        <section>
          <h3>Held in</h3>
          <ul>{card.places.map(({ label, kind, place }) => (
            <li key={JSON.stringify(place)}><SiteLink to={place}>{label}</SiteLink>{kind && ` · ${kind}`}</li>
          ))}</ul>
        </section>
      </div>
    )}
  </InfoDialog>
)

const LogoCard = ({ card, theme, onOpenMark }) => {
  const { entry, label, owner } = card
  const body = <>
    <CardArt card={card} theme={theme} />
    {owner !== label && <span className="gallery__owner">{owner}</span>}
    <span className="gallery__label">{label}</span>
    <span className="gallery__note">{datesInText(card.years)}</span>
    {entry?.markRole && <span className="gallery__chips"><span className="gallery__chip">{MARK_ROLE_LABELS[entry.markRole]}</span></span>}
  </>
  const name = `Open ${label}${owner !== label ? `, ${owner}` : ''}`
  return (
    <div className="gallery__pick gallery__pick--tile gallery__logo-card" data-nation={card.nation ? '' : undefined}>
      {/* A mark remade in the current identity opens in the generator, which has no address of its own. */}
      {entry?.kind === 'current'
        ? <button type="button" className="gallery__logo-link" aria-label={name} onClick={() => onOpenMark(card.collection.id, entry)}>{body}</button>
        : <SiteLink to={card.place} className="gallery__logo-link" aria-label={name} onClick={(event) => {
          // Within the gallery its own way there keeps this page's place for the way back.
          if (!entry || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          onOpenMark(card.collection.id, entry)
        }}>{body}</SiteLink>}
      {heldLine(card) && <Held card={card} />}
    </div>
  )
}

export default function AllLogos({ query, category, theme, onOpenMark }) {
  const [sort, setSort] = useState('organization')
  const cards = useMemo(() => {
    const found = findLogoCards(query, category)
    return sort === 'organization' ? found : [...found].sort(byDate(sort === 'newest' ? -1 : 1))
  }, [query, category, sort])
  // By category each logo stands once, under its first; within one, all it holds stand together.
  const shelfOf = useCallback((card) => (sort === 'organization' ? categories.get(category || card.category) : decadeShelf(card.from)), [category, sort])
  const undated = cards.filter(({ from }) => from === null).length
  const versions = cards.reduce((sum, card) => sum + card.versions.length, 0)
  if (!cards.length) {
    return <p className="gallery__intro gallery__search-none" role="status">
      {query.trim() ? `Nothing found for “${query.trim()}”${category ? ' in this category' : ''}.` : 'No logo is held in this category.'}
    </p>
  }
  return (
    <section className="gallery__shelf" aria-labelledby="all-logos-heading">
      <div className="gallery__mode-head">
        <h2 id="all-logos-heading" className="gallery__category-title" aria-live="polite">
          {cards.length.toLocaleString('en-CA')} {cards.length === 1 ? 'logo' : 'logos'}
        </h2>
        <ModeSelect label="Order" value={sort} options={SORTS} onChange={setSort} />
      </div>
      <p className="gallery__intro gallery__shelf-intro">
        {versions > cards.length && `${versions.toLocaleString('en-CA')} versions in all. A logo’s layouts and colours share its card.`}
        {sort !== 'organization' && undated > 0 && ` ${undated.toLocaleString('en-CA')} have no established date, so they come last.`}
      </p>
      <Shelves key={`${sort}/${category}`} id="all-logos" rows={cards} shelfOf={shelfOf} step={96} renderRow={(card) => (
        <LogoCard key={card.key} card={card} theme={theme} onOpenMark={onOpenMark} />
      )} />
    </section>
  )
}
