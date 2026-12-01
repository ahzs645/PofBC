// Reconstructed from the supplied photograph. Historical wording is a transcription of the
// object, not a claim about current law. No exact printing date or original typeface is established.
import { POSTERS } from '../catalogue.js'

export const FIRE_NOTICE_SOURCE = {
  label: 'BC Forest Service Centenary Society · Historical Image Gallery, item 487, supplied by Daryl Crowley',
  href: 'https://bcfs100.for.gov.bc.ca/bscripts/gallery-expanded-view.asp?item_id=487'
}

const BODY_FONT_SOURCE = {
  label: 'Impallari Type · Libre Franklin, the reconstruction’s body-text substitute',
  href: 'https://github.com/impallari/Libre-Franklin'
}
export const FIRE_NOTICE_ARMS_SOURCE = {
  label: 'PofBC · manually reconstructed arms from the 1960 Provincial Museum report',
  href: 'https://github.com/ahzs645/PofBC/blob/bbc92b8e64bb67c206508a672323a0a666b869ea/artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg'
}

const ORDER = ['overview', 'headline', 'duty', 'authority', 'rates', 'board', 'crest', 'imprint', 'frame']

export const FIRE_NOTICE_PANEL = {
  id: 'fire-notice',
  order: ORDER,
  regions: ORDER.slice(1),
  spotlight: { keep: ['fn-paper'] },
  parts: {
    overview: {
      label: 'Whole notice',
      box: POSTERS['fire-notice'].view,
      pad: 0.04,
      panel: {
        eyebrow: 'British Columbia Forest Service · undated notice',
        heading: 'FIRE NOTICE!',
        lede: 'A tall black heading calls people to fight forest fires. Beneath it, a wage table and rules for meals spell out what that work would pay.',
        blocks: [
          { facts: [
            ['Source', '285 × 380 pixel photograph; matched to Centenary Society gallery item 487'],
            ['Photo credit', 'Daryl Crowley, as credited by the gallery'],
            ['Date', 'Unknown in the source catalogue'],
            ['Status', 'Vector reconstruction from the photograph'],
            ['Original typefaces', 'Not identified'],
            ['Reported sheet size', 'Approximately 12 × 17 inches, according to the gallery'],
            ['Drawing', '1000 × 1400 units on a rectified page']
          ] },
          'The layout, visible words and hierarchy follow the photograph. The heading is manually drawn; the body copy uses fitted Libre Franklin outlines. The page is flattened and its border regularized, with the photographed stains, folds and missing edges left out.',
          { note: 'The heraldic device reuses a related PofBC reconstruction; the exact engraving is unverified. Two tiny captions beneath the device remain unreadable and are omitted. The gallery’s upload date, 1 January 2012, is not the notice’s printing date.' },
          { sources: [FIRE_NOTICE_SOURCE] }
        ]
      }
    },
    headline: {
      label: 'Headline', hint: 'the narrow FIRE NOTICE! capitals',
      box: { x: 73, y: 220, w: 850, h: 176 }, pad: 0.07,
      layer: '#fn-headline', hit: 'letters',
      panel: {
        eyebrow: 'Display lettering', heading: 'FIRE NOTICE!',
        lede: 'Heavy, very narrow capitals make the heading the largest and darkest part of the sheet.',
        blocks: [
          'The repeated letters share manually constructed glyphs, with their counters, stroke widths and spacing fitted to the photographed headline. Each letter remains a separate vector shape.',
          { facts: [
            ['Method', 'Constructed paths, fitted to the reference'],
            ['Reconstruction font', 'PofBC Fire Notice Display'],
            ['Supported characters', 'C E F I N O R T, an exclamation mark and a space'],
            ['Original face', 'Unverified; resemblance to a condensed gothic is not a font identification']
          ] },
          'The accompanying font contains only the characters evidenced by this headline. It is a reusable reconstruction of those letters, not a complete historical type family.'
        ]
      }
    },
    duty: {
      label: 'Call to service', hint: 'the paragraph beneath the title',
      box: { x: 69, y: 439, w: 855, h: 88 }, pad: 0.1,
      layer: '#fn-duty', hit: 'letters',
      panel: {
        eyebrow: 'The notice’s instruction', heading: '“When called upon to do so”',
        lede: 'The first paragraph says that everybody has a duty to fight fire when called upon, and names a penalty for refusing or failing to help.',
        blocks: [
          'It is the duty of everybody to fight fire when called upon to do so. Section 118 of the “Forest Act.” Penalty for refusing or failing to render assistance when called on to do so, $25 to $300.',
          { note: 'This is the notice’s historical wording. The section number is read as 118 and the upper penalty as $300 from the small photograph; a higher-resolution source is needed to confirm these readings and the punctuation.' },
          'This paragraph and the board rules use Libre Franklin at weight 700, fitted to the reference. The font is a modern substitute, not an identification of the original face.',
          { sources: [FIRE_NOTICE_SOURCE, BODY_FONT_SOURCE] }
        ]
      }
    },
    authority: {
      label: 'Authority paragraph', hint: 'who proclaimed the hourly rates',
      box: { x: 69, y: 589, w: 855, h: 175 }, pad: 0.08,
      layer: '#fn-authority', hit: 'letters',
      panel: {
        eyebrow: 'The wage proclamation', heading: 'Standard rates throughout British Columbia',
        lede: 'The paragraph attributes the rates to a proclamation by the Lieutenant-Governor in Council.',
        blocks: [
          'The Lieutenant-Governor in Council has proclaimed the following rates of pay per hour to be standard throughout British Columbia for fighting Forest Fires:',
          'The photograph gives no readable order number or date. These words alone do not identify the particular proclamation.',
          { sources: [FIRE_NOTICE_SOURCE] }
        ]
      }
    },
    rates: {
      label: 'Hourly rates', hint: '25, 30 and 40 cents',
      box: { x: 69, y: 789, w: 855, h: 211 }, pad: 0.06,
      layer: '#fn-rates', hit: 'letters',
      panel: {
        eyebrow: 'The pay table', heading: 'Three jobs, three hourly rates',
        lede: 'The broad, bold lines for wages are the notice’s second visual emphasis after the headline.',
        blocks: [
          { facts: [
            ['Fire-fighters', '25 cents per hour'],
            ['Straw-bosses', '30 cents per hour'],
            ['Foremen', '40 cents per hour']
          ] },
          'The job names, hyphens, dot punctuation and repeated “cents.” follow the photographed table. The rates and authority paragraph use Libre Franklin at weight 650, with line widths and spacing fitted to the photograph.',
          { note: 'These are the rates printed on this object. No exact year has been assigned from the amounts.' },
          { sources: [FIRE_NOTICE_SOURCE, BODY_FONT_SOURCE] }
        ]
      }
    },
    board: {
      label: 'Board deductions', hint: 'meals, the first day and the last day',
      box: { x: 69, y: 1049, w: 855, h: 287 }, pad: 0.06,
      layer: '#fn-board', hit: 'letters',
      panel: {
        eyebrow: 'The small print', heading: 'What comes off the wages',
        lede: 'The lower paragraph says that board supplied by the Forest Service is charged against wages, with exceptions for the first and last days.',
        blocks: [
          { facts: [
            ['Board', 'One dollar per day for each day’s board supplied'],
            ['First day', 'No charge if less than a full day’s board is supplied'],
            ['Last day', '35 cents per meal if fewer than three meals are supplied'],
            ['Missed meals', 'No allowance beyond the stated first- and last-day exceptions']
          ] },
          'FIRST DAY and LAST DAY are set in capitals within the paragraph. The last-day figure is read as 35 cents, distinct from the 25-cent fire-fighter wage above.',
          { sources: [FIRE_NOTICE_SOURCE] }
        ]
      }
    },
    crest: {
      label: 'Heraldic device', hint: 'the small mark above the headline',
      box: { x: 421, y: 48, w: 155, h: 105 }, pad: 0.1,
      layer: '#fn-crest', hit: 'shape',
      panel: {
        eyebrow: 'The head of the notice', heading: 'A provisional heraldic component',
        lede: 'The reconstruction places related historical British Columbia arms over the heading: a stag and ram support a shield beneath a crowned lion.',
        blocks: [
          'This component reuses PofBC’s manually constructed arms following the 1960 Provincial Museum annual report, printed in 1961, through the existing Rule of the Road adaptation. Its use here is a compositional approximation.',
          'The photograph establishes the mark’s position and broad silhouette. It does not resolve the supporters, crown, shield charges or inscriptions well enough to authenticate the exact engraved block. The two tiny captions beneath it remain unresolved and are omitted.',
          { note: 'This related reconstruction is not the notice’s recovered source vector and does not date the notice to 1960 or 1961.' },
          { sources: [FIRE_NOTICE_SOURCE, FIRE_NOTICE_ARMS_SOURCE] }
        ]
      }
    },
    imprint: {
      label: 'Printer’s code', hint: 'the catalogue’s reading of the bottom-right line',
      box: { x: 797, y: 1340, w: 126, h: 12 }, pad: 0.2,
      layer: '#fn-imprint', hit: 'letters',
      panel: {
        eyebrow: 'The small imprint', heading: 'F.B. 338 – 1500-531-5404',
        lede: 'The Centenary Society’s gallery caption records this code in the bottom-right corner of the notice.',
        blocks: [
          'The reconstruction uses the catalogue’s transcription. The supplied photograph alone does not resolve every character in this line.',
          { note: 'The code’s meaning has not been established. It is not used here as evidence of an exact printing date.' },
          { sources: [FIRE_NOTICE_SOURCE] }
        ]
      }
    },
    frame: {
      label: 'Border and rules', hint: 'the rectangular frame and two short dividers',
      box: { x: 26, y: 26, w: 948, h: 1348 }, pad: 0.03,
      layer: '#fn-border, #fn-rules', hit: 'shape',
      panel: {
        eyebrow: 'The arrangement', heading: 'A border and two short rules',
        lede: 'One rectangular frame encloses the notice, while short horizontal rules separate the opening instruction, wages and deductions.',
        blocks: [
          'The reconstruction straightens the photographed frame and uses a clean, uniform paper colour. That colour represents the supplied image’s warm paper; the original stock and ink specification are unknown.'
        ]
      }
    }
  }
}
