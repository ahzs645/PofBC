// The Province's arms before 1987, one piece per design: the Beanlands arms of 1895, and the shield
// granted in 1906 under the crest and supporters the Province went on using without a grant. Data
// only: the drawings are attached in ./index.js.
//
// Both drawings are supplied vector reconstructions catalogued in
// research/identity/arms-variants-2026-11-14 (README, section 08), copied by
// artwork/posters/coat-of-arms/source/prepare_eras.py with their ids prefixed (b95-, a06-). They are
// already drawn in named layers, so each part's layer is the reconstruction's own group.
//
// The history is the B.C. government's and the Legislative Assembly's, as their pages give it; the
// grant dates are the register's.

import { POSTERS } from '../catalogue.js'
import { withStories } from '../stories.js'

const GOV_HISTORY = {
  label: 'Government of British Columbia · British Columbia’s Coat of Arms: its history and use',
  href: 'https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/symbols-of-bc/coat-of-arms'
}
const LEG_PAGE = {
  label: 'Legislative Assembly of British Columbia · B.C. Coat of Arms',
  href: 'https://www.leg.bc.ca/learn/discover-your-legislature/provincial-and-parliamentary-symbols/bc-coat-of-arms'
}
const REGISTER = {
  label: 'Canadian Heraldic Authority · Public Register, Vol. II, p. 3: Province of British Columbia',
  href: 'https://www.gg.ca/en/heraldry/public-register/project/1406'
}
const ARMS_LINK = {
  label: 'Province of British Columbia, in Coats of Arms',
  note: 'Coats of Arms · every dated specimen of the arms, from the 1895 design to the 1987 grant',
  to: { view: 'arms', holder: 'british-columbia' }
}
const piece = (id, note, part) => ({ label: POSTERS[id].title, note, to: { view: 'posters', poster: id, ...(part ? { part } : {}) } })
const NOW = (part, note) => piece('coat-of-arms', note, part)

// ── 1895 ────────────────────────────────────────────────────────────────────────────────────────

