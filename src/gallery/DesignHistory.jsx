import { useEffect, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { renderLockupSvg } from '../logo/renderLogoSvg.js'
import { renderFlagSvg } from '../flag/renderFlagSvg.js'
import { renderCrestSvg } from '../crest/renderCrestSvg.js'
import { CURRENT_VARIANTS } from '../current/currentMarks.js'
import { lockupMarkup } from '../current/currentLayout.js'
import { collectionById, findGalleryEntry } from './collections.js'
import { assetUrl } from './collectedCollections.js'
import { tileArt } from './tileArt.js'
import { TIMELINES } from './timelines.js'
import { headers, hydroSamples, objects, variantGroups } from './designSpecimens.js'
import { hydroCatalogue, hydroHistory, hydroLogos, hydroHeader, provincialLogos, governmentMarks } from './designSources.js'
import './designHistory.css'

const imageUrl = (file) => assetUrl('design-history/' + file)
const gallery = { view: 'gallery' }
const guidePage = (guide, page) => ({ view: 'guides', guide, page })
const variantCount = variantGroups.reduce((sum, group) => sum + group.items.length, 0)

export const HistoryLink = () => (
  <SiteLink to={{ ...gallery, story: 'design-history' }} className="design-link">
    <span>Design history</span>
    <strong>BC Hydro &amp; the Province</strong>
    <span aria-hidden="true">→</span>
  </SiteLink>
)

const Citation = ({ source, children }) => (
  <a href={source.url} target="_blank" rel="noreferrer">{children ?? source.title}</a>
)

const ArchiveLink = ({ source }) => (
  <><Citation source={source} /> (<a href={source.archive} target="_blank" rel="noreferrer">archived</a>)</>
)

// Keep the studio marks on white for a consistent comparison, including in dark mode.
const studioArt = (id) => tileArt(findGalleryEntry(id), 'light', { cover: true })
const provinceArt = {
  historical: () => renderLockupSvg({ layout: 'stacked', color: '#152f27', padding: 0 }),
  flag: () => renderFlagSvg({ letterColor: '#10069f' }).svg,
  crest: () => renderCrestSvg({ arrangement: 'vertical' }).svg,
  current: () => {
    // The ministry divider has no place beside a standalone wordmark.
    const { markup, box } = lockupMarkup({ text: '', fills: { ...CURRENT_VARIANTS.colour.fills, divider: null } })
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box.width} ${box.height}">${markup}</svg>`
  }
}

const Mark = ({ era, caption, onOpenInGenerator }) => {
  const id = era.entries?.[0]?.id ?? era.marks?.[0]
  const svg = id ? studioArt(id) : provinceArt[era.generator.era]()
  const content = (
    <>
      <span className="design__date">{era.years}</span>
      <span className="design__mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
      <span className="design__name">{era.label} <span aria-hidden="true">→</span></span>
      <span className="design__text">{caption}</span>
    </>
  )
  return id
    ? <SiteLink className="design__pick" to={{ ...gallery, mark: id }}>{content}</SiteLink>
    : <button className="design__pick" type="button" onClick={() => onOpenInGenerator(era.generator)}>{content}</button>
}

const hydroCaptions = {
  'bc-hydro-1961': 'Two four-pointed stars form an H. The lettering here is a reconstruction.',
  'bc-hydro-1990': 'The H moves to the right. A square replaces the ring and the name grows heavier.',
  'bc-hydro-2016': 'The H returns to the left, cut out of a two-colour disc. “Power smart” sits below the name.'
}
const provincialCaptions = {
  'bc-mark-crest': 'A thick band frames the arms.',
  'bc-mark-flag': 'A waving flag sits beside BC.',
  'bc-mark-arms': 'The arms lose their frame.',
  'bc-mark-best-place': 'A slogan sits below a gold rule.',
  'bc-mark-alone': 'The landscape stays in use.'
}

const ObjectControls = ({ mode, onChange }) => (
  <div className="design__modes" role="group" aria-label="Compare the objects">
    {['Recreations', 'Archive photos', 'Compare'].map((label) => (
      <button type="button" key={label} aria-pressed={mode === label} onClick={() => onChange(label)}>{label}</button>
    ))}
  </div>
)

