// Every logo the site holds, for All logos: the gallery's collections and the directories kept in
// views of their own (First Nations, political parties, police services, fire departments and
// departmental logos). It loads every directory's records, so only AllLogos.jsx imports it, lazily.
//
// Each place a logo is held is a `holding`; a card is the holdings recorded to be one logo. Two are one
// only on recorded evidence, never on a name or a likeness:
//   · the same gallery entry, held in more than one collection;
//   · the same file: the same path, or the same SHA-256 checksum;
//   · a family in the reviewed register (logoFamilies.js);
//   · a record that names the other's artwork (a police service's file in the gallery), or says that
//     it shows the same one (SAME_LOGO).
// A version of a design (`variantOf`) is already within its entry. A First Nation's logo is only ever
// its own card: it is never joined to anyone's design, another Nation's included, nor redrawn here.

import { FIRE_DEPARTMENTS, fireDepartmentPlace } from '../fire/departments.js'
import { FOREST_LOGOS } from '../internal/forestLogos.js'
import { forestPlace, forestVersions } from '../internal/internalPlaces.js'
import { NATIONS, nationPlace } from '../nations/nations.js'
import { PARTIES, partyPlace } from '../parties/parties.js'
import { PARTY_DISPLAY } from '../parties/partyDisplay.js'
import { POLICE_LOGOS, logoForRecord, reconstructionFor } from '../police/artwork.js'
import { POLICE_RECORDS } from '../police/catalogue.js'
import { GALLERY_COLLECTIONS, entriesOf } from './collections.js'
import { datedLogosOf, spanOf, yearsOf } from './galleryModes.js'
import { gallerySections, searchGallery, scopesOf, textMatches, wordsOf } from './gallerySearch.js'
import { DEPARTMENTS_CATEGORY, DIRECTORY_CATEGORIES } from './logoCategories.js'
import { familyOf, isLogo, logoKeyOf, preferredEntry, setupAddress, setupsOf } from './logoFamilies.js'
import { DEPARTMENTAL_COLLECTIONS, departmentalArtwork, isProgramCollection, movedGalleryPlace } from './movedGalleryPlaces.js'

/**
 * Directory logos whose record says they show another one's artwork, by the holding each repeats. The
 * fire departments' catalogue calls the second 100 Mile House file the "Same crest at high resolution".
 */
const SAME_LOGO = {
  '100-mile-house-fire-rescue-crest-2': '100-mile-house-fire-rescue-crest'
}

/** A file's identity on a card: its path and, where it is recorded, its checksum. */
const filesOf = (assets) => assets.flatMap(({ file, sha256 }) => [file && `file:${file}`, sha256 && `sha:${sha256}`]).filter(Boolean)

const UNDATED = 'Logo dates unestablished'
const lower = (text) => String(text ?? '').replace(/^./, (letter) => letter.toLowerCase())
const setupLabel = ({ layout, colour }) => `${layout} · ${lower(colour)}`

// ── The gallery's collections ───────────────────────────────────────────────────────────────────

/** Where an entry, or one of its versions, opens: the gallery, or the view its collection moved to. */
export const placeOfEntry = (collection, entry, version) => {
  const at = (mark) => {
    const place = { view: 'gallery', logos: collection.id, mark }
    return movedGalleryPlace(place) ?? place
  }
  const own = at(entry.id)
  if (!version || own.view === 'initiatives') return own
  const choice = setupAddress({ entry, version })
  if (own.view === 'internal' && (DEPARTMENTAL_COLLECTIONS.includes(collection.id) || isProgramCollection(collection.id)))
    return departmentalArtwork(collection.id, entry.id, choice)
  if (own.view !== 'gallery') return own
  const destination = at(choice.mark)
  return choice.asFile ? { ...destination, 'mark-file': '1' } : destination
}

