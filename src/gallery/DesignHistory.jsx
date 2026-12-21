import { datesInText } from '../site/dates.js'
import { useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { renderLockupSvg } from '../logo/renderLogoSvg.js'
import { renderCrestSvg } from '../crest/renderCrestSvg.js'
import { CURRENT_VARIANTS } from '../current/currentVariants.js'
import { lockupMarkup } from '../current/currentLayout.js'
import { collectionById, findGalleryEntry } from './collections.js'
import { Citation, Specimens, Viewer } from './DesignSpecimens.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import { generatorArt, tileArt } from './tileArt.js'
import { TIMELINES } from './timelines.js'
import { headers, hydroSamples, variantGroups } from './designSpecimens.js'
import { hydroCatalogue, hydroHistory, hydroLogos, hydroHeader, provincialLogos, governmentMarks } from './designSources.js'

const gallery = { view: 'gallery' }
const guidePage = (guide, page) => ({ view: 'guides', guide, page })
const variantCount = variantGroups.reduce((sum, group) => sum + group.items.length, 0)

const ArchiveLink = ({ source }) => (
  <><Citation source={source} /> (<a href={source.archive} target="_blank" rel="noreferrer">archived</a>)</>
)

const provinceArt = (generator, theme) => {
  const dark = theme === 'dark'
  if (generator.era === 'historical') {
    return renderLockupSvg({ layout: 'stacked', color: dark ? '#ffffff' : '#152f27', padding: 0 })
  }
  if (generator.era === 'crest') {
    return renderCrestSvg({ arrangement: 'vertical', markColor: dark ? '#ffffff' : '#000000' }).svg
  }
  if (generator.era === 'current') {
    // The standalone wordmark has no ministry divider.
    const { fills } = dark ? CURRENT_VARIANTS.reverse : CURRENT_VARIANTS.colour
    const { markup, box } = lockupMarkup({ text: '', fills: { ...fills, divider: null } })
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.x} ${box.y} ${box.width} ${box.height}">${markup}</svg>`
  }
  return generatorArt(generator, theme)
}

const Mark = ({ era, caption, onOpen, onOpenInGenerator }) => {
  const id = era.entries?.[0]?.id ?? era.marks?.[0]
  const { name: theme } = useSiteTheme()
  const svg = id ? tileArt(findGalleryEntry(id), theme, { cover: true }) : provinceArt(era.generator, theme)
  const content = (
    <>
      <span className="design__date">{datesInText(era.years)}</span>
      <span className="design__mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
      <span className="design__name">{era.label} <span aria-hidden="true">→</span></span>
      <span className="design__text">{caption}</span>
    </>
  )
  return id
    ? <SiteLink className="design__pick" to={{ ...gallery, mark: id }} onClick={(event) => {
        if (!onOpen || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
        event.preventDefault()
        onOpen(id)
      }}>{content}</SiteLink>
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
        <p>{datesInText(chosen.note)}</p>
        <Specimens kind="variants" items={chosen.items} onInspect={onInspect} />
      </div>
      <p className="design__sources"><ArchiveLink source={provincialLogos} /> · <Citation source={governmentMarks} /></p>
    </section>
  )
}

const History = ({ children }) => {
  const [viewer, inspect] = useState(null)
  return (
    <div className="design">
      {children(inspect)}
      <footer>Archival images are shown for comparison. Rights remain with the respective owners. Reproduction permissions are unresolved. The Province requires approval for third-party use of its marks.</footer>
      {viewer && <Viewer {...viewer} onClose={() => inspect(null)} />}
    </div>
  )
}

export const HydroHistory = ({ onOpen }) => (
  <History>{(inspect) => (
    <section className="design__section" aria-labelledby="hydro-title">
      <h3 id="hydro-title">BC Hydro’s changing H</h3>
      <p><Citation source={hydroCatalogue}>Canada Modern</Citation> dates Jim Rimmer’s symbol to 1961. <Citation source={hydroHistory}>BC Hydro</Citation> dates the creation of the authority to 1962.</p>
      <div className="design__grid design__hydro">
        {collectionById('bc-hydro').eras.map((era) => <Mark key={era.id} era={era} caption={hydroCaptions[era.id]} onOpen={onOpen} />)}
      </div>
      <p className="design__sources"><SiteLink to={guidePage('hydro', 'H03')}>1983 manual, reconstructed →</SiteLink></p>

      <h4>The symbol on the road</h4>
      <Specimens items={hydroSamples.slice(0, 4)} kind="road" onInspect={inspect} />
      <p className="design__sources">First image from <Citation source={hydroCatalogue} />. Route map, bus detail and one-colour example from <ArchiveLink source={hydroLogos} />.</p>

      <h4>The name in print and online</h4>
      <Specimens items={hydroSamples.slice(4)} kind="print" onInspect={inspect} />
      <p>The <SiteLink to={guidePage('hydro', 'H03')}>June 1983 manual</SiteLink> specifies Times Roman. In the 1989 sample, the B and C almost touch. Four years later the letters are heavier and the periods are gone.</p>
      <p>“Power smart” has a longer history than the round logo. BC Hydro <Citation source={hydroHistory}>launched the conservation program in 1989</Citation>.</p>
      <p className="design__sources"><ArchiveLink source={hydroLogos} /> dates the print samples and places the round logo in 2016. <Citation source={hydroHeader}>BC Hydro’s archived header</Citation> puts it online the previous November.</p>
    </section>
  )}</History>
)

export const ProvincialHistory = ({ onOpenInGenerator }) => (
  <History>{(inspect) => (
    <>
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
    </>
  )}</History>
)
