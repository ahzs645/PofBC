// Which gallery entries are one logo. A body's files are kept as an entry per artwork, so one logo can
// be several entries: stacked and horizontal, colour and reversed, with and without its tagline. The
// register (logoFamilies.json) says which those are, as reviewed one collection at a time, with what
// shows it. It is the only record that joins two entries, or marks one as not a logo:
//
//  - a family has the same emblem drawing and the same lettering, rearranged or recoloured. A redrawn
//    emblem, a new typeface, a new name or a new concept is another logo;
//  - an application is the identity in use or artwork that is no logo: a poster, a card, a type specimen;
//  - `unsure` keeps the look-alikes the review could not settle. They stay separate logos.
//
// Entry IDs, files and addresses do not change; an entry named nowhere here is a logo of its own.
import register from './logoFamilies.json' with { type: 'json' }

export const LOGO_FAMILIES = register.families
export const LOGO_APPLICATIONS = register.applications
export const UNSETTLED_LOGOS = register.unsure

const families = new Map(LOGO_FAMILIES.flatMap((family) => family.members.map(({ entry }) => [entry, family])))
const applications = new Map(LOGO_APPLICATIONS.map((application) => [application.entry, application]))

/** The family an entry belongs to, or undefined for a logo held as one entry. */
export const familyOf = (entry) => families.get(entry?.id)

/** What an entry that is not a logo is: { kind, evidence }, or undefined for a logo. */
export const applicationOf = (entry) => applications.get(entry?.id)

export const isLogo = (entry) => !applications.has(entry?.id)

/** What entries count as the same logo by: their family, or themselves. */
export const logoKeyOf = (entry) => familyOf(entry)?.id ?? `entry:${entry.id}`

/** An entry's place in its family: its layout, colour and any difference in wording. */
export const memberOf = (entry) => familyOf(entry)?.members.find((member) => member.entry === entry.id)

const isSourceVector = ({ kind, asset }) => kind === 'collected' && asset?.isVector && !asset.containsRaster && !asset.reconstruction

/**
 * The entry that stands for a logo: the one its collection leads with, then held source vector
 * artwork, then a drawing, then the first in the register (AGENTS.md, "Gallery artwork").
 */
export const preferredEntry = (entries, collection) =>
  entries.find(({ id }) => id === collection?.cover) ??
  entries.find(({ id }) => id === collection?.shelfSpecimen) ??
  entries.find((entry) => isSourceVector(entry)) ??
  entries.find(({ kind, asset }) => kind !== 'collected' || asset?.isVector) ??
  entries[0]

const sentence = (text = '') => text.replace(/^./, (letter) => letter.toUpperCase())

const COLOUR = 'colou?r|black|white|revers\\w*|monochrome|greyscale|gr[ae]y|blue|navy|teal|turquoise|green|lime|sage|seafoam|red|rust|russet|brown|orange|gold|yellow|purple|magenta|cream|charcoal|silver|metallic'
const NAMES_COLOUR = new RegExp(`\\b(?:${COLOUR})\\b`, 'i')
const ONLY_COLOUR = new RegExp(`^(?:(?:${COLOUR}|full|solid|all|pale|dark|light|slate|flat|vivid|warm|semi|and|on|with|positive|lettering|symbol|name|panel|emblem|star)(?:[ -]|$))+$`, 'i')

/** The colour a file's version label names ("Solid black · 2018 guide"), or undefined for one that names a kind of file. */
export const colourNamed = (label = '') => {
  const part = label.split(/ · |, | — /).find((each) => NAMES_COLOUR.test(each))
  if (!part) return undefined
  const words = part.replace(/\s*\(.*\)$/, '')
  if (/^(?:full[ -])?colou?r(?: positive)?$|^vivid colour$/i.test(words)) return 'Full colour'
  if (/^(?:solid |all )?black(?: positive)?$/i.test(words)) return 'Black'
  if (/^(?:solid |all )?white$/i.test(words)) return 'White'
  if (/^revers(?:e|ed)$/i.test(words)) return 'Reversed'
  if (ONLY_COLOUR.test(words)) return sentence(words)
  // A colour within a longer description: the plain ones, and nothing for the rest.
  return /revers/i.test(words) ? 'Reversed' : /\bblack\b/i.test(words) ? 'Black' : /\bwhite\b/i.test(words) ? 'White' : /monochrome/i.test(words) ? 'Monochrome'
    : /colou?r/i.test(words) ? 'Full colour' : undefined
}
const colourLabel = (colour) => sentence(/^(?:reverse|reversed)$/i.test(colour) ? 'reversed' : colour)