const ARMS_1895 = {
  overview: {
    label: 'Whole coat of arms',
    box: POSTERS['coat-of-arms-1895'].view,
    pad: 0.04,
    panel: {
      eyebrow: 'Province of British Columbia · the arms of 1895',
      heading: 'The Beanlands arms',
      lede: 'The Province’s first arms: waves and a sun across the top of the shield and the Union Flag below them, a lion on a crown above, a stag and a ram either side, and the motto on a gold scroll.',
      blocks: [
        { facts: [
          ['Created by', 'Canon Arthur Beanlands of Victoria'],
          ['Adopted', '19 July 1895'],
          ['Replaced', 'by the shield granted on 31 March 1906'],
          ['Drawing', 'a vector reconstruction supplied in 2026, following the undated line drawing on the B.C. government’s history page']
        ] },
        'The composition follows that line drawing. The colours are those of a supplied picture whose source is not recorded, so they are the reconstruction’s, not a record of 1895.',
        { links: [
          piece('coat-of-arms-1906', 'Posters · the shield as it was granted in 1906, with the flag on top'),
          NOW(undefined, 'Posters · the arms since 1987, part by part'),
          ARMS_LINK
        ] },
        { sources: [GOV_HISTORY, LEG_PAGE] }
      ]
    }
  },
  crest: {
    label: 'Royal Crest',
    hint: 'the lion on the crown',
    box: { x: 596, y: 0, w: 296, h: 436 },
    pad: 0.15,
    layer: '#b95-layer-lion, #b95-layer-crown, #b95-lion-left-eye, #b95-lion-right-eye',
    hit: 'shape',
    panel: {
      eyebrow: 'The crest',
      heading: 'The Royal Crest',
      lede: 'A gold lion, crowned, stands on a crown and looks out: the royal crest, already on the arms in 1895.',
      blocks: [
        'The B.C. government’s history gives Beanlands’ own reading: the Royal Crest represented B.C.’s expression of loyalty to the Crown.',
        'It was not part of the 1906 grant. The Province went on using it without a grant until 1987.',
        { links: [NOW('crest', 'Posters · the crest as granted in 1987, with its dogwood collar')] },
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  waves: {
    label: 'Waves',
    hint: 'across the top of the shield',
    box: { x: 513, y: 427, w: 445, h: 130 },
    pad: 0.2,
    layer: '#b95-wave-chief, #b95-shield-ground, #b95-shield-outline',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the top',
      heading: 'The sea',
      lede: 'Across the top of the shield run wavy stripes of blue and white.',
      blocks: [
        'In the 1895 arms the waves represent the sea, the B.C. government’s history says.',
        'They begin at the top here. In 1906 they moved to the lower half of the shield, where they still are.',
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  sun: {
    label: 'Sun',
    hint: 'gold, over the waves',
    box: { x: 614, y: 425, w: 241, h: 136 },
    pad: 0.35,
    layer: '#b95-rising-sun, #b95-shield-outline',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the sun',
      heading: 'The setting sun',
      lede: 'Over the waves, a gold half sun with pointed rays, sitting on the line that divides the shield.',
      blocks: [
        'In the 1895 arms, the history says, the setting sun represents the stability and glory of B.C.',
        'The motto below is about it: splendour without diminishment.',
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  flag: {
    label: 'Union Flag',
    hint: 'the lower shield',
    box: { x: 513, y: 543, w: 445, h: 413 },
    pad: 0.1,
    layer: '#b95-union-field, #b95-chief-divider, #b95-shield-outline',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the lower half',
      heading: 'The flag below',
      lede: 'The Union Flag fills the lower part of the shield, under the waves and the sun.',
      blocks: [
        'Beanlands placed it there to represent unity with the British nation.',
        { facts: [
          ['1897', 'B.C. tried to register the arms at the College of Arms'],
          ['The objections', 'the Union Jack was in an inferior position on the shield, and the arms infringed the Sovereign’s exclusive right to the Union Jack'],
          ['1906', 'the shield granted by Royal Warrant reversed the sun and the flag, and put a gold antique crown at the flag’s centre']
        ] },
        { links: [piece('coat-of-arms-1906', 'Posters · the granted shield, with the flag across the top', 'chief')] },
        { sources: [GOV_HISTORY, LEG_PAGE] }
      ]
    }
  },
  stag: {
    label: 'Stag',
    hint: 'the supporter on the left',
    box: { x: 40, y: 50, w: 545, h: 908 },
    pad: 0.04,
    layer: '#b95-layer-stag, #b95-stag-eye, #b95-stag-mouth',
    hit: 'shape',
    panel: {
      eyebrow: 'The supporters · left',
      heading: 'The wapiti stag',
      lede: 'On the left, a wapiti stag rears up with a forefoot on the shield.',
      blocks: [
        'The history calls it the wapiti stag of Vancouver Island. With the bighorn sheep of the Mainland it represents the union of the two colonies in 1866.',
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  ram: {
    label: 'Bighorn sheep',
    hint: 'the supporter on the right',
    box: { x: 885, y: 165, w: 426, h: 793 },
    pad: 0.04,
    layer: '#b95-layer-ram, #b95-ram-eye, #b95-ram-nose',
    hit: 'shape',
    panel: {
      eyebrow: 'The supporters · right',
      heading: 'The bighorn sheep',
      lede: 'On the right, a bighorn ram, its horns curled round, rears to face the stag.',
      blocks: [
        'The bighorn sheep of the Mainland, as the history names it: the other colony of the 1866 union.',
        'The two supporters kept their meaning through every later change, and were granted in 1987.',
        { links: [NOW('ram', 'Posters · the ram as granted in 1987')] },
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  motto: {
    label: 'Motto',
    hint: 'SPLENDOR SINE OCCASU',
    box: { x: 12, y: 792, w: 1445, h: 248 },
    pad: 0.04,
    layer: '#b95-layer-scroll',
    hit: 'shape',
    panel: {
      eyebrow: 'The motto',
      heading: 'Splendor sine occasu',
      lede: 'A gold scroll with forked ends runs under the supporters, lettered SPLENDOR SINE OCCASU.',
      blocks: [
        'Splendour without diminishment. The motto refers to the sun on the shield, which, although setting, never decreases.',
        'It is the one part of the arms that has never changed. It was granted with the shield in 1906.',
        { sources: [GOV_HISTORY, LEG_PAGE] }
      ]
    }
  }
}

// ── 1906 to 1987 ────────────────────────────────────────────────────────────────────────────────

const ARMS_1906 = {
  overview: {
    label: 'Whole coat of arms',
    box: POSTERS['coat-of-arms-1906'].view,
    pad: 0.04,
    panel: {
      eyebrow: 'Province of British Columbia · the arms, 1906 to 1987',
      heading: 'The granted shield, under the old crest',
      lede: 'For eighty years the arms were half granted: the shield and motto by Royal Warrant in 1906, with the lion crest, the stag and the ram carried on beside them without a grant.',
      blocks: [
        { facts: [
          ['Shield and motto', 'granted by Royal Warrant of Edward VII, 31 March 1906'],
          ['Crest and supporters', 'used without a grant until 15 October 1987'],
          ['Dated printings', 'museum reports of 1915 and 1935, the Canada Year Book 1943–44, museum reports of 1952 and 1960, a 1970 report and a 1978 order in council'],
          ['Drawing', 'a vector reconstruction supplied in 2026 of the undated colour illustration on the B.C. government’s history page']
        ] },
        'Many drawings of this design were printed. The arms catalogue sorts the dated printings into three families by their crowns and scrolls, and this drawing is one more. The palette is the reconstruction’s own.',
        'There is no helmet, no mantling and no dogwood yet: the 1987 grant added all three.',
        { links: [
          piece('coat-of-arms-1895', 'Posters · the design this shield replaced'),
          NOW(undefined, 'Posters · the arms since 1987, part by part'),
          ARMS_LINK
        ] },
        { sources: [GOV_HISTORY, LEG_PAGE, REGISTER] }
      ]
    }
  },
  crest: {
    label: 'Royal Crest',
    hint: 'the lion on the crown',
    box: { x: 488, y: 0, w: 351, h: 539 },
    pad: 0.12,
    layer: '#a06-lion-crest, #a06-royal-crown',
    hit: 'shape',
    panel: {
      eyebrow: 'The crest',
      heading: 'The Royal Crest, ungranted',
      lede: 'The gold lion on the crown, as in 1895, sitting straight on top of the shield.',
      blocks: [
        'The 1906 warrant granted only the shield and the motto. The B.C. government’s history says the Province continued to use the Royal Crest and supporters, but did not seek a grant to use them at the time.',
        'In 1987 the crest was granted with a collar of dogwood, and a helmet and mantling were set between it and the shield.',
        { links: [NOW('crest', 'Posters · the crest as granted in 1987')] },
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  chief: {
    label: 'Union Flag',
    hint: 'now across the top',
    box: { x: 436, y: 520, w: 476, h: 222 },
    pad: 0.15,
    layer: '#a06-union-flag, #a06-shield-crown, #a06-shield-outline',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the top band',
      heading: 'The flag on top',
      lede: 'The Union Flag now runs across the top of the shield, where the waves and sun were in 1895.',
      blocks: [
        'In 1897 the College of Arms had objected to the flag’s inferior position beneath the sun. In the shield granted in 1906 the sun and the Union Jack are reversed.',
        { facts: [
          ['Blazon', 'a chief of the Royal Union Flag charged in the centre with an antique crown Or'],
          ['Granted', '31 March 1906, by Royal Warrant of Edward VII']
        ] },
        { links: [piece('coat-of-arms-1895', 'Posters · the flag where Beanlands put it', 'flag')] },
        { sources: [GOV_HISTORY, REGISTER] }
      ]
    }
  },
  'antique-crown': {
    label: 'Antique crown',
    hint: 'at the flag’s centre',
    box: { x: 616, y: 580, w: 101, h: 88 },
    pad: 0.9,
    layer: '#a06-shield-crown',
    panel: {
      eyebrow: 'The shield · new in 1906',
      heading: 'An antique crown',
      lede: 'At the centre of the flag, a small gold crown with pointed tips.',
      blocks: [
        'It was added in 1906. The Legislative Assembly explains why: King Edward’s Crown was placed in the centre of the Union Jack to reaffirm the rights of the monarch, whose exclusive right to the flag had been the other objection.',
        { sources: [LEG_PAGE, GOV_HISTORY] }
      ]
    }
  },
  waves: {
    label: 'Waves',
    hint: 'now in the lower shield',
    box: { x: 439, y: 740, w: 467, h: 262 },
    pad: 0.12,
    layer: '#a06-waves, #a06-shield-outline',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the field',
      heading: 'The waves, moved down',
      lede: 'Below the flag, wavy stripes of blue and white fill the lower shield.',
      blocks: [
        { facts: [['Blazon', 'Argent three bars wavy Azure']] },
        'The register reads the blue bars as the Pacific Ocean.',
        { sources: [REGISTER] }
      ]
    }
  },
  sun: {
    label: 'Setting sun',
    hint: 'at the foot of the shield',
    box: { x: 471, y: 771, w: 401, h: 274 },
    pad: 0.1,
    layer: '#a06-setting-sun, #a06-shield-outline',
    hit: 'shape',
    panel: {
      eyebrow: 'The shield · the sun',
      heading: 'The sun at the foot',
      lede: 'A gold half sun rises from the foot of the shield over the waves, its rays spread out.',
      blocks: [
        { facts: [['Blazon', 'issuant from the base over all a demi sun in splendour Or']] },
        'The register says the sun signifies British Columbia’s location as the most westerly province in Canada, and that the motto refers to it.',
        { sources: [REGISTER] }
      ]
    }
  },
  stag: {
    label: 'Stag',
    hint: 'the supporter on the left',
    box: { x: 3, y: 280, w: 478, h: 831 },
    pad: 0.04,
    layer: '#a06-stag-supporter',
    hit: 'shape',
    panel: {
      eyebrow: 'The supporters · left',
      heading: 'The stag, ungranted',
      lede: 'On the left, a stag rears against the shield, drawn in black and ivory like an engraving coloured in.',
      blocks: [
        'The stag of Vancouver Island, unchanged in meaning since 1895, used without a grant until 1987.',
        { links: [NOW('elk', 'Posters · the wapiti stag as granted in 1987')] },
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  ram: {
    label: 'Bighorn sheep',
    hint: 'the supporter on the right',
    box: { x: 873, y: 351, w: 333, h: 748 },
    pad: 0.04,
    layer: '#a06-ram-supporter',
    hit: 'shape',
    panel: {
      eyebrow: 'The supporters · right',
      heading: 'The ram, ungranted',
      lede: 'On the right, a bighorn ram rears to face the stag, in the same black and ivory.',
      blocks: [
        'The bighorn sheep of the Mainland. In 1987 both supporters were granted, standing on Pacific dogwood.',
        { links: [NOW('ram', 'Posters · the ram as granted in 1987')] },
        { sources: [GOV_HISTORY] }
      ]
    }
  },
  motto: {
    label: 'Motto',
    hint: 'SPLENDOR SINE OCCASU',
    box: { x: 132, y: 1002, w: 1077, h: 219 },
    pad: 0.05,
    layer: '#a06-motto-ribbon, #a06-motto-lettering',
    hit: 'shape',
    panel: {
      eyebrow: 'The motto',
      heading: 'Splendor sine occasu',
      lede: 'The motto runs along a scroll under the shield, the three words on three faces.',
      blocks: [
        { facts: [['Granted', '31 March 1906, with the shield'], ['Meaning', 'splendour without diminishment']] },
        'The scroll’s pink edges are the reconstruction’s palette, not a recorded colour.',
        { sources: [GOV_HISTORY, REGISTER] }
      ]
    }
  }
}

export const ERA_POSTERS = {
  'coat-of-arms-1895': {
    id: 'coat-of-arms-1895',
    spotlight: {},
    order: ['overview', 'crest', 'waves', 'sun', 'flag', 'stag', 'ram', 'motto'],
    // Stacked as the drawing paints them: the scroll, the shield, the supporters, then the crest.
    regions: ['motto', 'flag', 'waves', 'sun', 'stag', 'ram', 'crest'],
    parts: withStories('coat-of-arms-1895', ARMS_1895)
  },
  'coat-of-arms-1906': {
    id: 'coat-of-arms-1906',
    spotlight: {},
    order: ['overview', 'crest', 'chief', 'antique-crown', 'waves', 'sun', 'stag', 'ram', 'motto'],
    // The small crown, found by its box, goes on top of the flag it sits in.
    regions: ['chief', 'waves', 'sun', 'motto', 'stag', 'ram', 'crest', 'antique-crown'],
    parts: withStories('coat-of-arms-1906', ARMS_1906)
  }
}