const Artwork = ({ item, mode }) => item.art ? (
  <span className="design__pair" data-mode={mode}>
    <span className="design__piece">
      <img src={assetUrl(item.art)} alt={item.label + ' · Vector reconstruction'} />
      <span>Recreation</span>
    </span>
    <span className="design__piece">
      <img src={imageUrl(item.file)} alt={item.label + ' · Archive photograph'} />
      <span>Archive photo</span>
    </span>
  </span>
) : <img src={imageUrl(item.file)} alt={item.label} />

const ObjectLinks = ({ item }) => (
  <div className="design__downloads">
    {item.pin && <SiteLink to={{ view: 'pins', pin: item.pin }}>Explore in 3D →</SiteLink>}
    <a href={assetUrl(item.art)} download aria-label={'Download SVG · ' + item.label}>Download SVG</a>
  </div>
)

const Viewer = ({ items, initial, onClose, mode, onChange }) => {
  const dialog = useRef(null)
  const [index, setIndex] = useState(initial)
  const item = items[index]
  const step = (delta) => setIndex((i) => (i + delta + items.length) % items.length)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog className="design__viewer" ref={dialog} aria-labelledby="specimen-label"
      onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}>
      <div>
        <div className="design__toolbar">
          <button className="button" type="button" onClick={() => step(-1)}>← Previous</button>
          <span>{index + 1} / {items.length}</span>
          <button className="button" type="button" onClick={() => step(1)}>Next →</button>
          <button className="button" type="button" onClick={onClose}>Close</button>
        </div>
        {item.art && <ObjectControls mode={mode} onChange={onChange} />}
        <div className="design__plate" data-reverse={item.reverse}>
          <Artwork item={item} mode={mode} />
        </div>
        <div aria-live="polite">
          <h3 id="specimen-label">{item.label}</h3>
          <p>{item.note}</p>
          <Citation source={item.source} />
          {item.art && <ObjectLinks item={item} />}
        </div>
      </div>
    </dialog>
  )
}

const Specimens = ({ items, kind, onInspect, mode }) => (
  <div className={`design__grid design__${kind}`} data-count={items.length}>
    {items.map((item, i) => (
      <figure key={item.file}>
        <button type="button" className="design__plate" data-reverse={item.reverse}
          aria-label={`Enlarge ${item.label}`} onClick={() => onInspect({ items, initial: i })}>
          <Artwork item={item} mode={mode} />
        </button>
        <figcaption>
          <strong>{item.label}</strong>
          {kind !== 'variants' && <span className="design__text">{item.note}</span>}
          {(kind === 'objects' || kind === 'headers') && <Citation source={item.source} />}
          {item.art && <ObjectLinks item={item} />}
        </figcaption>
      </figure>
    ))}
  </div>
)