/** A member's layout, with its wording where that is all that tells it from another ("With programme name: Go Electric"). */
const layoutLabel = ({ members }, member) => {
  const alike = members.filter(({ layout, colour }) => layout === member.layout && colour === member.colour)
  const reworded = members.some(({ layout, text }) => layout === member.layout && alike.length > 1 && text !== member.text)
  return sentence(member.layout) + (reworded && member.text ? `: ${member.text.replace(/^adds /, '')}` : '')
}

/** Labels that repeat within a layout and colour, each with what tells it apart: its design, else its format. */
const toldApart = (setups) => {
  const sharing = (setup, key) => setups.filter((each) => each.layout === setup.layout && each.colour === setup.colour && key(each) === key(setup))
  const byDesign = setups.map((setup) => (sharing(setup, ({ label }) => label).some(({ entry }) => entry !== setup.entry)
    ? { ...setup, label: `${setup.label} · ${setup.entry.label}` } : setup))
  return byDesign.map(({ format, ...setup }) => ({ ...setup,
    label: format && sharing(setup, ({ label }) => label).length > 1 ? `${setup.label} · ${format.toUpperCase()}` : setup.label }))
}

/**
 * A family's versions as the choices on its page: each file of each of its entries, with the layout
 * and colour it shows. `label` tells apart files that share both. Entries with controls of their own
 * (a palette, the generator's colours) are one choice each, and keep those controls.
 * @returns {{key: string, entry: object, version: string | null, layout: string, colour: string, label: string}[]}
 */
export const setupsOf = (family, entries) => toldApart(family.members.flatMap((member) => {
  const entry = entries.find(({ id }) => id === member.entry)
  if (!entry) return []
  const base = { entry, layout: layoutLabel(family, member), colour: colourLabel(member.colour) }
  const files = entry.kind === 'collected' && !entry.paletteGroup && entry.versions
  if (!files) return [{ ...base, key: entry.id, version: null, label: sentence(member.text ?? entry.label) }]
  // The entry's default leads, then its other vectors, so a colour opens in its best artwork.
  const rank = (file) => (file.id === entry.asset.id ? 0 : file.isVector && !file.containsRaster ? 1 : 2)
  return [...files].sort((a, b) => rank(a) - rank(b)).map((file) => {
    const own = file.id === entry.asset.id
    const named = own ? undefined : file.setupColour ?? colourNamed(file.versionLabel)
    // "Colour" beside a family's own fuller words for it ("Blue and tan") is that same colour.
    const colour = !named || (named === 'Full colour' && !/^(?:reverse|white|black|grey)/i.test(member.colour)) ? base.colour : colourLabel(named)
    return { ...base, key: file.id, version: own ? null : file.id, colour, format: file.format,
      label: file.recreated ? 'Recreated' : sentence(file.versionLabel ?? member.text ?? file.label) }
  })
}))

// A design can keep the original file's ID when a better vector takes the
// lead. Only a deliberate choice of that file should bypass the new default.
const opensDesign = (entry, id) => id === entry.id || id === entry.asset?.reconstructionOf
export const setupAddress = ({ entry, version }) => ({
  mark: version ?? entry.id, asFile: Boolean(version && opensDesign(entry, version))
})

/** The active version of a standalone mark. Older links can name the scan a drawing superseded. */
export const versionAt = (entry, requested, asFile = false) =>
  !asFile && opensDesign(entry, requested) ? null : entry.versions?.find(file => file.id === requested)?.id ?? null

export const setupAt = (setups, entry, requested, asFile = false) =>
  ((asFile || requested !== entry.id) && setups.find(({ key }) => key === requested)) ||
  setups.find((setup) => setup.entry.id === entry.id && setup.version === null) || setups[0]

/** The closest setup to the open one with another layout or colour, keeping the rest where it can. */
export const nextSetup = (setups, open, change) => {
  const wanted = { ...open, ...change }
  const [[key, value]] = Object.entries(change)
  const other = key === 'layout' ? 'colour' : 'layout'
  const having = setups.filter((setup) => setup[key] === value)
  return having.find((setup) => setup[other] === wanted[other] && setup.entry.id === open.entry.id) ??
    having.find((setup) => setup[other] === wanted[other]) ??
    having.find((setup) => setup.version === null) ?? having[0] ?? open
}
