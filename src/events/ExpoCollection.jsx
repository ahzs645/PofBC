import { lazy, Suspense, useState } from 'react'
import { ObjectComparison } from '../gallery/DesignSpecimens.jsx'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import { POSTERS } from '../posters/catalogue.js'
import { writeHistory } from '../site/browserHistory.js'
import { SiteLink } from '../site/navigation.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import { expoMarks, expoPatches, expoPins, expoPosters } from './expo86.js'

const ExpoPlates = lazy(() => import('./ExpoPlates.jsx'))
const tabs = [
  { id: 'posters', label: 'Posters' },
  { id: 'logos', label: 'Logos' },
  { id: 'pins', label: 'Pins' },
  { id: 'patches', label: 'Patches' },
  { id: 'plates', label: 'Licence plates' }
]

const thumbnails = {
  'expo-86-davidson': new URL('../posters/expo-86/thumbnail.jpg', import.meta.url).href,
  'expo-86-fiorucci': new URL('../posters/expo-86/expo-86-fiorucci.thumb.jpg', import.meta.url).href,
  'our-british-columbia': new URL('../posters/expo-86/our-british-columbia.thumb.jpg', import.meta.url).href
}

const pieces = {
  posters: expoPosters.map((id) => ({
    id, title: POSTERS[id].title, note: POSTERS[id].blurb, image: thumbnails[id], to: { view: 'posters', poster: id }
  })),
  logos: expoMarks.map((mark) => ({
    ...mark, to: { view: 'gallery', logos: 'collected-expo-86-corporation', mark: mark.id }
  })),
  patches: expoPatches.map((patch) => ({
    ...patch, note: 'Reconstructed shield · ' + patch.id, to: { view: 'patches', org: 'expo-86', patch: patch.id }
  }))
}

function ExpoPieces({ section }) {
  const { name: theme } = useSiteTheme()
  if (section === 'plates') return <Suspense fallback={<p role="status">Loading plates…</p>}><ExpoPlates /></Suspense>
  if (section === 'pins') return (
    <>
      <p>Compare the reconstructions with Canada Modern’s photographs. Lettering, colours and finishes are approximate.</p>
      <ObjectComparison items={expoPins} />
    </>
  )
  return (
    <ul className="events__pieces" data-kind={section}>
      {pieces[section].map(({ id, image, title, note, to }) => (
        <li key={id}>
          <SiteLink to={to}>
            <span className="events__preview">
              <img src={image ?? import.meta.env.BASE_URL + COLLECTED_DISPLAY[id][theme].file} alt="" />
            </span>
            <strong>{title} <span aria-hidden="true">→</span></strong>
            <span>{note}</span>
          </SiteLink>
        </li>
      ))}
    </ul>
  )
}

export function ExpoCollection() {
  const [selected, select] = useState(() => {
    const requested = new URLSearchParams(globalThis.location?.search).get('section')
    return tabs.find(({ id }) => id === requested)?.id ?? tabs[0].id
  })
  const choose = (id) => {
    const url = new URL(location.href)
    if (id === tabs[0].id) url.searchParams.delete('section')
    else url.searchParams.set('section', id)
    writeHistory(url, { replace: true })
    select(id)
  }
  return (
    <section className="panel events__collection" aria-label="Expo 86 collection">
      <TabList idPrefix="expo" label="Expo 86 collection" tabs={tabs} selected={selected} onChange={choose} />
      {tabs.map(({ id }) => (
        <div key={id} role="tabpanel" id={'expo-panel-' + id} aria-labelledby={'expo-tab-' + id} hidden={selected !== id}>
          {selected === id && <ExpoPieces section={id} />}
        </div>
      ))}
    </section>
  )
}