const versionsOf = (collection, entry) => {
  const place = (version) => placeOfEntry(collection, entry, version)
  if (entry.paletteGroup) {
    return entry.paletteGroup.palettes.map((palette) => ({ key: `${entry.id}/${palette.id}`, label: palette.label, place: { ...place(), colour: palette.id } }))
  }
  if (entry.kind === 'collected') {
    return (entry.versions ?? [entry.asset]).map((file) => ({
      key: file.id, label: file.versionLabel ?? file.label, place: place(file.id === entry.asset.id ? null : file.id)
    }))
  }
  if (entry.kind === 'supplied' && !entry.editorVersions) {
    return [{ key: entry.id, label: entry.label, place: place() },
      ...(entry.reverse ? [{ key: `${entry.id}/reverse`, label: 'Reversed', place: place() }] : []),
      ...(entry.alternates ?? []).map(({ mark, label }) => ({ key: `${entry.id}/${mark}`, label, place: place() }))]
  }
  if (entry.editorVersions) return entry.editorVersions.map(({ id, label }) => ({ key: id, label, place: place(id) }))
  if (entry.variants) return entry.variants.map((variant, at) => ({ key: `${entry.id}/${variant.id ?? at}`, label: variant.label ?? entry.label, place: place() }))
  return [{ key: entry.id, label: entry.label, place: place() }]
}

const galleryHoldings = () => {
  const police = new Set(POLICE_RECORDS.map(({ artwork }) => artwork?.galleryCollection).filter(Boolean))
  const policeMarks = new Set(POLICE_RECORDS.map(({ artwork }) => artwork?.relatedMark?.id).filter(Boolean))
  return GALLERY_COLLECTIONS.flatMap((collection) => {
    const entries = entriesOf(collection)
    const departmental = DEPARTMENTAL_COLLECTIONS.includes(collection.id) || isProgramCollection(collection.id)
    return entries.filter(isLogo).map((entry) => ({
      key: `gallery:${collection.id}/${entry.id}`,
      links: [`entry:${entry.id}`, `logo:${logoKeyOf(entry)}`, ...filesOf(entry.versions ?? (entry.asset ? [entry.asset] : []))],
      categories: [
        ...(police.has(collection.id) || policeMarks.has(entry.id) ? ['police'] : []),
        ...(departmental ? [DEPARTMENTS_CATEGORY] : []),
        ...scopesOf(collection)
      ],
      label: entry.label,
      owner: collection.label,
      place: placeOfEntry(collection, entry),
      collection,
      entry
    }))
  })
}

// ── The directories ─────────────────────────────────────────────────────────────────────────────

const nationHoldings = () => NATIONS.flatMap((nation) => nation.logos.map((logo) => ({
  key: `nation:${logo.id}`,
  nation: nation.id,
  links: [],
  categories: ['first-nations'],
  label: logo.label,
  owner: nation.name,
  place: nationPlace(nation),
  art: { plate: logo.ground, file: () => logo.previewFile },
  versions: [{ key: logo.id, label: logo.label, place: nationPlace(nation) }],
  text: [nation.name, nation.federalName, ...nation.aliases, ...nation.languages, ...nation.tribalCouncils, logo.label, 'First Nations']
})))

const partyHoldings = () => PARTIES.flatMap((party) => party.designs.map((design) => {
  const drawn = design.representative.vector?.file
  const file = drawn ?? design.representative.preview
  const year = design.sortDate ? Number(design.sortDate.slice(0, 4)) : null
  const place = partyPlace(party, { 'party-design': design.id })
  return {
    key: `party:${design.id}`,
    links: filesOf(design.assets),
    categories: ['parties'],
    label: design.title,
    owner: party.name,
    from: year,
    years: year ? String(year) : 'Date unknown',
    place,
    art: { plate: design.representative.vector?.ground, file: (theme) => PARTY_DISPLAY[file]?.[theme] ?? file },
    versions: design.assets.map((asset) => ({ key: asset.id, label: asset.title, place: { ...place, 'party-file': asset.id } })),
    text: [party.name, ...(party.aliases ?? []), design.title, ...design.assets.map(({ title }) => title), 'Political party']
  }
}))

