// What the site-wide search looks through: one source per kind of record, each loading its section's
// own catalogue when the palette first opens and turning it into records that say where they lead.
//
// A source's `load` imports the section's data module (so the palette costs nothing until it is
// opened, and shares each section's chunk with its view) and returns plain records:
//   { id, title, subtitle?, keywords?, to | href | generator }
// `to` is the same place object the section's own links use, so a result opens exactly the page a
// card in that section would. `needs` says where a source can run: 'vite' for catalogues built with
// Vite features (vendor TypeScript, import.meta.glob), 'browser' for those fetched at runtime.
// search.test.js loads every other source under Node; scripts/check-command-palette.mjs
// drives all of them in a browser.

const list = (...parts) => parts.flat().filter(Boolean)
const joined = (...parts) => list(...parts).join(' · ')
const values = (catalogue) => (Array.isArray(catalogue) ? catalogue : Object.values(catalogue)).filter((record) => record && !record.unlisted)

/** A shelf catalogue (posters, signs, stickers, pins, cards): one record per object, opened by `param`. */
const shelf = (view, param, catalogue) => values(catalogue).map((item) => ({
  id: item.id,
  title: item.title,
  subtitle: joined(item.when, item.format),
  keywords: list(item.blurb, item.issuer, item.subject, item.variantLabel, item.inscription, item.kind),
  to: { view, [param]: item.id }
}))

