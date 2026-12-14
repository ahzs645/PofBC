// A gallery entry's artwork as SVG markup (or an image for a collected file), as its tile draws it:
// on the page's ground in the page's theme, or on a ground of its own. Shared by the gallery and the
// government panel's logo card, which loads it only when a body with logos is opened.

import { renderFlagSvg } from '../flag/renderFlagSvg.js'
import { renderCurrentHydroSvg, renderHydroMarkSvg } from '../hydro/hydroMarks.js'
import { HYDRO_PRESETS, hydroDefaults } from '../hydro/hydroLayout.js'
import { renderHydroSvg } from '../hydro/renderHydroSvg.js'
import { renderOneOffSvg } from './renderOneOff.js'
import { pageColoursFor } from './pageColours.js'
import { ONE_OFF_MARKS } from '../assets/oneOffMarks.js'
import { TRANSPARENT } from '../logo/logoColors.js'
import { renderCurrentSvg } from '../current/currentMarks.js'
import { darkPageInks, renderReconstructionSvg, renderSuppliedSvg } from './renderSupplied.js'
import { assetUrl } from './collectedCollections.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import { collectedPreviewFile } from './collectedPalettes.js'

/**
 * A collected file's display copy for a theme (see scripts/build_collected_display.py): its ground
 * taken out, trimmed to the logo, and redrawn where its ink would vanish into the page. Null for a
 * file that has none yet — raster files are still shown as found, on a plate.
 */
export const collectedDisplay = (asset, theme = 'light') => COLLECTED_DISPLAY[asset.id]?.[theme === 'dark' ? 'dark' : 'light'] ?? null

export const suppliedPreviewFile = (entry, version, theme) => {
  if (!entry.themedPreview || version !== entry.mark) return undefined
  const display = COLLECTED_DISPLAY[version]?.[theme]
  return display?.preserveCanvas ? assetUrl(display.file) : undefined
}

// A design and each of its poses follow the page theme. An explicitly chosen ink can
// need its published ground, in which case only the artwork gets that backing.
export const collectedDetailPreview = (asset, theme, sourceVersionSelected = false) => {
  const chosenSource = sourceVersionSelected && !asset.pose && !asset.reconstructionOf && !asset.reconstruction
  const sourceGround = asset.sourceGround ?? (asset.darkBackground ? 'dark' : 'light')
  const themeCopy = collectedDisplay(asset, theme)
  const keepSourceColour = chosenSource && sourceGround !== theme &&
    (asset.sourceGround || (themeCopy?.recoloured && !themeCopy.palette))
  const copy = keepSourceColour ? collectedDisplay(asset, sourceGround) : themeCopy
  const showOriginal = chosenSource && copy?.recoloured && !copy.palette
  const display = showOriginal ? null : copy
  const ground = keepSourceColour ? sourceGround : display?.plate ? 'light' : undefined
  return { file: display?.file ?? collectedPreviewFile(asset), display, ground, themed: Boolean(themeCopy) }
}

// Cards and mark pages use the same preferred artwork and its designated reverse, if any.
export const defaultCollectedAsset = (entry, theme) =>
  (theme === 'dark' && entry.asset.darkVariant && entry.versions?.find((version) => version.id === entry.asset.darkVariant)) || entry.asset

const tileAsset = (entry, theme) => {
  if (entry.asset.darkVariant) return defaultCollectedAsset(entry, theme)
  if (COLLECTED_DISPLAY[entry.asset.id]) return entry.asset
  return entry.versions?.find((version) => {
    const display = COLLECTED_DISPLAY[version.id]
    return version.reconstructionOf === entry.asset.id && version.isVector && display && !display.light.plate && !display.dark.plate
  }) ?? entry.asset
}

/**
 * How tall a trimmed logo is drawn, as a share of its tile's height, so that a long wordmark and a
 * square emblem look about the same size: equal area, rather than equal height, with a floor so a
 * very long one stays legible. Logos up to a little over twice as wide as tall fill the height.
 */
export const logoScale = (aspect) => Math.round(Math.min(1, Math.max(0.42, Math.sqrt(2.4 / aspect))) * 1000) / 1000

/**
 * What a card shows: the entry drawn for the page it sits on — no ground of its own, in the version
 * its identity sanctions for a light or a dark page (see pageColours.js). BC Hydro's 1961
 * signatures take their white form on dark, as the manual's reverse forms do. The exceptions keep
 * their ground because the ground is the point: the 1961 manual's backgrounds and vehicles, and
 * BC Hydro's current colourways, each of which is defined by what it sits on.
 */
