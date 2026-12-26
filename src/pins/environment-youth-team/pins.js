import { definePin, pinSeries } from '../pinRecord.js'
import { diameterWords, enamelPin, faceView } from '../construction.js'
import { eTeamSource } from '../../initiatives/environmentYouthTeamSources.js'

const source = (id) => {
  const { title, url } = eTeamSource(id)
  return { label: title, href: url }
}
const PIN = source('e-team-pin')
const PROGRAM = source('e-team-1997')
const BC21 = source('community-stewardship')

export const E_TEAM_CONSTRUCTION = enamelPin({
  widthMm: 19.05, fittingStatus: 'seen',
  backing: { pattern: 'stippled', rim: 0.7 }, fittingColor: '#D5AE54',
  face: {
    svg: 'bc-e-team-flat.svg', background: '#D0B15D', metal: '#D0B15D',
    view: { w: 1000, h: 1000 },
    outline: { d: 'M9 0 H991 Q1000 0 1000 9 V991 Q1000 1000 991 1000 H9 Q0 1000 0 991 V9 Q0 0 9 0 Z', x: 0, y: 0 }
  },
  evidence: [
    'The supplied front photographs show blue and green colour fields separated by gold-tone metal.',
    'The dealer gives an approximate width of 3/4 inch; 19.05 mm is an illustrative conversion, not an independent measurement.',
    'The reverse photograph shows a round butterfly clutch on a stippled gold-tone back.',
    'Thickness, metal composition, exact clutch geometry and soft versus hard enamel are unconfirmed.'
  ],
  note: 'The round butterfly clutch and stippled back follow the photograph. The fittings and surface relief are approximate.'
})

const links = [
  { label: 'Environment Youth Team history', note: 'The program, its records and the photographed pin', to: { view: 'initiatives', initiative: 'environment-youth-team' } },
  { label: 'BC 21', note: 'A documented funding connection in the June 1994 program entry', to: { view: 'initiatives', initiative: 'bc-21' } },
  { label: 'Environment Youth Corps', note: 'An earlier related program; formal succession has not been established', to: { view: 'initiatives', initiative: 'environment-youth-corps' } }
]

export const ENVIRONMENT_YOUTH_TEAM_PINS = pinSeries(
  definePin({
    id: 'bc-e-team',
    title: 'BC E-Team',
    blurb: 'Two green mountain peaks and gold-tone lettering for the Environment Youth Team.',
    file: 'initiatives/environment-youth-team/bc-e-team-flat.svg',
    construction: E_TEAM_CONSTRUCTION, spotlight: {},
    parts: {
      overview: {
        label: 'Whole pin', pad: 0.05,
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
              ['Back in 3D', 'stippled gold-tone back and round butterfly clutch, approximated from the reverse photograph']
            ] },
            { note: 'The supplied photos document the design. The exact enamel colours, maker, issue date and manufacturing dimensions are unconfirmed.' },
            { sources: [PIN, PROGRAM] },
            { h: 'Related programs' }, { links }
          ]
        },
        story: ['In the 1990s, the Environment Youth Team offered young people work and training on environmental projects in British Columbia. On this little square pin, two green peaks rise into the letters BC.'],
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
        storyCamera: 'back',
        label: 'Body and rim', hint: 'square gold-tone blank', box: faceView(E_TEAM_CONSTRUCTION), pad: 0.035,
        layer: '#ect-metal-body, #ect-blue-enamel',
        panel: {
          eyebrow: 'The object', heading: 'A square enamel pin',
          lede: 'A narrow gold-tone rim encloses the blue and green face. The reconstructed body has slightly rounded corners.',
          blocks: [
            { palette: [{ name: 'Gold-tone metal, approximate', value: '#D0B15D' }] },
            { note: E_TEAM_CONSTRUCTION.note }, { sources: [PIN] }
          ]
        },
        story: ['The dealer describes a pin about three-quarters of an inch across. The reverse photograph shows a round clutch against a stippled gold-tone back.'],
        storySources: [PIN]
      }
    }
  })
)