export const SEARCH_SOURCES = [
  {
    // The menu's own list (ViewSwitcher.jsx), so a section added there is found here.
    id: 'sections', label: 'Sections', view: null, needs: 'vite',
    load: async () => {
      const { VIEWS, VIEW_GROUPS } = await import('../ViewSwitcher.jsx')
      const groupLabel = Object.fromEntries(VIEW_GROUPS.map((group) => [group.id, group.label]))
      return VIEWS.map((view) => ({
        id: view.id, title: view.label, subtitle: view.description, keywords: [groupLabel[view.group], view.id],
        to: { view: view.id }
      }))
    }
  },
  {
    id: 'generator-ministries', label: 'Generator', view: 'generator',
    load: async () => {
      const { MINISTRIES } = await import('../../ministries/ministries.js')
      return MINISTRIES.map((name) => ({ id: name, title: name, subtitle: 'Open in the logo generator', generator: { name } }))
    }
  },
  {
    id: 'gallery-collections', label: 'Logo collections', view: 'gallery',
    load: async () => {
      const { GALLERY_COLLECTIONS } = await import('../../gallery/collections.js')
      return GALLERY_COLLECTIONS.map((collection) => ({
        id: collection.id, title: collection.label,
        subtitle: joined(collection.body !== collection.label && collection.body, collection.years),
        keywords: list(collection.aliases, collection.id.replace(/-/g, ' ')),
        to: { view: 'gallery', logos: collection.id }
      }))
    }
  },
  {
    id: 'gallery-marks', label: 'Logos', view: 'gallery',
    load: async () => {
      const { GALLERY_COLLECTIONS, entriesOf } = await import('../../gallery/collections.js')
      return GALLERY_COLLECTIONS.flatMap((collection) => entriesOf(collection).filter((entry) => entry?.id && entry.label).map((entry) => ({
        id: `${collection.id}/${entry.id}`, title: entry.label,
        subtitle: joined(collection.label, entry.years),
        keywords: list(collection.body, entry.id.replace(/-/g, ' ')),
        to: { view: 'gallery', logos: collection.id, mark: entry.id }
      })))
    }
  },
  {
    id: 'identity-subjects', label: 'Organizations in the register', view: 'gallery',
    load: async () => {
      const [{ IDENTITY_COVERAGE }, { IDENTITY_KIND_LABELS }] = await Promise.all([import('../../gallery/identityCoverage.js'), import('../../gallery/identitySubjects.js')])
      return IDENTITY_COVERAGE.map((subject) => ({
        id: subject.id, title: subject.name && subject.name.length > subject.label.length ? subject.name : subject.label,
        subtitle: joined(IDENTITY_KIND_LABELS[subject.kind] ?? subject.kind?.replace(/-/g, ' '), subject.hasArtwork ? 'artwork held' : 'artwork wanted'),
        keywords: list(subject.label, subject.name, subject.aliases),
        to: { view: 'gallery', subject: subject.id }
      }))
    }
  },
  {
    id: 'internal', label: 'Departmental logos', view: 'internal',
    load: async () => {
      const { DEPARTMENT_INDEX, PROGRAM_INDEX, departmentPlace } = await import('../../internal/internalPlaces.js')
      return [...DEPARTMENT_INDEX, ...PROGRAM_INDEX].map((page) => ({ id: page.id, title: page.title, subtitle: page.note, to: departmentPlace(page.id) }))
    }
  },
  {
    id: 'initiatives', label: 'Initiatives', view: 'initiatives',
    load: async () => {
      const { INITIATIVES } = await import('../../initiatives/initiatives.js')
      return INITIATIVES.map((entry) => ({
        id: entry.id, title: entry.title, subtitle: entry.subtitle,
        keywords: list(entry.tags, entry.searchTerms, entry.summary),
        to: { view: 'initiatives', initiative: entry.id }
      }))
    }
  },
  {
    id: 'events', label: 'Events', view: 'events',
    load: async () => {
      const { EVENTS, EVENT_TYPES } = await import('../../events/events.js')
      const kinds = new Map(EVENT_TYPES.map(({ id, label }) => [id, label]))
      return EVENTS.map((event) => ({ id: event.id, title: event.title, subtitle: joined(event.date, event.location), keywords: list(event.teaser, kinds.get(event.type)), to: { view: 'events', event: event.id } }))
    }
  },
  {
    id: 'airports', label: 'Airports', view: 'airports',
    load: async () => {
      const [{ default: facilities }, { AIRPORT_BODIES, airportCollectionId }] = await Promise.all([import('../../airports/facilityList.js'), import('../../airports/airportArtwork.js')])
      const published = new Set(AIRPORT_BODIES.map((body) => body.id))
      return facilities.map((site) => {
        const artwork = site.code && published.has(`airport-${site.code.toLowerCase()}`)
        return {
          id: site.id, title: site.name,
          subtitle: joined(site.code, site.iata, site.locality, artwork ? 'artwork in Logos' : null),
          keywords: list(site.group),
          // A facility with published artwork opens its logos, as its card in Airports does; the
          // others open the Airports list on that facility.
          to: artwork ? { view: 'gallery', logos: airportCollectionId(site.code) } : { view: 'airports', airport: site.code || site.id }
        }
      })
    }
  },
  {
    id: 'arms', label: 'Coats of arms', view: 'arms',
    load: async () => {
      const { HOLDERS } = await import('../../arms/armsData.js')
      return HOLDERS.map((holder) => ({ id: holder.id, title: holder.name, subtitle: joined(holder.year, holder.granted), keywords: list(holder.registered, holder.group), to: { view: 'arms', holder: holder.id } }))
    }
  },
  {
    id: 'guides', label: 'Visual guides', view: 'guides',
    load: async () => {
      const { GUIDE_BOOKS } = await import('../../guides/guides.js')
      return GUIDE_BOOKS.flatMap((book) => [
        { id: book.id, title: book.title, subtitle: joined('Guide', book.edition, `${book.pages.length} pages`), to: { view: 'guides', guide: book.id } },
        ...book.pages.map((page) => ({
          id: `${book.id}/${page.id}`, title: page.title, subtitle: joined(book.title, page.printed && `page ${page.printed}`.replace(/^page (front|back|inside)/, '$1')),
          keywords: [page.id], to: { view: 'guides', guide: book.id, page: page.id }
        }))
      ])
    }
  },
  {
    id: 'government', label: 'Ministries and public bodies', view: 'government',
    load: async () => {
      const { buildSearchIndex } = await import('../../government/governmentSearch.js')
      return buildSearchIndex().filter((entry) => !entry.minister && !entry.related).map((entry) => ({
        id: `${entry.id}@${entry.key}`, title: entry.name,
        subtitle: entry.detail || `As it stood in ${entry.year}`,
        keywords: list(entry.alias),
        to: { view: 'government', node: entry.id, year: entry.year, ...(entry.local ? { local: '1' } : {}) }
      }))
    }
  },
  {
    id: 'ministers', label: 'Ministers', view: 'government',
    load: async () => {
      const { buildSearchIndex } = await import('../../government/governmentSearch.js')
      return buildSearchIndex().filter((entry) => entry.minister).map((entry) => ({
        id: `${entry.id}@${entry.key}`, title: entry.name, subtitle: entry.detail, keywords: list(entry.alias),
        to: { view: 'government', node: entry.id, year: entry.year }
      }))
    }
  },
  {
    id: 'related-bodies', label: 'Related public bodies', view: 'government',
    load: async () => {
      const { RELATED_BODIES, RELATED_BODY_KINDS, relatedBodyPlace } = await import('../../government/relatedBodies.js')
      return RELATED_BODIES.map((body) => ({
        id: body.id, title: body.name, subtitle: joined(RELATED_BODY_KINDS[body.kind], body.historical && 'historical'),
        keywords: list(body.shortName, body.aliases), to: relatedBodyPlace(body.id)
      }))
    }
  },
  {
    id: 'laws', label: 'BC laws', view: 'laws',
    load: async () => {
      const { documents, recordKind } = await import('../../laws/directory.js')
      const { SITUATIONS } = await import('../../laws/lawSituations.js')
      const { BODIES, whatGoverns } = await import('../../laws/publicBodies.js')
      return [...documents.map(law => ({
        id: law.key, title: law.title, subtitle: recordKind(law),
        keywords: list(law.key, law.printed, law.feature?.label, law.feature?.keywords),
        to: { view: 'laws', law: law.key }
      })), ...SITUATIONS.map(({ id, title, words }) => ({
        id: 'situation-' + id, title, subtitle: 'What governs this?', keywords: list(words), to: { view: 'laws', lawFor: id }
      })), ...BODIES.map(body => ({
        id: 'situation-' + body.id, title: whatGoverns(body), subtitle: 'Laws a public body works under', keywords: [], to: { view: 'laws', lawFor: body.id }
      }))]
    }
  },
  {
    id: 'legislation', label: 'Acts and orders', view: 'government',
    load: async () => {
      const { INSTRUMENTS, TYPES } = await import('../../government/instruments.js')
      return INSTRUMENTS.map((instrument) => ({
        id: instrument.id, title: instrument.title,
        subtitle: TYPES?.[instrument.type]?.label ?? String(instrument.type ?? '').replace(/_/g, ' '),
        keywords: list((instrument.citations ?? []).map((citation) => typeof citation === 'string' ? citation : citation?.text ?? citation?.citation)),
        to: { view: 'government', instrument: instrument.id }
      }))
    }
  },
  {
    // Only the linked names and publishers. The full index belongs to the grants view.
    id: 'grants', label: 'Federal grants', view: 'grants',
    load: async () => {
      const { RECIPIENTS, grantsFor } = await import('../../grants/recipients.js')
      const { DEPARTMENTS } = await import('../../grants/grants.js')
      return [
        ...Object.entries(RECIPIENTS).map(([id, item]) => ({
          id, title: item.label, subtitle: item.count + (item.count === 1 ? ' federal disclosure' : ' federal disclosures'),
          keywords: [...item.names, 'federal grants contributions'], to: grantsFor(id)
        })),
        ...Object.entries(DEPARTMENTS).map(([code, title]) => ({
          id: 'department:' + code, title, subtitle: 'Federal grants by department',
          keywords: [code, 'contributions'], to: { view: 'grants', 'grant-department': code }
        }))
      ]
    }
  },
  {
    id: 'courts', label: 'Courts and tribunals', view: 'courts',
    load: async () => {
      const { COURT_BODIES } = await import('../../courts/courtsData.js')
      return COURT_BODIES.map((court) => ({
        id: court.id, title: court.label, subtitle: court.summary,
        keywords: list(court.shortLabel, court.aliases, court.kind), to: { view: 'courts', court: court.id }
      }))
    }
  },
  {
    id: 'parties', label: 'Political parties', view: 'parties',
    load: async () => {
      const { PARTIES } = await import('../../parties/parties.js')
      return PARTIES.map((party) => ({ id: party.id, title: party.name, subtitle: party.summary, keywords: list(party.aliases), to: { view: 'parties', party: party.id } }))
    }
  },
  {
    id: 'school-districts', label: 'School districts', view: 'school-districts',
    load: async () => {
      const { SCHOOL_DISTRICTS, districtPlace } = await import('../../schools/districts.js')
      return SCHOOL_DISTRICTS.map((district) => ({
        id: district.id, title: district.title ?? district.name,
        subtitle: joined(district.legalName, district.current ? 'current district' : 'former district'),
        keywords: list(district.name, district.aliases), to: districtPlace(district)
      }))
    }
  },
  {
    id: 'police', label: 'Police services', view: 'police',
    load: async () => {
      const { POLICE_RECORDS } = await import('../../police/catalogue.js')
      return POLICE_RECORDS.map((service) => ({
        id: service.id, title: service.name, subtitle: service.jurisdictionSummary,
        keywords: list(service.aliases, service.municipalities, service.communities, service.boardName), to: { view: 'police', police: service.id }
      }))
    }
  },
  {
    id: 'first-nations', label: 'First Nations', view: 'first-nations',
    load: async () => {
      const { NATIONS, nationPlace } = await import('../../nations/nations.js')
      return NATIONS.map((nation) => ({
        id: nation.id, title: nation.name, subtitle: joined(...nation.languageGroups),
        keywords: list(nation.id.replace(/-/g, ' '), nation.aliases, nation.federalName, nation.languages, nation.tribalCouncils), to: nationPlace(nation)
      }))
    }
  },
  {
    id: 'fire-departments', label: 'Fire departments', view: 'fire-departments',
    load: async () => {
      const { FIRE_DEPARTMENTS, fireDepartmentPlace, fireDepartmentPlaceLine } = await import('../../fire/departments.js')
      return FIRE_DEPARTMENTS.map((department) => ({
        id: department.id, title: department.name, subtitle: joined(department.operator.name !== department.name && department.operator.name, fireDepartmentPlaceLine(department)),
        keywords: list(department.rosterNames, department.region, department.municipalities, department.communities), to: fireDepartmentPlace(department)
      }))
    }
  },
  {
    id: 'police-events', label: 'Police history', view: 'police',
    load: async () => {
      const { POLICE_EVENTS } = await import('../../police/catalogue.js')
      return POLICE_EVENTS.map((event) => ({
        id: event.id, title: event.title, subtitle: joined(event.date, event.area),
        keywords: list(event.summary), to: { view: 'police', 'police-mode': 'history', 'police-event': event.id }
      }))
    }
  },
  {
    id: 'health-areas', label: 'Health areas', view: 'health-map',
    load: async () => {
      const { AREAS, FRAMEWORKS } = await import('../../health/healthStoryData.js')
      const framework = Object.fromEntries(FRAMEWORKS.map((entry) => [entry.id, entry]))
      return AREAS.map((area) => ({
        id: area.id, title: area.name, subtitle: joined(framework[area.framework]?.kind, framework[area.framework]?.year),
        keywords: list(area.organization?.officialName, area.organization?.name, area.lhaNames), to: { view: 'health-map', layer: area.framework, area: area.id }
      }))
    }
  },
  {
    id: 'posters', label: 'Posters', view: 'posters',
    load: async () => shelf('posters', 'poster', (await import('../../posters/catalogue.js')).POSTERS)
  },
  {
    id: 'publications', label: 'Publications', view: 'publications', needs: 'vite',
    load: async () => {
      const { LISTED } = await import('../../publications/records.js')
      return LISTED.map((book) => ({
        id: book.id, title: book.title, subtitle: joined(book.subtitle, book.year ?? book.when),
        keywords: list(book.series, book.issuers?.map?.((issuer) => issuer?.name ?? issuer)), to: { view: 'publications', publication: book.id }
      }))
    }
  },
  {
    id: 'signs', label: 'Signs', view: 'signs',
    load: async () => shelf('signs', 'sign', (await import('../../signs/catalogue.js')).SIGNS)
  },
  {
    id: 'road-signs', label: 'Road signs', view: 'road-signs', needs: 'vite',
    load: async () => {
      const { ROAD_GROUPS, STREET_GROUPS, HISTORY_GROUPS } = await import('../../road-signs/catalogue.js')
      return [...ROAD_GROUPS, ...STREET_GROUPS, ...HISTORY_GROUPS].flatMap((group) => group.records.map((sign) => ({
        id: sign.key, title: sign.name, subtitle: joined(sign.number, sign.kind === 'street' ? `Street names, ${group.label}` : group.label),
        keywords: [sign.text], to: { view: 'road-signs', [sign.kind]: sign.id }
      })))
    }
  },
  {
    id: 'flags', label: 'Flags', view: 'flags',
    load: async () => {
      const { FLAGS } = await import('../../flags/catalogue.js')
      return FLAGS.map((flag) => ({
        id: flag.id, title: flag.title, subtitle: joined(flag.organization, flag.dateLabel),
        keywords: list(flag.aliases, flag.category, flag.family), to: { view: 'flags', flag: flag.id }
      }))
    }
  },
  {
    id: 'flag-pieces', label: 'Flag artwork pieces', view: 'flags',
    load: async () => {
      const { COMPONENTS } = await import('../../flags/catalogue.js')
      return COMPONENTS.map((piece) => ({
        id: piece.id, title: piece.title, subtitle: piece.summary, keywords: list(piece.credit),
        to: { view: 'flags', 'flag-tab': 'pieces', 'flag-component': piece.id }
      }))
    }
  },
  {
    id: 'cards', label: 'Cards', view: 'cards',
    load: async () => shelf('cards', 'card', (await import('../../cards/catalogue.js')).CARDS)
  },
  {
    id: 'stickers', label: 'Stickers', view: 'stickers',
    load: async () => shelf('stickers', 'sticker', (await import('../../stickers/catalogue.js')).STICKERS)
  },
  {
    id: 'pins', label: 'Pins', view: 'pins',
    load: async () => shelf('pins', 'pin', (await import('../../pins/catalogue.js')).PINS)
  },
  {
    id: 'survey-markers', label: 'Survey markers', view: 'survey-markers',
    load: async () => shelf('survey-markers', 'marker', (await import('../../survey-markers/catalogue.js')).SURVEY_MARKERS)
  },
  ...['patches', 'badges'].map((collection) => ({
    id: collection, label: collection === 'patches' ? 'Patches' : 'Badges', view: collection, needs: 'vite',
    load: async () => {
      const { LIBRARY } = await import('../../patches/library.js')
      return LIBRARY.orgs.flatMap((org) => org.patches.filter((patch) => patch.collection === collection).map((patch) => ({
        id: patch.id, title: String(patch.label ?? patch.id).replace(/\s+—\s+/g, ', '),
        subtitle: joined(org.name, patch.medium), keywords: list(patch.affiliation, patch.id),
        to: { view: collection, patch: patch.id, org: org.id }
      })))
    }
  })),
  {
    id: 'paper-models', label: 'Paper models', view: 'paper-models',
    load: async () => {
      const { PAPER_MODELS } = await import('../../paper-models/catalogue.js')
      return PAPER_MODELS.map((model) => ({ id: model.id, title: model.title, subtitle: joined(model.livery, model.board), to: { view: 'paper-models', model: model.id } }))
    }
  },
  {
    id: 'plates', label: 'Licence plates', view: 'plates', needs: 'vite',
    load: async () => {
      const [{ BRITISH_COLUMBIA }, { formatPeriod, formatSearchText, regionFamilies }] = await Promise.all([import('plateforge/bc'), import('plateforge')])
      const families = regionFamilies(BRITISH_COLUMBIA)
      return BRITISH_COLUMBIA.formats.map((format) => {
        const family = families.find((entry) => entry.formats.includes(format))
        return {
          id: format.id, title: format.label,
          subtitle: joined(family?.label, format.period && formatPeriod(format.period)),
          keywords: list(formatSearchText(format)),
          to: { view: 'plates', plate: format.id, ...(family ? { family: family.id } : {}) }
        }
      })
    }
  },
  {
    id: 'decals', label: 'Licence plate decals', view: 'plates', needs: 'vite',
    load: async () => (await import('plateforge/bc')).renewalDecals.map((decal) => ({
      id: decal.id, title: `${decal.label} renewal decal`, subtitle: decal.colours,
      to: { view: 'plates', section: 'decals', decal: decal.id }
    }))
  },
  {
    id: 'careers', label: 'Career pages', view: 'careers',
    load: async () => {
      const { CAREER_PAGES, JOB_SEARCHES } = await import('../../careers/directory.js')
      const page = (kind) => (entry, at) => ({
        id: `${kind}-${at}`, title: entry.title ?? entry.directName ?? entry.name ?? entry.label,
        subtitle: joined(kind === 'page' ? 'Career page' : 'Job search', new URL(entry.url).hostname.replace(/^www\./, '')),
        keywords: list(entry.directName, entry.terms, entry.organizations), href: entry.url
      })
      return [...CAREER_PAGES.map(page('page')), ...JOB_SEARCHES.filter((entry) => entry.url).map(page('search'))].filter((record) => record.title)
    }
  },
  {
    id: 'salary-employers', label: 'Salary disclosures by employer', view: 'salaries', needs: 'browser',
    load: async () => {
      const { loadJson } = await import('../../salaries/common.jsx')
      const { employers } = await loadJson('salaries/employers/index.json')
      return employers.map((employer) => ({
        id: employer.slug, title: employer.names[0], subtitle: joined(employer.sector, 'salary disclosures'),
        keywords: list(employer.names.slice(1), employer.slug.replace(/-/g, ' ')), to: { view: 'salaries', employer: employer.slug }
      }))
    }
  }
]