const fireHoldings = () => FIRE_DEPARTMENTS.flatMap((department) => department.logos.map((logo) => {
  const { reconstruction } = logo
  const art = reconstruction && !logo.isVector ? reconstruction : logo
  const place = fireDepartmentPlace(department, { specimen: logo.id })
  const again = SAME_LOGO[logo.id] ? ', from the larger file' : ''
  return {
    key: `fire:${logo.id}`,
    links: [`fire:${SAME_LOGO[logo.id] ?? logo.id}`, ...filesOf([logo, ...(reconstruction ? [reconstruction] : [])])],
    categories: ['fire-departments'],
    label: logo.label,
    owner: department.name,
    place,
    art: art.display ? { file: (theme) => art.display[theme].file, aspect: art.display.light.aspect } : { plate: 'light', file: () => logo.previewFile },
    versions: [
      { key: logo.sha256, label: `${logo.isVector ? 'Source vector' : 'Published image'}${again}`, place },
      ...(reconstruction ? [{ key: reconstruction.sha256, label: `Reconstruction${again}`, place }] : [])
    ],
    page: fireDepartmentPlace(department),
    text: [department.name, ...department.rosterNames, department.region, ...department.municipalities, ...department.communities, logo.label, logo.description, 'Fire department']
  }
}))

/** One holding for each police logo: its detachments share the RCMP's, which stands once. */
const policeHoldings = () => {
  const shown = new Set()
  return POLICE_RECORDS.flatMap((record) => {
    const logo = logoForRecord(record)
    const drawing = reconstructionFor(record)
    const file = logo?.file ?? drawing
    if (!file || shown.has(file) || (record.category === 'rcmp' && !POLICE_LOGOS.has(record.id))) return []
    shown.add(file)
    const place = { view: 'police', police: record.id }
    return [{
      key: `police:${record.id}`,
      links: filesOf([{ file, sha256: logo?.sha256 }]),
      categories: ['police'],
      label: logo ? `${record.name} logo` : `${record.name} heraldic badge`,
      owner: record.name,
      place,
      art: { file: () => drawing ?? file },
      versions: logo ? [] : [{ key: file, label: 'Reconstruction from the heraldic register', place }],
      text: [record.name, 'Police']
    }]
  })
}

const forestHoldings = () => FOREST_LOGOS.map((logo) => {
  const span = yearsOf(logo.evidence)
  return {
    key: `forest:${logo.id}`,
    links: [],
    categories: [DEPARTMENTS_CATEGORY],
    label: logo.name,
    owner: 'Forests',
    from: span?.from ?? null,
    years: logo.evidence,
    place: forestPlace(logo.id),
    art: { forest: logo },
    versions: forestVersions(logo).map(({ id, name }) => ({ key: `${logo.id}/${id}`, label: name, place: forestPlace(logo.id, id) })),
    text: [logo.name, logo.description, 'Forests', 'Forest Service', 'Departmental']
  }
})

export const directoryHoldings = () => [...nationHoldings(), ...partyHoldings(), ...policeHoldings(), ...fireHoldings(), ...forestHoldings()]

// ── One card per logo ───────────────────────────────────────────────────────────────────────────

/** Groups holdings that share any link. A Nation's logo shares none. */
export const joinHoldings = (holdings) => {
  const parent = holdings.map((_, at) => at)
  const root = (at) => { while (parent[at] !== at) at = parent[at] = parent[parent[at]]; return at }
  const first = new Map()
  holdings.forEach((holding, at) => {
    if (holding.nation) return
    for (const link of holding.links) {
      if (first.has(link)) parent[root(at)] = root(first.get(link))
      else first.set(link, at)
    }
  })
  const groups = new Map()
  holdings.forEach((holding, at) => {
    const key = root(at)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(holding)
  })
  return [...groups.values()]
}

const unique = (items, keyOf) => [...new Map(items.map((item) => [keyOf(item), item])).values()]
const placeKey = (place) => JSON.stringify(place)

const order = [...gallerySections('').map(({ value, label }) => ({ value, label }))]
const lastAt = order.findIndex(({ value }) => value === 'other')
/** The categories All logos groups by: the gallery's own, with the directories before its last. */
export const LOGO_CATEGORIES = [...order.slice(0, lastAt), ...DIRECTORY_CATEGORIES, ...order.slice(lastAt)]
const rankOf = new Map(LOGO_CATEGORIES.map(({ value }, at) => [value, at]))
const directory = new Set(DIRECTORY_CATEGORIES.map(({ value }) => value))

/**
 * A card's gallery entries as its versions: a family's layouts and colours, else each entry's files.
 * A layout and colour held in several files is one version, which its page opens in its best artwork.
 */
