import { lazy, Suspense } from 'react'
import { Photographs } from '../pins/Photographs.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { datesInText } from '../site/dates.js'
import { Segmented } from '../site/Segmented.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { DirectoryTools, ShowAll, useOpenGroups } from '../site/ui/Directory.jsx'
import { previewCount } from '../site/ui/groupPreview.js'
import { localObjects, pinObjects } from './localObjects.js'
import { placeLinks } from './municipalities.js'
import { hasLocalPlates } from './platePlaces.js'
import './places.css'

const PlacePlates = lazy(() => import('./PlacePlates.jsx'))
const assets = import.meta.glob([
  '/src/arms/artwork/*.webp', '/src/signs/fire-danger/*.svg', '/src/signs/forest-service/fire-day.svg',
  '/src/patches/additions/{BCWS-prince-george-campfire,SCWA-ram-shield,SCWA-omineca-patrol}.webp',
  '/vendor/patcher/library/expo-86/previews/S56-O2[34].webp', '/src/stickers/bc-ferries/*.svg',
  '/src/posters/expo-86/*thumb*.jpg', '/src/pins/forest-service/three-billionth-tree-1993.svg',
  '/src/events/bc-forest-service-centenary-1912-2012.svg'
], { eager: true, import: 'default', query: '?url' })
const urlFor = file => file.startsWith('public/') ? import.meta.env.BASE_URL + file.slice(7) : assets['/' + file]

const sections = [
  ['pins', 'Pins', ['pin']],
  ['patches', 'Patches & badges', ['patch', 'badge']],
  ['plates', 'Licence plates', ['plate']],
  ['symbols', 'Flags & arms', ['flag', 'heraldry', 'seal', 'historical-emblem']],
  ['events', 'Events & souvenirs', ['event', 'sticker', 'poster', 'sign']],
  ['local', 'Local organizations', ['school', 'airport', 'college', 'identity']],
  ['services', 'Local services', ['police', 'fire', 'crest', 'logo', 'wordmark']]
]
const descriptions = {
  fire: 'Fire department', police: 'Police service', school: 'School district', airport: 'Airport',
  heraldry: 'Heraldry', crest: 'Fire department crest', logo: 'Fire department logo', wordmark: 'Fire department wordmark',
  flag: 'Flag', seal: 'Seal', badge: 'Badge', patch: 'Patch', sticker: 'Sticker', poster: 'Poster', sign: 'Sign'
}
const context = {
  predecessor: 'Earlier municipality', 'historical-name': 'Former name', historical: 'Historical record',
  location: 'Local connection', route: 'Ferry route', club: 'Local club'
}

function Item({ row, id, Drawing }) {
  const others = placeLinks(row.subjects.filter(other => other !== id))
  const note = row.note ?? context[row.relation] ?? descriptions[row.kind]
  const lightInk = /reverse-signature/.test(row.thumb)
  return (
    <li className="place-card">
      <SiteLink className="place-card__open" to={row.to}>
        {(row.thumb || row.format) && (
          <span className={'place-card__image' + (lightInk ? ' place-card__image--reverse' : '')} aria-hidden="true">
            {row.format ? <Drawing row={row} /> : <img loading="lazy" decoding="async" alt="" src={urlFor(row.thumb)} />}
          </span>
        )}
        <strong>{datesInText(row.title)}</strong>
        {note && <span className="place-card__note">{datesInText(note)}</span>}
      </SiteLink>
      {others.length > 0 && (
        <span className="place-card__shared">Shared with {others.map(({ label, to }, index) => (
          <span key={label}>{index > 0 && ', '}<SiteLink to={to}>{label}</SiteLink></span>
        ))}</span>
      )}
    </li>
  )
}

function Shelves({ subject, objects, Drawing }) {
  const [choice, setChoice] = useAddressText('place-items')
  const groups = useOpenGroups()
  const shared = objects.filter(row => row.subjects.length > 1)
  const all = sections.map(([value, label, kinds]) => ({
    value, label, rows: objects.filter(row => kinds.includes(row.kind))
  })).filter(section => section.rows.length)
  const options = [
    { value: '', label: 'All ' + objects.length },
    ...all.map(({ value, label, rows }) => ({ value, label: label + ' ' + rows.length })),
    ...(shared.length ? [{ value: 'shared', label: 'Shared ' + shared.length }] : [])
  ]
  const filter = options.some(option => option.value === choice) ? choice : ''
  return (
    <>
      <p className="gallery__intro">Explore designs, events and services connected to {subject.label}.{shared.length > 0 && ' Shared items link to the other places they represent.'}</p>
      {options.length > 2 && (
        <DirectoryTools label="Filter the collection" className="place-shelves__tools">
          <Segmented ariaLabel="Show items by type" options={options} value={filter} onChange={setChoice} />
        </DirectoryTools>
      )}
      {all.map(({ value, label, rows }) => {
        if (filter && filter !== 'shared' && filter !== value) return null
        const matches = filter === 'shared' ? rows.filter(row => row.subjects.length > 1) : rows
        if (!matches.length) return null
        const key = [subject.id, value, filter].join('/')
        const shown = groups.isOpen(key) ? matches : matches.slice(0, previewCount(matches.length))
        return (
          <section key={key} className="place-shelf" aria-labelledby={'place-' + value}>
            <h3 id={'place-' + value}>{label} <span>{matches.length}</span></h3>
            <ul className="place-shelf__items">
              {shown.map(row => <Item key={row.to.view + '/' + row.id} row={row} id={subject.id} Drawing={Drawing} />)}
            </ul>
            <ShowAll groups={groups} id={key} name={label} noun={label.toLowerCase()} shown={shown.length} total={matches.length} />
          </section>
        )
      })}
    </>
  )
}

export default function PlaceCollection({ subject }) {
  const { id } = subject
  return (
    <Photographs>{data => {
      const rows = [...pinObjects(id, data), ...localObjects(id)]
      if (!hasLocalPlates(id)) return <Shelves subject={subject} objects={rows} />
      return (
        <Suspense fallback={<Shelves subject={subject} objects={rows} />}>
          <PlacePlates id={id}>{(plates, Drawing) => <Shelves subject={subject} objects={[...rows, ...plates]} Drawing={Drawing} />}</PlacePlates>
        </Suspense>
      )
    }}</Photographs>
  )
}
