// Two provincial research centres at St. Paul's Hospital. Neither is a Crown body nor its own body
// in the government graph: each is housed with Providence Health Care, which the Ministry of Health
// funds through Vancouver Coastal Health (src/government/publicAccountsBodies.js). Like the BC Injury
// Research and Prevention Unit, they are registered as wider institutions.
import register from '../../research/identity/providence-research-centres-vector-2026-11-29/source-register.json' with { type: 'json' }

const bodyOf = (id) => register.bodies.find((body) => body.id === id)
const source = (title, url) => ({ title, url })
const library = (handle, title) => source(title, `https://digitalcollections.llbc.leg.bc.ca/handle/123456789/${handle}`)

const subject = (id, { aliases, sources, relations, note, nextAction }) => {
  const body = bodyOf(id)
  return {
    id, label: body.name, name: body.name, kind: 'health-agency', family: 'specialist-health', scope: 'institution',
    aliases, graphNode: null, current: true, priority: 2, collectionIds: ['collected-' + id], salaryEmployers: [],
    relations, sources, note, nextAction
  }
}

export const PROVIDENCE_RESEARCH_CENTRE_SUBJECTS = [
  subject('bc-centre-on-substance-use', {
    aliases: ['BCCSU', 'BC Centre on Substance Use', 'British Columbia Centre on Substance Use', 'CRISM BC'],
    sources: [
      source('BCCSU: About', 'https://www.bccsu.ca/about/'),
      source('BCCSU: About CRISM BC', 'https://www.bccsu.ca/about-crism-bc/'),
      library(216346, 'A guideline for the clinical management of opioid use disorder (2017)')
    ],
    relations: [
      { subject: 'university-of-british-columbia', label: 'A UBC Faculty of Medicine research centre', type: 'related-to' }
    ],
    note: 'Established in 2017 as a provincially networked centre for research, education and clinical guidance on substance use. ' +
      'It is housed within Providence Health Care and Providence Research. It wrote the provincial opioid use disorder guideline, ' +
      'published with the Ministry of Health in 2017, and hosts the CIHR-funded BC node of the Canadian Research Initiative in ' +
      'Substance Matters (CRISM BC). Its signature was already in use in November 2016.',
    nextAction: 'Find a record of the Province establishing the centre, and the signature’s earliest use.'
  }),
  subject('bc-centre-for-excellence-in-hiv-aids', {
    aliases: ['BC-CfE', 'BC Centre for Excellence in HIV/AIDS', 'British Columbia Centre for Excellence in HIV/AIDS'],
    sources: [
      source('BC-CfE: About', 'https://bccfe.ca/about/'),
      library(248402, 'HIV monitoring quarterly reports (2013–2019)')
    ],
    relations: [],
    note: 'Established in 1992 at St. Paul’s Hospital, Providence Health Care, to research, prevent and treat HIV. As a provincial ' +
      'resource it serves all BC health authorities. Its Drug Treatment Program is the only source of government-funded ' +
      'antiretroviral therapy in BC. The sun-and-handshake signature heads its Drug Treatment Program reports from 2015.',
    nextAction: 'Find a 1990s publication or letterhead to date the sun-and-handshake signature.'
  })
]