const galleryVersions = (held) => {
  const setups = new Map()
  for (const { entry } of held) {
    const family = familyOf(entry)
    if (family && !setups.has(family)) setups.set(family, setupsOf(family, held.map((each) => each.entry)))
  }
  const byFamily = [...setups.values()].flatMap((list) => list.filter((setup, at) =>
    list.findIndex(({ layout, colour }) => layout === setup.layout && colour === setup.colour) === at).map((setup) => {
    const { collection, entry } = held.find((each) => each.entry === setup.entry)
    return { key: setup.key, label: setupLabel(setup), place: placeOfEntry(collection, entry, setup.version) }
  }))
  return [...byFamily, ...held.filter(({ entry }) => !familyOf(entry)).flatMap(({ collection, entry }) => versionsOf(collection, entry))]
}

const cardOf = (holdings) => {
  const held = holdings.filter(({ entry }) => entry)
  const listed = held.filter(({ collection }) => collection.showInGalleryIndex !== false)
  const pool = listed.length ? listed : held
  const entry = pool.length ? preferredEntry(pool.map((each) => each.entry), pool[0].collection) : null
  const lead = entry ? pool.find((each) => each.entry === entry) : holdings[0]
  const logo = entry && datedLogosOf(lead.collection).find(({ members }) => members.some((member) => member.entry === entry || logoKeyOf(member.entry) === logoKeyOf(entry)))
  const categories = [...new Set(holdings.flatMap((holding) => holding.categories))]
    .sort((a, b) => directory.has(b) - directory.has(a) || rankOf.get(a) - rankOf.get(b))
  const others = holdings.filter((holding) => !holding.entry)
  // A family speaks for its own dates, as does a logo dated only by its collection's record of it.
  const dated = logo && (logo.members.length > 1 || entry.years === UNDATED)
  return {
    key: lead.key,
    holdings,
    entry,
    collection: lead.collection,
    nation: lead.nation,
    label: (entry && familyOf(entry)?.label) ?? lead.label,
    owner: lead.owner,
    place: lead.place,
    art: lead.art,
    from: entry ? logo?.from ?? null : lead.from ?? null,
    years: entry ? (dated ? `Dated ${spanOf(logo)}` : entry.years) : lead.years ?? UNDATED,
    category: categories[0],
    categories,
    versions: unique([...galleryVersions(unique(held, (each) => each.entry.id)), ...others.flatMap(({ versions }) => versions)], ({ key }) => key),
    places: unique(holdings.map(({ owner, place, page = place, collection, categories: [category] }) => ({
      label: owner,
      kind: collection ? null : DIRECTORY_CATEGORIES.find(({ value }) => value === category)?.label,
      // The page a logo is held on: its collection, or its record in a directory.
      place: collection ? placeOfCollection(collection) : page
    })), ({ place }) => placeKey(place))
  }
}
const placeOfCollection = (collection) => {
  const place = { view: 'gallery', logos: collection.id }
  return movedGalleryPlace(place) ?? place
}

let cards
/** Every logo the site holds, a card each, in the order All logos shows them by organization. */
export const allLogoCards = () => {
  cards ??= joinHoldings([...galleryHoldings(), ...directoryHoldings()]).map(cardOf)
    .map((card, at) => ({ card, at }))
    .sort((a, b) => rankOf.get(a.card.category) - rankOf.get(b.card.category) || a.at - b.at)
    .map(({ card }) => card)
  return cards
}

/**
 * The cards in a category that a query finds: a gallery logo as the gallery's own search finds it or
 * its collection, a directory's by its record's names and places.
 */
export const findLogoCards = (query = '', category = '') => {
  const scoped = category ? allLogoCards().filter(({ categories }) => categories.includes(category)) : allLogoCards()
  const words = wordsOf(query)
  if (!words.length) return scoped
  const { collections, marks } = searchGallery(query)
  const [inCollections, inMarks] = [new Set(collections), new Set(marks.map(({ entry }) => entry))]
  return scoped.filter(({ label, holdings }) => holdings.some((holding) => (holding.entry
    ? inCollections.has(holding.collection) || inMarks.has(holding.entry)
    : textMatches(words, ...holding.text))) || textMatches(words, label))
}

/** The line under a card's name. */
export const heldLine = ({ versions, places }) => [
  versions.length > 1 && `${versions.length} versions`,
  places.length > 1 && `${places.length} places`
].filter(Boolean).join(' · ')

