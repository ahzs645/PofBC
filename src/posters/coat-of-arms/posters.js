// The Coat of Arms of British Columbia, read part by part as the Legislative Assembly's fact sheet
// for students reads it. Data only: the drawing is attached in ./index.js.
//
// The drawing is the 1987 achievement from Wikimedia Commons (Leonid 2 and others, CC BY-SA 3.0),
// held unchanged in research/identity/arms-acquisition-2026-11-16. Its shapes are split into the
// parts below by artwork/posters/coat-of-arms/source/split_layers.py, each shape tagged with its
// part as a class (coa-lion, coa-crown, ...), so a part's layer is a class selector. The shield's
// frame (coa-shield) is lit with whichever part of the shield is open.
//
// Every part answers one callout on the fact sheet and quotes it; the register's blazon and its own
// reading of the symbols are added where they say something the sheet does not.

import { POSTERS } from '../catalogue.js'
import { withStories } from '../stories.js'
import { ERA_POSTERS } from './eras.js'

const FACT_SHEET = {
  label: 'Legislative Assembly of British Columbia, Parliamentary Education Office · The Coat of Arms of British Columbia, fact sheet, June 2025',
  href: 'https://www.leg.bc.ca/sites/default/files/images/pdf/peo/The-Coat-of-Arms-Fact-Sheet-English.pdf'
}
const REGISTER = {
  label: 'Canadian Heraldic Authority · Public Register of Arms, Flags and Badges, Vol. II, p. 3: Province of British Columbia',
  href: 'https://www.gg.ca/en/heraldry/public-register/project/1406'
}
const DRAWING = {
  label: 'Wikimedia Commons · Coat of arms of British Columbia.svg, by Leonid 2, corrected by Andrew Yong and optimized by HapHaxion (CC BY-SA 3.0)',
  href: 'https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_British_Columbia.svg'
}
const ARMS_LINK = {
  label: 'Province of British Columbia, in Coats of Arms',
  note: 'Coats of Arms · the full blazon, the register’s reading of each symbol, and the arms from the 1895 design to the 1987 grant',
  to: { view: 'arms', holder: 'british-columbia' }
}
const part = (id) => ({ view: 'posters', poster: 'coat-of-arms', part: id })

const SHEET = (words) => `The fact sheet: ${words}`

