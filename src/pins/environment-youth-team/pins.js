import { PINS } from '../catalogue.js'
import { diameterWords } from '../construction.js'
import { eTeamSource } from '../../initiatives/environmentYouthTeamSources.js'

const source = (id) => {
  const { title, url } = eTeamSource(id)
  return { label: title, href: url }
}
const PIN = source('e-team-pin')
const PROGRAM = source('e-team-1997')
const BC21 = source('community-stewardship')

export const E_TEAM_CONSTRUCTION = {
  kind: 'enamel-pin', widthMm: 19.05, sizeStatus: 'illustrative',
  thicknessMm: 1.4, enamel: 'soft', back: 'clutch', fitting: 'post', fittingStatus: 'seen',
  face: {
    svg: 'bc-e-team-flat.svg', background: '#D0B15D', metal: '#D0B15D',
    view: { w: 1000, h: 1000 },
    outline: { d: 'M9 0 H991 Q1000 0 1000 9 V991 Q1000 1000 991 1000 H9 Q0 1000 0 991 V9 Q0 0 9 0 Z', x: 0, y: 0 }
  },
  evidence: [
    'The supplied front photographs show blue and green colour fields separated by gold-tone metal.',
    'The dealer gives an approximate width of 3/4 inch; 19.05 mm is an illustrative conversion, not an independent measurement.',
    'The dealer’s reverse photograph shows a central butterfly clutch and a stippled gold-tone back; the model approximates the observed fitting type.',
    'Thickness, metal composition, exact clutch geometry and soft versus hard enamel are unconfirmed.'
  ],
  note: 'Reconstructed face at approximately 19 mm across, based on the dealer’s stated size. Thickness and relief are illustrative; the model’s generic butterfly clutch approximates the fitting visible in the reverse photograph.'
}

const links = [
  { label: 'Environment Youth Team history', note: 'The program, its records and the photographed pin', to: { view: 'initiatives', initiative: 'environment-youth-team' } },
  { label: 'BC 21', note: 'A documented funding connection in the June 1994 program entry', to: { view: 'initiatives', initiative: 'bc-21' } },
  { label: 'Environment Youth Corps', note: 'An earlier related program; formal succession has not been established', to: { view: 'initiatives', initiative: 'environment-youth-corps' } }
]

export const ENVIRONMENT_YOUTH_TEAM_PINS = {
  'bc-e-team': {
    id: 'bc-e-team', file: 'initiatives/environment-youth-team/bc-e-team-flat.svg',
    construction: E_TEAM_CONSTRUCTION, spotlight: {},
    regions: ['bc', 'mountains', 'team', 'body'],
    parts: {
      overview: {
        label: 'Whole pin', box: PINS['bc-e-team'].view, pad: 0.05,
        panel: {
          eyebrow: 'Environment Youth Team · enamel pin', heading: 'BC E-Team',
          lede: 'Gold-tone BC capitals, two green mountain peaks and E·TEAM lettering on a square blue-and-green pin.',
          blocks: [
            { facts: [
              ['Program', 'Environment Youth Team, also called E-Team'],
              ['Program evidence', 'Documented in 1993/94–2001; eliminated by March 2002'],
              ['Pin date', 'Undated; the dealer’s 1990s attribution is provisional'],
              ['Status', 'modern vector reconstruction from photographs'],
              ['Size in 3D', diameterWords(E_TEAM_CONSTRUCTION)],
              ['Back in 3D', 'generic geometry; the butterfly-clutch type is visible in the dealer’s reverse photograph']
            ] },
            { note: 'The supplied photos document the design. The exact enamel colours, maker, issue date and manufacturing dimensions are unconfirmed.' },
            { sources: [PIN, PROGRAM] },
            { h: 'Related programs' }, { links }
          ]
        },
        story: ['BC E-Team was the Environment Youth Team, a provincial environmental employment and training program. This modern reconstruction follows the surviving pin photographs.'],
        storySources: [PROGRAM, PIN]
      },
      bc: {
        label: 'BC', hint: 'wide gold-tone initials', box: { x: 110, y: 100, w: 780, h: 400 }, pad: 0.08,
        layer: '#ect-bc-letters', hit: 'shape',
        panel: {
          eyebrow: 'The initials', heading: 'BC',
          lede: 'Wide, heavy capitals occupy the blue upper field, with small counters in the B and an open C.',
          blocks: [{ facts: [['Lettering', 'Custom vector paths fitted to the photographs'], ['Original typeface', 'Not confirmed']] }]
        },
        story: ['BC fills the upper field. The lettering is reconstructed as outlines, with the left mountain crossing the lower part of the B.']
      },
      mountains: {
        label: 'Mountains', hint: 'two green peaks', box: { x: 34, y: 360, w: 932, h: 606 }, pad: 0.04,
        layer: '#ect-mountains',
        panel: {
          eyebrow: 'The landscape', heading: 'Two peaks',
          lede: 'The taller peak sits to the left; a rounded valley rises to a lower peak on the right, separated from the sky by a gold-tone ridge.',
          blocks: [{ palette: [{ name: 'Green enamel, approximate', value: '#26A84C' }, { name: 'Blue enamel, approximate', value: '#2D409D' }] }]
        },
        story: ['Two green peaks divide the pin, the left one higher than the right. Their gold-tone ridge is part of the reconstructed metalwork.']
      },
      team: {
        label: 'E·TEAM', hint: 'the program name', box: { x: 110, y: 630, w: 780, h: 240 }, pad: 0.08,
        layer: '#ect-eteam-letters', hit: 'shape',
        panel: {
          eyebrow: 'The program name', heading: 'E·TEAM',
          lede: 'Compact capitals sit across the green field, with a round separator after the E.',
          blocks: [{ note: 'The program was called Environment Youth Team. A June 1994 guide explicitly identifies it as BC 21-funded.' }, { sources: [PROGRAM, BC21] }]
        },
        story: ['E·TEAM names the Environment Youth Team. Its June 1994 program description connects it directly to BC 21 funding.'],
        storySources: [PROGRAM, BC21]
      },
      body: {
        label: 'Body and rim', hint: 'square gold-tone blank', box: PINS['bc-e-team'].view, pad: 0.035,
        layer: '#ect-metal-body, #ect-blue-enamel',
        panel: {
          eyebrow: 'The object', heading: 'A square enamel pin',
          lede: 'A narrow gold-tone rim encloses the blue and green face. The reconstructed body has slightly rounded corners.',
          blocks: [
            { palette: [{ name: 'Gold-tone metal, approximate', value: '#D0B15D' }] },
            { note: E_TEAM_CONSTRUCTION.note }, { sources: [PIN] }
          ]
        },
        story: ['The dealer describes a pin about three-quarters of an inch across. Its reverse shows a central butterfly clutch; the model uses a generic version of that fitting.'],
        storySources: [PIN]
      }
    },
    order: ['overview', 'bc', 'mountains', 'team', 'body']
  }
}
