// The pins and buttons, by series. Like the signs' catalogue (src/signs/catalogue.js): each pin
// names its series, each series lists its pins, and nothing here imports a drawing, so it can be
// tested without a browser. Adding a pin is a drawing and its parts (see interior-university/ and
// novelty/), an entry here, and a loader in PinsView.jsx.
//
// `view` is the drawing's own viewBox; `page` is the export page in inches, a convenient size
// rather than a measurement: no pin's real size is known. `made` words the exports.

export const PIN_SERIES = [
  {
    id: 'forest-service',
    title: 'British Columbia Forest Service',
    kind: 'Commemorative buttons',
    pins: ['forest-service-75-years-1987', 'three-billionth-tree-1993']
  },
  {
    id: 'environment-youth-team',
    title: 'BC E-Team',
    kind: 'Environmental youth program',
    pins: ['bc-e-team']
  },
  {
    id: 'interior-university',
    title: 'Interior University Society',
    kind: 'Campaign pins and buttons',
    pins: ['ius-enamel-pin', 'northern-u-button', 'say-yes-button']
  },
  {
    id: 'novelty',
    title: 'Novelty and souvenir buttons',
    kind: 'Pin-back buttons',
    pins: ['welcome-bc-pattison']
  },
  {
    id: 'forest-branch',
    title: 'British Columbia Forest Branch',
    kind: 'Fire-prevention giveaways',
    pins: ['forest-branch-campfires']
  }
]

export const PINS = {
  'forest-service-75-years-1987': {
    id: 'forest-service-75-years-1987', series: 'forest-service',
    title: 'Managing For The Future',
    blurb: 'The Forest Service’s 75th anniversary: 1912–1987, with a green forest and the shared oval.',
    format: 'Pin-back button', when: '1987, from its anniversary inscription', made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1000 }, page: { w: 10, h: 10 }
  },
  'three-billionth-tree-1993': {
    id: 'three-billionth-tree-1993', series: 'forest-service',
    title: 'The Three Billionth Tree',
    blurb: 'Planted in ’93: a green seedling, brush lettering and the Forest Service oval.',
    format: 'Pin-back button', when: '1993, from its printed inscription', made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1000 }, page: { w: 10, h: 10 }
  },
  'bc-e-team': {
    id: 'bc-e-team', series: 'environment-youth-team', title: 'BC E-Team',
    blurb: 'Two green mountain peaks and gold-tone lettering for the Environment Youth Team.',
    format: 'Enamel pin', when: 'Undated pin; program documented 1993/94–2001', made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1000 }, page: { w: 10, h: 10 }
  },
  'ius-enamel-pin': {
    id: 'ius-enamel-pin',
    series: 'interior-university',
    title: 'Interior University Society',
    blurb: 'The society’s name on orange enamel, each word over a bar.',
    format: 'Enamel pin',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1008, h: 748 },
    page: { w: 10.08, h: 7.48 }
  },
  'northern-u-button': {
    id: 'northern-u-button',
    series: 'interior-university',
    title: 'Northern U',
    blurb: 'A university for the North, said in one letter.',
    format: 'Button',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1000 },
    page: { w: 10, h: 10 }
  },
  'say-yes-button': {
    id: 'say-yes-button',
    series: 'interior-university',
    title: 'I say yes to Northern Interior University',
    blurb: 'A pledge in the first person, and YES twice.',
    format: 'Button',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1000 },
    page: { w: 10, h: 10 }
  },
  'welcome-bc-pattison': {
    id: 'welcome-bc-pattison',
    series: 'novelty',
    title: 'Welcome to B.C., A Division of Jim Pattison Enterprises',
    blurb: 'The whole province, credited as one more Pattison division.',
    format: 'Button',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1000 },
    page: { w: 10, h: 10 }
  },
  'forest-branch-campfires': {
    id: 'forest-branch-campfires',
    series: 'forest-branch',
    title: 'Prevent Forest Fires: Put Your Campfires Out',
    blurb: 'Two instructions for the woods, on a glossy yellow oval the Forest Branch gave away.',
    format: 'Celluloid oval',
    when: 'Forest Branch years, 1912–1945, from its wording',
    made: 'vector',
    view: { x: 0, y: 0, w: 1440, h: 880 },
    page: { w: 14.4, h: 8.8 }
  }
}

export const pinIds = () => PIN_SERIES.flatMap((series) => series.pins)