/**
 * People named in salary disclosures. There are 325,000 names in 623 files, so this source is asked
 * per query: it fetches the one file the query's first letters select and matches inside it, as the
 * salaries name search does. It needs a word of two letters or more.
 */
export const PEOPLE_SOURCE = {
  id: 'salary-people', label: 'People in salary disclosures', view: 'salaries', needs: 'browser',
  search: async (query, { limit = 8 } = {}) => {
    const [{ loadJson }, { chooseNameSearchBucket, searchNameSearchDocuments }] = await Promise.all([import('../../salaries/common.jsx'), import('../../salaries/nameSearch.js')])
    const manifest = await loadJson('salaries/search/index.json')
    const bucket = chooseNameSearchBucket(query, manifest)
    if (!bucket) return { total: 0, records: [] }
    const documents = await loadJson(`salaries/search/${manifest.buckets[bucket].file}`)
    const groups = searchNameSearchDocuments(documents, query)
    return {
      total: groups.length,
      records: groups.slice(0, limit).map((group) => ({
        type: 'salary-people', id: group.key, key: `salary-people:${group.key}`, title: group.name,
        subtitle: joined(`${group.years.length} reporting ${group.years.length === 1 ? 'period' : 'periods'}`, group.employerIds.length > 1 && `${group.employerIds.length} employers`),
        to: { view: 'salaries', q: group.name }
      }))
    }
  }
}

export const SEARCH_TYPES = [...SEARCH_SOURCES, PEOPLE_SOURCE].map(({ id, label, view, needs }) => ({ id, label, view, needs: needs ?? null }))
export const SEARCH_TYPE_ORDER = SEARCH_TYPES.map(({ id }) => id)
export const searchTypeById = (id) => SEARCH_TYPES.find((type) => type.id === id) ?? null
