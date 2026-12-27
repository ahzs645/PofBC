// What each collected design is to its body: the body's identity, or a secondary mark made for an
// anniversary, a campaign, an event, a partner's co-brand, another company of its group, the
// industry it regulates, or a publication's decoration.
//
// A collection leads with its body's identity. Its cover and its first entries are identity designs
// whenever it holds one, and its secondary marks follow in a section of their own for each kind. A
// collection holding only secondary marks keeps one as its cover, labelled as what it is.
//
// The role is presentation only: design IDs, files and provenance are unchanged. A record can carry
// its own `markRole`; the map below covers records whose packages carry none. Each entry gives the
// words of its record (label, notes, source locator or file name) that show what the mark is. A
// design is classified only when its record says so plainly; a tagline that is part of a body's
// signature, a festival's own annual title, or a campaign's own mark is that body's identity.

import { isLogo, preferredEntry } from './logoFamilies.js'

export const MARK_ROLES = {
  // ── Anniversary and commemorative marks ────────────────────────────────────────────────────────
  'source-forest-enhancement-society-fesbc-10th-anniversary-svg': { role: 'commemorative',
    evidence: 'Source file logo-10yrs-full.svg; the record notes “Anniversary variant is explicitly identified”, beside the standard horizontal and vertical logo-kit artwork.' },
  'tiabc-website': { role: 'commemorative', evidence: 'Label “TIABC 50th anniversary signature”; notes “A commemorative fifty-year lockup in the association’s masthead.”' },
  'bcirpu-anniversary-2024': { role: 'commemorative', evidence: 'Label “BCIRPU 25th-anniversary silver seal”.' },
  'asi-anniversary-web': { role: 'commemorative', evidence: 'Label “ASI 15th anniversary, 1986–2001”: the outlined 15 surrounds the initials and the years.' },
  'asi-fifteen-years': { role: 'commemorative', evidence: 'Label “ASI fifteenth anniversary signature”, with “Fifteen years building BC’s high technology sector.”' },
  'iaf-25-years': { role: 'commemorative', evidence: 'Label “IAF 25th anniversary”; the lockup adds “25 YEARS 1996–2021”.' },
  'bcgs-centennial-1995': { role: 'commemorative', evidence: 'Label “100 years of geological surveying”: the centennial signature, 1895–1995.' },
  'bcgs-anniversary-2020': { role: 'commemorative', evidence: 'Label “125th anniversary seal”.' },
  'source-expanded-etsi-bc-annual-report-2026-20th-anniversary': { role: 'commemorative', evidence: 'Label “20th anniversary logo”: a gold 20 Years badge above the horizontal logo.' },
  'prince-george-centennial-2015': { role: 'commemorative', evidence: 'Label “Prince George centennial · 1915–2015”, with “Prince George Celebrates” below the 100.' },
  'recovered-north-cowichan-150-anniversary-2023': { role: 'commemorative', evidence: 'Label “North Cowichan · 150 anniversary mark, 2023”; notes “commemorative150 mark”.' },
  'source-recovered-forest-practices-board-30th': { role: 'commemorative', evidence: 'Label “Forest Practices Board — 30th anniversary lockup”.' },
  'ufv-40-years-2014': { role: 'commemorative', evidence: 'Label “University of the Fraser Valley · 40 years”: “40 YEARS” set above the signature.' },
  'ufv-cascades-30-years-2013': { role: 'commemorative', evidence: 'Label “UFV Cascades athletics · 30 years”, with a 1983–2013 ribbon.' },
  'bc-150-years': { role: 'commemorative', evidence: 'Label “BC 150 Years”; notes “The 2008 anniversary mark”.' },

  // ── Campaign and promotional marks ─────────────────────────────────────────────────────────────
  'tourism-prince-george-tour-the-city-2012': { role: 'campaign', evidence: 'Notes “The brown campaign lettering … followed by the bracketed tagline.”' },
  'pg-get-out-2013': { role: 'campaign', evidence: 'Notes “The campaign headline contains image effects”.' },
  'take-on-pg-2015': { role: 'campaign', evidence: 'Label “takeonPG.com · centennial campaign”.' },
  'alaska-highway-house-journey-2015': { role: 'campaign', evidence: 'Label “Start your Alaska Highway journey here · campaign”.' },
  'smithers-im-there-2014': { role: 'campaign', evidence: 'Notes “The I’m there. campaign”.' },
  'fort-st-john-compass-2013': { role: 'campaign', evidence: 'Label “… · visitor campaign”; notes “a visitor campaign design with a compass rose and its own slogan”.' },
  'taylor-district-script-2015': { role: 'campaign', evidence: 'Label “District of Taylor · visitor campaign script”.' },
  'municipal-clinton-walking-tour-2021-slogan': { role: 'campaign', evidence: 'Notes “the stacked Clinton promotional slogan” (“Where History Meets Adventure”).' },
  // The City's emblem is its logo; the Greenest City marks are a plan's, and stand beside it.
  'vancouver-talk-green-to-us': { role: 'campaign', evidence: 'Notes “the branding of the public engagement that shaped the Greenest City Action Plan.”' },
  'vancouver-greenest-city-2020': { role: 'campaign', evidence: 'Notes “the plan’s earlier name, with its 2020 target year”: the Greenest City Action Plan’s logo, not the City’s.' },
  'vancouver-greenest-city-colour': { role: 'campaign', evidence: 'Notes “The Greenest City logo beside the City emblem … The guide says the logo never appears without the emblem to its left.”' },
  'vancouver-greenest-city-2020-access-to-nature': { role: 'campaign', evidence: 'Notes “Greenest City 2020 set in one line with ‘Access to Nature’, one of the plan’s goal areas”.' },
  'kitimat-tourism-script-2013': { role: 'visitor', evidence: 'Label “Kitimat · white visitor wordmark”, from the town’s advertisement in the 2013 travel guide.' },
  'explore-bc-photo-collage-2015': { role: 'campaign', evidence: 'Notes “The tourism campaign’s white #EXPLOREBC headline crosses a collage of visitor photographs.”' },
  'recovered-ucc-fact-book-campaign-2003': { role: 'campaign', evidence: 'Label “UCC campaign lockup”; notes “campaign use”.' },

  // ── Event, sponsor and partner marks ───────────────────────────────────────────────────────────
  'firesmart-bc-training-summit': { role: 'event', evidence: 'Label “Wildfire Resiliency and Training Summit”: one of the guide’s event identities, beside the provincial signature.' },
  'pg-moose-winter-games-partner-2015': { role: 'partner', evidence: 'Label “Tourism Prince George × 2015 Canada Winter Games · community partner”.' },
  'nbcta-snbc-smithers-reverse-2015': { role: 'partner', evidence: 'Label “Northern British Columbia Region × Super, Natural BC · Smithers co-brand”.' },
  'nbcta-region-snbc-red': { role: 'partner', evidence: 'Notes “The red Northern British Columbia Region panel is paired with the oval Super, Natural British Columbia Canada mark.”' },

  // ── Agencies and departments with logos of their own ───────────────────────────────────────────
  'vancouver-public-library-2018': { role: 'agency', evidence: 'Date note “The guide (page 7) shows how partner and departmental logos are sized beside the City emblem.”' },
  'vancouver-police-department-2018': { role: 'agency', evidence: 'Date note “The guide (page 7) shows how partner and departmental logos are sized beside the City emblem.”' },
  'vancouver-economic-commission-2018': { role: 'agency', evidence: 'Date note “The guide (page 7) shows how partner and departmental logos are sized beside the City emblem.”' },
  'vancouver-park-board-2018': { role: 'agency', evidence: 'Date note “The guide (page 7) shows how partner and departmental logos are sized beside the City emblem.”' },
  'vancouver-fire-rescue-2018': { role: 'agency', evidence: 'Date note “The guide (page 7) shows how partner and departmental logos are sized beside the City emblem.”' },

  // ── Decorative and editorial graphics ──────────────────────────────────────────────────────────
  'nbcta-northeast-guide-2012': { role: 'decorative', evidence: 'Label “… section graphic”; notes “on a red editorial panel”.' },
  'nbcta-northwest-guide-2012': { role: 'decorative', evidence: 'Label “… section graphic”; notes “on a green editorial panel”.' },
  'nbcta-haida-gwaii-guide-2012': { role: 'decorative', evidence: 'Label “… section graphic”; notes “on a yellow editorial panel”.' },
  'nbcta-choices-ahead-2015': { role: 'decorative', evidence: 'Label “Choices Ahead · 2015 guide route icon”.' }
}