const PARTS = {
  overview: {
    label: 'Whole coat of arms',
    box: POSTERS['coat-of-arms'].view,
    pad: 0.04,
    panel: {
      eyebrow: 'Province of British Columbia · coat of arms',
      heading: 'The Coat of Arms of British Columbia',
      lede: 'The full achievement: a crowned lion on a crown, a helmet with red and white mantling, a shield of the Union Flag over a setting sun and waves, an elk and a bighorn ram either side, and the motto on a scroll among dogwoods.',
      blocks: [
        { facts: [
          ['Shield and motto', 'granted 31 March 1906, College of Arms, London'],
          ['Crest, supporters and dogwood', 'granted 15 October 1987'],
          ['In Canada', 'registered 17 April 1990, Canadian Heraldic Authority, Vol. II, p. 3'],
          ['Read with', 'the Legislative Assembly’s fact sheet for students, June 2025: ten callouts round a painting of the arms'],
          ['Drawing', 'Leonid 2’s vector on Wikimedia Commons, first uploaded in 2015, corrected in 2021 and optimized in 2022; its 368 shapes split into the parts named here, none of them redrawn']
        ] },
        'Each part answers one callout on the fact sheet and quotes it. The register’s blazon, the formal description in heraldic terms, and the register’s own reading of the symbols are added where they say something the sheet does not.',
        { figure: 'fact-sheet', alt: 'The English page of the fact sheet: a painting of the arms with ten callouts', caption: 'The English page of the Parliamentary Education Office’s fact sheet, June 2025. A French page follows it with the same ten callouts.' },
        { note: 'The drawing is a community rendering, not the Province’s artwork, and it differs in detail from the painting on the fact sheet: the animals’ poses, the scroll and the dogwoods are drawn differently. The design they show is the same.' },
        { sources: [FACT_SHEET, REGISTER, DRAWING] },
        { links: [
          { label: POSTERS['coat-of-arms-1895'].title, note: 'Posters · the Province’s first arms, with the flag under the sun', to: { view: 'posters', poster: 'coat-of-arms-1895' } },
          { label: POSTERS['coat-of-arms-1906'].title, note: 'Posters · the granted shield under the old crest and supporters', to: { view: 'posters', poster: 'coat-of-arms-1906' } },
          ARMS_LINK
        ] }
      ]
    }
  },
  crest: {
    label: 'Royal Crest',
    hint: 'the crowned lion on the crown',
    box: { x: 262, y: 0, w: 158, h: 222 },
    pad: 0.2,
    layer: '.coa-lion, .coa-crown, .coa-collar',
    hit: 'shape',
    panel: {
      eyebrow: 'The crest',
      heading: 'The Royal Crest',
      lede: 'At the top of the arms, a gold lion stands on the royal crown, looking out, with a crown of its own.',
      blocks: [
        SHEET('the Coat of Arms of British Columbia features the Royal Crest at its apex: a crowned lion standing atop the royal crown.'),
        { facts: [
          ['Blazon', 'Upon a Royal Crown proper a lion statant guardant Or royally crowned proper'],
          ['In plain words', 'on a royal crown in its own colours, a gold lion, standing and facing the viewer, wearing a royal crown'],
          ['Whose crest', 'the Royal Crest of the United Kingdom of Queen Victoria, as the register names it'],
          ['Granted', '15 October 1987, with the supporters']
        ] },
        'The register adds that the crowned lion was used as the emblem of the province for many years before the 1987 grant made it part of the arms.',
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  collar: {
    label: 'Dogwood collar',
    hint: 'round the lion’s neck',
    box: { x: 284, y: 54, w: 54, h: 35 },
    pad: 1.4,
    layer: '.coa-collar',
    panel: {
      eyebrow: 'The difference',
      heading: 'A collar of dogwood',
      lede: 'Round the lion’s neck, a row of white dogwood flowers.',
      blocks: [
        SHEET('to differentiate B.C.’s Royal Crest from the original, a collar of dogwood flowers has been added around the crowned lion’s neck.'),
        { facts: [
          ['Blazon', 'differenced … with the Lion thereof garlanded about the neck with Pacific Dogwood (Cornus nuttalli) flowers with leaves all Proper'],
          ['Differenced', 'changed in one small way, so that a borrowed crest becomes the Province’s own']
        ] },
        'The register grants the differenced crest to the sovereign “reigning in right of British Columbia”: the collar is what makes the royal lion the Province’s.',
        { links: [{ label: 'The dogwood garland', note: 'This piece · the same flower at the foot of the arms', to: part('garland') }] },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  helmet: {
    label: 'Helmet',
    hint: 'gold, with a barred visor',
    box: { x: 266, y: 218, w: 130, h: 140 },
    pad: 0.45,
    layer: '.coa-helmet',
    hit: 'shape',
    panel: {
      eyebrow: 'The helmet',
      heading: 'The Helmet of Sovereignty',
      lede: 'Under the crown, a gold helmet faces out, its visor closed by bars.',
      blocks: [
        SHEET('below the crown is the Helmet of Sovereignty, which represents B.C.’s co-sovereign place in Canada.'),
        'The register’s blazon grants the crest to the sovereign “reigning in right of British Columbia”: the Crown that is Canada’s, held also in the Province’s own right. That shared Crown is the co-sovereignty the sheet means.',
        { note: 'The register’s blazon describes the shield, crest, motto and supporters, but not the helmet or the mantling. They are drawn as the fact sheet and the register’s painting show them.' },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  mantling: {
    label: 'Mantling',
    hint: 'red and white, either side',
    box: { x: 140, y: 106, w: 406, h: 256 },
    pad: 0.1,
    layer: '.coa-mantling',
    hit: 'shape',
    panel: {
      eyebrow: 'The mantling',
      heading: 'Red and white',
      lede: 'From the helmet, cloth flows out to either side, red lined with white, ending in curled points. The same two colours twist into a wreath under the crown.',
      blocks: [
        SHEET('the red and white mantling displays Canada’s official colours, which represent the British and French.'),
        { facts: [
          ['Colours', 'red and white, in heraldry gules and argent'],
          ['The wreath', 'the twisted band of red and white between the helmet and the crown']
        ] },
        { sources: [FACT_SHEET] }
      ]
    }
  },
  chief: {
    label: 'Union Flag',
    hint: 'the top of the shield',
    box: { x: 216, y: 328, w: 256, h: 96 },
    pad: 0.3,
    layer: '.coa-chief, .coa-shield',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the top band',
      heading: 'The Royal Union Flag',
      lede: 'The top band of the shield is the Union Flag, with a gold antique crown at its centre.',
      blocks: [
        SHEET('the Royal Union Flag (or “Union Jack”) with a crown at its centre symbolizes B.C.’s past as a British colony.'),
        { facts: [
          ['Blazon', 'a chief of the Royal Union Flag charged in the centre with an antique crown Or'],
          ['Chief', 'the band across the top of a shield'],
          ['Granted', '31 March 1906, with the rest of the shield']
        ] },
        'The register reads it the same way, as the province’s origin as a British colony. In the design the Province adopted in 1895 the flag was at the foot, under the sun and the waves; the shield granted in 1906 put it on top.',
        { links: [ARMS_LINK] },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  sun: {
    label: 'Setting sun',
    hint: 'gold, at the foot of the shield',
    box: { x: 232, y: 406, w: 222, h: 200 },
    pad: 0.25,
    layer: '.coa-sun, .coa-shield',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the sun',
      heading: 'The setting sun',
      lede: 'A gold half sun sits on the foot of the shield, its rays, straight and wavy by turns, spread over the stripes.',
      blocks: [
        SHEET('the setting sun indicates British Columbia’s place as the western-most province in Canada.'),
        { facts: [
          ['Blazon', 'issuant from the base over all a demi sun in splendour Or'],
          ['In plain words', 'a gold half sun with its rays, coming up from the bottom edge, over everything else on the shield']
        ] },
        'The motto belongs to it. The register says the motto refers to the sun on the shield, which, although setting, never decreases.',
        { links: [{ label: 'The motto', note: 'This piece · Splendor sine occasu', to: part('motto') }] },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  waves: {
    label: 'Wavy lines',
    hint: 'blue and white',
    box: { x: 216, y: 414, w: 256, h: 192 },
    pad: 0.25,
    layer: '.coa-waves, .coa-shield',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the field',
      heading: 'Blue and white',
      lede: 'Behind the sun, the lower shield is white with three wavy blue stripes.',
      blocks: [
        SHEET('the wavy white and blue lines symbolize B.C.’s location between the Pacific Ocean and the snow-capped Rocky Mountains.'),
        'The register gives a narrower reading: the three wavy blue bars represent the Pacific Ocean.',
        { facts: [
          ['Blazon', 'Argent three bars wavy Azure'],
          ['In plain words', 'a silver (white) field with three wavy blue stripes']
        ] },
        { note: 'Under the silver of this shield the drawing’s maker hid a signature, LEONID 2015, in purple and red. The shield covers it, and it is kept, unseen, as the file has it.' },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  elk: {
    label: 'Elk',
    hint: 'the supporter on the left',
    box: { x: 0, y: 122, w: 310, h: 540 },
    pad: 0.04,
    layer: '.coa-elk',
    hit: 'shape',
    panel: {
      eyebrow: 'The supporters · left',
      heading: 'The wapiti stag',
      lede: 'On the left, a brown elk stag rears up on its hind legs with its forelegs on the shield.',
      blocks: [
        SHEET('the elk represents the former colony of Vancouver Island.'),
        { facts: [
          ['Blazon', 'On the dexter side a Wapiti stag (Cervus canadensis) proper'],
          ['Wapiti', 'the elk’s other name'],
          ['Dexter', 'the shield’s own right, which is the viewer’s left'],
          ['Granted', '15 October 1987']
        ] },
        'The register reads the two supporters together: the colonies of Vancouver Island and British Columbia, and their union in 1866.',
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  ram: {
    label: 'Bighorn sheep',
    hint: 'the supporter on the right',
    box: { x: 384, y: 164, w: 331, h: 500 },
    pad: 0.04,
    layer: '.coa-ram',
    hit: 'shape',
    panel: {
      eyebrow: 'The supporters · right',
      heading: 'The bighorn ram',
      lede: 'On the right, a white bighorn ram with gold horns and hooves rears to face the elk.',
      blocks: [
        SHEET('the bighorn sheep represents the former Colony of British Columbia.'),
        { facts: [
          ['Blazon', 'on the sinister side a Bighorn Sheep ram (Ovis canadensis) Argent armed and unguled Or'],
          ['Armed and unguled Or', 'with gold horns and gold hooves'],
          ['Granted', '15 October 1987']
        ] },
        'With the elk it stands for the colonies’ union in 1866, when the island colony and the mainland colony became one.',
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  motto: {
    label: 'Motto',
    hint: 'SPLENDOR SINE OCCASU',
    box: { x: 24, y: 572, w: 640, h: 136 },
    pad: 0.05,
    layer: '.coa-motto',
    hit: 'shape',
    panel: {
      eyebrow: 'The motto',
      heading: 'Splendor sine occasu',
      lede: 'Across a white scroll with red ends, three words in blue capitals: SPLENDOR, SINE, OCCASU.',
      blocks: [
        SHEET('the Latin motto means “splendour without diminishment.”'),
        'The register says what it is that is not diminished: the sun on the shield, which, although setting, never decreases. Occasus is Latin for a setting, as of the sun.',
        { facts: [
          ['Latin', 'Splendor sine occasu'],
          ['Word for word', 'splendour without setting'],
          ['Granted', '31 March 1906, with the shield']
        ] },
        { note: 'The English page of the fact sheet spells the first word “spendor”. The scroll, the sheet’s French page and the register all read SPLENDOR.' },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  },
  garland: {
    label: 'Dogwood',
    hint: 'the flowers round the motto',
    box: { x: 88, y: 528, w: 516, h: 272 },
    pad: 0.04,
    layer: '.coa-garland',
    hit: 'shape',
    panel: {
      eyebrow: 'The compartment',
      heading: 'A garland of dogwood',
      lede: 'White Pacific dogwood flowers with green leaves sit under the supporters’ hooves and wind round the scroll.',
      blocks: [
        SHEET('entwining the motto is a dogwood garland.'),
        { facts: [
          ['Blazon', 'both above Pacific Dogwood flowers slipped and leaved proper'],
          ['Compartment', 'the ground the supporters stand on, here made of the provincial flower'],
          ['Granted', '15 October 1987']
        ] },
        { links: [{ label: 'The dogwood collar', note: 'This piece · the same flower round the lion’s neck', to: part('collar') }] },
        { sources: [FACT_SHEET, REGISTER] }
      ]
    }
  }
}

export const COAT_OF_ARMS_POSTERS = {
  ...ERA_POSTERS,
  'coat-of-arms': {
    id: 'coat-of-arms',
    spotlight: {},
    order: ['overview', 'crest', 'collar', 'helmet', 'mantling', 'chief', 'sun', 'waves', 'elk', 'ram', 'motto', 'garland'],
    // Stacked as the drawing paints them, so the part in front takes the pointer; the collar,
    // found by its box, goes last so it is not lost inside the crest.
    regions: ['garland', 'motto', 'mantling', 'waves', 'chief', 'sun', 'crest', 'helmet', 'elk', 'ram', 'collar'],
    parts: withStories('coat-of-arms', PARTS)
  }
}