const Variants = ({ onInspect }) => {
  const [chosen, choose] = useState(variantGroups[0])
  return (
    <section className="design__section" aria-labelledby="variant-title">
      <h3 id="variant-title">One province, {variantCount} variants</h3>
      <p>Logopedia groups these designs under “2011–present”. Individual release dates are unknown.</p>
      <div className="design__choices" role="group" aria-label="Compare provincial marks">
        {variantGroups.map((group) => (
          <button key={group.label} type="button" aria-pressed={group === chosen} onClick={() => choose(group)}>
            {group.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p>{chosen.note}</p>
        <Specimens kind="variants" items={chosen.items} onInspect={onInspect} />
      </div>
      <p className="design__sources"><ArchiveLink source={provincialLogos} /> · <Citation source={governmentMarks} /></p>
    </section>
  )
}

export const DesignHistory = ({ onOpenInGenerator }) => {
  const [viewer, inspect] = useState(null)
  const [mode, setMode] = useState('Recreations')
  useEffect(() => {
    if (location.hash === '#objects-title') document.getElementById('objects-title')?.scrollIntoView()
  }, [])
  return (
    <div className="gallery">
      <nav className="gallery__crumbs" aria-label="Gallery">
        <SiteLink className="gallery__back" to={gallery}>← All logos</SiteLink>
        <span aria-hidden="true">/</span><span aria-current="page">Design history</span>
      </nav>
      <article className="design">
        <header>
          <h2>BC Hydro &amp; the Province</h2>
          <p>Follow the H from a bus to a web page, then see how British Columbia went from a framed crest to a coastal sunrise.</p>
          <a className="design__jump" href="#objects-title">1971 stamp and Expo 86 pins ↓</a>
        </header>

        <section className="design__section" aria-labelledby="hydro-title">
          <h3 id="hydro-title">BC Hydro’s changing H</h3>
          <p><Citation source={hydroCatalogue}>Canada Modern</Citation> dates Jim Rimmer’s symbol to 1961. <Citation source={hydroHistory}>BC Hydro</Citation> dates the creation of the authority to 1962.</p>
          <div className="design__grid design__hydro">
            {collectionById('bc-hydro').eras.map((era) => <Mark key={era.id} era={era} caption={hydroCaptions[era.id]} />)}
          </div>
          <p className="design__sources"><SiteLink to={{ ...gallery, logos: 'bc-hydro' }}>All BC Hydro marks →</SiteLink> · <SiteLink to={guidePage('hydro', 'H03')}>1983 manual, reconstructed →</SiteLink></p>

          <h4>The symbol on the road</h4>
          <Specimens items={hydroSamples.slice(0, 4)} kind="road" onInspect={inspect} />
          <p className="design__sources">First image from <Citation source={hydroCatalogue} />. Route map, bus detail and one-colour example from <ArchiveLink source={hydroLogos} />.</p>

          <h4>The name in print and online</h4>
          <Specimens items={hydroSamples.slice(4)} kind="print" onInspect={inspect} />
          <p>The <SiteLink to={guidePage('hydro', 'H03')}>June 1983 manual</SiteLink> specifies Times Roman. In the 1989 sample, the B and C almost touch. Four years later the letters are heavier and the periods are gone.</p>
          <p>“Power smart” has a longer history than the round logo. BC Hydro <Citation source={hydroHistory}>launched the conservation program in 1989</Citation>.</p>
          <p className="design__sources"><ArchiveLink source={hydroLogos} /> dates the print samples and places the round logo in 2016. <Citation source={hydroHeader}>BC Hydro’s archived header</Citation> puts it online the previous November.</p>
        </section>

        <section className="design__section" aria-labelledby="province-title">
          <h3 id="province-title">From the crest to the coast</h3>
          <p>The <SiteLink to={guidePage('general', 'G05')}>1977 General Manual</SiteLink> explains why the Province kept the familiar arms. The frame made them stand out in print. The Province allowed the flag logo on new material by 1982. The arms still appeared on the government website in 2003.</p>
          <div className="design__grid design__province">
            {TIMELINES['bc-mark'].eras.map((era) => (
              <Mark key={era.id} era={era} caption={provincialCaptions[era.id]} onOpenInGenerator={onOpenInGenerator} />
            ))}
          </div>
          <p className="design__sources"><SiteLink to={{ ...gallery, mark: 'best-place-on-earth' }}>Provincial timeline and sources →</SiteLink> · <SiteLink to={guidePage('general', 'G06')}>1977 manual, reconstructed →</SiteLink></p>

          <h4>Two headers, one filename</h4>
          <p>The Province replaced the image at <code>logo_bcgov.gif</code>. The 2005 header shows the sun without a slogan six years before the government retired “The Best Place on Earth”.</p>
          <Specimens items={headers} kind="headers" onInspect={inspect} />
        </section>

        <Variants onInspect={inspect} />

        <section className="design__section" aria-labelledby="objects-title">
          <h3 id="objects-title">British Columbia in miniature</h3>
          <p>Compare the 1971 stamp and two Expo 86 souvenirs with Canada Modern’s photographs. These vector reconstructions approximate the lettering, colours and finishes of the originals.</p>
          <ObjectControls mode={mode} onChange={setMode} />
          <Specimens items={objects} kind="objects" mode={mode} onInspect={inspect} />
        </section>
        <footer>Archival images are shown for comparison. Rights remain with the respective owners. Reproduction permissions are unresolved. The Province requires approval for third-party use of its marks.</footer>
        {viewer && <Viewer {...viewer} mode={mode} onChange={setMode} onClose={() => inspect(null)} />}
      </article>
    </div>
  )
}