/**
 * A body's coat of arms, which it holds by grant beside whatever logo it uses. It keeps its place in
 * the collection, and can lead it, but a logo seen after it did not replace it. One belongs here
 * unless a source says the arms were the body's logo until then.
 */
export const COATS_OF_ARMS = {
  'municipal-duncan-coat-of-arms-colour': { evidence: 'Notes “The Canadian Heraldic Authority registered the arms on May 20, 2005”; seen in the City’s reports to 2026, beside its clock tower logo.' },
  'midway-coat-of-arms-2014-letterhead': { evidence: 'Date note “Letters patent for arms, supporters, flag and badge were granted June 15, 1994”; the 2014 date is a letterhead’s.' },
  'municipal-williams-lake-annual-report-2011-coat-of-arms': { evidence: 'Label “Williams Lake — Coat of arms”: supporters, shield and three scrolls, seen in 2012; no record says the badge replaced it.' },
  'source-recovered-municipal-chetwynd-website-logo': { evidence: 'Label “Chetwynd — District coat of arms”.' }
}

export const isCoatOfArms = (entry) => Object.hasOwn(COATS_OF_ARMS, entry?.id ?? '')

/** The roles a design can have. Anything not named here, or named nowhere, is the body's identity. */
export const MARK_ROLE_LABELS = {
  identity: 'Identity',
  commemorative: 'Anniversary mark',
  campaign: 'Campaign mark',
  visitor: 'Visitor mark',
  agency: 'Agency or department',
  event: 'Event mark',
  partner: 'Partner co-brand',
  company: 'Group company',
  industry: 'Industry brand',
  decorative: 'Editorial graphic'
}