export const tileArt = (entry, theme = 'light', { cover = false } = {}) => {
  if (entry.kind === 'reconstruction') {
    return renderReconstructionSvg(entry.variants[0], { ink: theme === 'dark' ? '#ffffff' : undefined, clearSpace: 0.02 }).svg
  }
  if (entry.kind === 'collected') {
    const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const asset = tileAsset(entry, theme)
    const display = collectedDisplay(asset, theme)
    if (display) {
      return `<img class="gallery__collected-image gallery__collected-image--clean" src="${escape(assetUrl(display.file))}" alt="${escape(entry.label)}" loading="lazy"` +
        (asset.reconstruction ? ' title="Vector reconstruction"' : '') +
        ` style="--logo-scale: ${logoScale(display.aspect)}"${display.plate ? ' data-plate="true"' : ''} />`
    }
    return `<img class="gallery__collected-image" src="${escape(assetUrl(collectedPreviewFile(asset)))}" alt="${escape(entry.label)}" loading="lazy" data-dark="${asset.darkBackground ? 'true' : 'false'}" />`
  }
  if (entry.kind === 'artwork') {
    const printed = ONE_OFF_MARKS[entry.mark].printed
    return renderOneOffSvg({ id: entry.mark, colours: pageColoursFor(printed, theme), sun: 'glow', clearSpaceFactor: 0.02 }).svg
  }
  // The Crown corporations' marks are drawn as supplied: on dark, one supplied reversed takes that
  // version, and any other its page reversal (darkPageInks), with no ground of its own.
  if (entry.kind === 'supplied') {
    const dark = theme === 'dark'
    const id = dark && entry.reverse ? entry.reverse : entry.mark
    const inks = dark && !entry.reverse ? darkPageInks(id, entry.onDark) : null
    return renderSuppliedSvg({ id, inks, previewFile: suppliedPreviewFile(entry, id, theme), clearSpace: 0.02 }).svg
  }
  // Remade in the current identity: drawn by the generator's current era, reversed on dark.
  if (entry.kind === 'current') {
    return renderCurrentSvg({ text: entry.text, variant: theme === 'dark' ? 'reverse' : 'colour', clearSpaceFactor: 0.02 })
  }
  if (entry.kind === 'flag') {
    const dark = theme === 'dark'
    return renderFlagSvg({
      ...entry.draw,
      letterColor: dark ? '#ffffff' : '#10069f',
      textColor: dark ? '#ffffff' : '#10069f',
      flagPalette: dark ? 'ink' : 'official',
      background: TRANSPARENT,
      clearSpaceFactor: 0.02
    }).svg
  }
  if (entry.kind === 'hydro') {
    const settings = hydroDefaults(entry.preset)
    const signature = HYDRO_PRESETS[entry.preset]?.group === 'signature'
    return renderHydroSvg(signature && theme === 'dark' ? { ...settings, mode: 'white' } : settings, { metadata: false, width: 480 }).svg
  }
  if (entry.mark === '1990') return renderHydroMarkSvg({ id: 'bc-hydro-1990', clearSpace: 0.08, background: TRANSPARENT, width: 480 }).svg
  // A collection's cover stands for the whole identity, so it takes the page's version of it.
  if (cover) return renderCurrentHydroSvg({ variant: theme === 'dark' ? 'reverse' : 'colour', background: TRANSPARENT, clearSpace: 0.08, width: 480 }).svg
  return renderCurrentHydroSvg({ variant: entry.variant, clearSpace: 1 / 3, width: 480 }).svg
}

/**
 * An identity the generator draws, as an era of a timeline shows it: the mark alone, with no
 * ministry set beside it, in its colours on the light page and reversed on the dark one.
 * Null for an identity it has no drawing of here.
 */
export const generatorArt = (generator, theme = 'light') => {
  const dark = theme === 'dark'
  if (generator?.era === 'flag') {
    return renderFlagSvg({
      letterColor: dark ? '#ffffff' : '#10069f',
      textColor: dark ? '#ffffff' : '#10069f',
      flagPalette: dark ? 'ink' : 'official',
      background: TRANSPARENT,
      clearSpaceFactor: 0.02
    }).svg
  }
  if (generator?.era === 'current') {
    return renderCurrentSvg({ text: '', variant: dark ? 'reverse' : 'colour', clearSpaceFactor: 0.02 })
  }
  return null
}

/** Whether a card draws on the page's ground, or keeps a ground of its own. */
export const onPage = (entry, theme = 'light') => entry.kind === 'reconstruction' || (entry.kind === 'collected' && Boolean(COLLECTED_DISPLAY[tileAsset(entry, theme).id])) || entry.kind === 'artwork' || entry.kind === 'current' || entry.kind === 'flag' || entry.kind === 'supplied' || entry.mark === '1990' ||
  (entry.kind === 'hydro' && HYDRO_PRESETS[entry.preset]?.group === 'signature')