/** Where each kind of secondary mark is shown on its collection's page, in this order. */
export const SECONDARY_SECTIONS = [
  { id: 'secondary-commemorative', label: 'Anniversary and commemorative marks', roles: ['commemorative'] },
  { id: 'secondary-campaign', label: 'Campaign, visitor and promotional marks', roles: ['campaign', 'visitor'] },
  { id: 'secondary-agency', label: 'Agencies and departments', roles: ['agency'] },
  { id: 'secondary-event', label: 'Event, sponsor and partner marks', roles: ['event', 'partner'] },
  { id: 'secondary-company', label: 'Marks of the group’s other companies', roles: ['company'] },
  { id: 'secondary-industry', label: 'Industry brands it has used', roles: ['industry'] },
  { id: 'secondary-decorative', label: 'Decorative and editorial graphics', roles: ['decorative'] }
]

const knownRole = (role) => (role && Object.hasOwn(MARK_ROLE_LABELS, role) ? role : undefined)

/** A gallery entry's role: its own, its files' records', or the map's, else identity. */
export const markRoleOf = (entry) => {
  if (!entry) return 'identity'
  const ids = [entry.id, entry.asset?.id, ...(entry.versions ?? []).map((version) => version.id)]
  return knownRole(entry.markRole) ?? knownRole(entry.asset?.markRole) ??
    (entry.versions ?? []).map((version) => knownRole(version.markRole)).find(Boolean) ??
    ids.map((id) => MARK_ROLES[id]?.role).find(Boolean) ?? 'identity'
}

export const isIdentityMark = (entry) => markRoleOf(entry) === 'identity'

/** The identity designs first, then the secondary marks, each keeping its own order. */
export const identityFirst = (entries = []) => [
  ...entries.filter(isIdentityMark),
  ...entries.filter((entry) => !isIdentityMark(entry))
]

/** The designs a cover can be chosen from: the identity designs, or every design when none is one. */
export const coverCandidates = (entries = []) => entries.some(isIdentityMark) ? entries.filter(isIdentityMark) : entries

/**
 * A gallery collection with its secondary marks after its identity: each entry carries its role, the
 * cover and shelf specimen are identity designs when the collection holds one, and a collection laid
 * out as a list gains a section for each kind of secondary mark it holds. A mark its body's record
 * already places in a section stays there; a collection laid out by eras keeps its eras, each with
 * its identity designs first.
 */
export const withMarkRoles = (collection) => {
  const all = collection.eras ? collection.eras.flatMap((era) => era.entries) : (collection.entries ?? [])
  // An entry object can be shared by several collections; its role is its design's, so it is the same in each.
  for (const entry of all) {
    const role = markRoleOf(entry)
    if (role !== 'identity') entry.markRole = role
  }
  if (!all.some((entry) => entry.markRole)) return collection

  const candidates = coverCandidates(all)
  const inCollection = (id) => all.find((entry) => entry.id === id)
  const cover = collection.cover && !candidates.includes(inCollection(collection.cover)) && inCollection(collection.cover)
    ? candidates[0]?.id : collection.cover
  const shelfSpecimen = collection.shelfSpecimen && !candidates.includes(inCollection(collection.shelfSpecimen))
    ? undefined : collection.shelfSpecimen
  // Each list keeps its own order otherwise: a collection that leads with its cover already does.
  if (collection.eras) {
    return { ...collection, cover, shelfSpecimen, eras: collection.eras.map((era) => ({ ...era, entries: identityFirst(era.entries) })) }
  }

  const placed = new Set((collection.artworkSections ?? []).flatMap(({ entries }) => entries))
  const loose = all.filter((entry) => entry.markRole && !placed.has(entry))
  const added = SECONDARY_SECTIONS.map(({ roles, ...section }) => ({
    ...section, secondary: true, entries: loose.filter((entry) => roles.includes(entry.markRole))
  })).filter(({ entries }) => entries.length)
  return {
    ...collection, cover, shelfSpecimen,
    entries: identityFirst(collection.entries ?? []),
    ...(collection.artworkSections || added.length
      ? { artworkSections: [...(collection.artworkSections ?? []), ...added] } : {})
  }
}

/**
 * A gallery collection with what the register says is not a logo (logoFamilies.js) in `applications`,
 * for a section of its own on the page. One its body's record already places in a section stays there.
 * The cover and shelf specimen are logos wherever the collection holds one.
 */
export const withApplications = (collection) => {
  const all = collection.eras ? collection.eras.flatMap((era) => era.entries) : (collection.entries ?? [])
  if (all.every(isLogo)) return collection
  const own = (collection.artworkSections ?? []).filter(({ secondary }) => !secondary)
  const placed = new Set(own.flatMap(({ entries }) => entries))
  const applications = all.filter((entry) => !isLogo(entry) && !placed.has(entry))
  const logos = all.filter(isLogo)
  const held = (id) => all.find((entry) => entry.id === id)
  const shown = (id) => !held(id) || isLogo(held(id))
  const sections = (collection.artworkSections ?? []).map((section) => (section.secondary
    ? { ...section, entries: section.entries.filter(isLogo) } : section)).filter(({ secondary, entries }) => !secondary || entries.length)
  const cover = shown(collection.cover) || !logos.length ? collection.cover
    : held(collection.shelfSpecimen) && shown(collection.shelfSpecimen) ? collection.shelfSpecimen : preferredEntry(coverCandidates(logos)).id
  return {
    ...collection, cover,
    shelfSpecimen: shown(collection.shelfSpecimen) && collection.shelfSpecimen !== cover ? collection.shelfSpecimen : undefined,
    ...(collection.artworkSections ? { artworkSections: sections } : {}),
    ...(applications.length ? { applications } : {})
  }
}
