import {
  environmentYouthTeamGalleryId, eTeamPinId, eTeamPinPhoto, eTeamPinReverse, eTeamPeriodRaster,
  eTeamFlatVector, eTeamPinVector, eTeamMonochromeVector
} from './environmentYouthTeamArtwork.js'
import { E_TEAM_SOURCES, eTeamRef as ref } from './environmentYouthTeamSources.js'
import { fittedPrint } from './fittedPrint.js'

const image = ({ versionLabel, sourcePage, ...asset }) => ({
  ...asset, label: versionLabel, sourceUrl: sourcePage,
  ...(asset.sourceDate ? { date: asset.sourceDate } : {}),
  dateLabel: asset.reconstruction ? 'Modern reconstruction; object undated' : asset.sourceDate ? 'Publication sighting' : 'Object undated',
  ...(asset.isVector ? { displayId: asset.id } : {}),
  downloadLabel: asset.reconstruction ? 'reconstructed SVG' : asset.evidenceType === 'printed-source-crop' ? 'period image' : 'photograph'
})

export const environmentYouthTeamDetail = (entry) => ({
  id: entry.id, title: entry.title,
  hero: { eyebrow: entry.subtitle, title: entry.title, description: entry.summary, image: entry.cover, caption: entry.cover.caption },
  sources: E_TEAM_SOURCES,
  relatedLinks: [
    { label: 'Explore the BC E-Team pin in 2D and 3D', to: { view: 'pins', pin: eTeamPinId } },
    { label: 'BC E-Team artwork and versions', to: { view: 'gallery', logos: environmentYouthTeamGalleryId } },
    { label: 'Environment Youth Corps: earlier related program', to: { view: 'initiatives', initiative: 'environment-youth-corps' } },
    { label: 'BC 21: documented funding connection', to: { view: 'initiatives', initiative: 'bc-21' } },
    { label: 'Ministry of Environment, Lands and Parks', to: { view: 'government', node: 'ministry-of-environment-lands-and-parks-1991', year: 1998 } },
    { label: 'Forest Renewal BC: funding partner', to: { view: 'government', node: 'forest-renewal-bc', year: 1998 } },
    { label: 'Ministry of Water, Land and Air Protection', to: { view: 'government', node: 'ministry-of-water-land-and-air-protection-2001', year: 2001 } }
  ],
  sections: [
    {
      id: 'marks', label: 'Pin and logo', type: 'records', layout: 'marks', title: 'BC E-Team on a lapel pin',
      notice: 'The photograph documents the object. The editable vectors are modern reconstructions; the metallic and monochrome versions are presentation variants. The pin’s exact issue date and original manufacturing specifications remain unconfirmed.',
      records: [{
        id: eTeamPinPhoto.id, title: 'BC E-Team enamel pin', kind: 'program-identity',
        description: 'Gold-tone BC initials fill a blue square above two green mountain peaks and E·TEAM lettering. The left mountain overlaps the lower part of the B. The pin reads E·TEAM with a dot between the E and TEAM. A dealer photograph of the reverse shows a central butterfly clutch.',
        compareSpecimens: true,
        artworkNote: 'Flat drawing, object photographs and two presentations',
        comparison: {
          label: 'Compare the flat drawing with the aligned photograph',
          alignedPhoto: new URL('../../artwork/pins/environment-youth-team/qa/reference-1-rectified.png', import.meta.url).href,
        },
        images: [eTeamFlatVector, eTeamPinPhoto, eTeamPinVector, eTeamMonochromeVector, eTeamPinReverse].map(image),
        sourceRefs: [ref('e-team-pin')],
        links: [
          { label: 'Open the interactive pin and 3D model', url: '?view=pins&pin=bc-e-team' },
          { label: 'Compare the same lettering in Landmark', url: '?view=initiatives&initiative=environment-youth-team&section=marks&record=bc-e-team-period-print-2001' },
          { label: 'Download flat vector artwork (PDF)', url: 'initiatives/environment-youth-team/bc-e-team-flat.pdf' },
          { label: 'Download metallic pin artwork (PDF)', url: 'initiatives/environment-youth-team/bc-e-team-pin-vector.pdf' },
          { label: 'Read the research and artwork dossier (PDF)', url: 'initiatives/environment-youth-team/bc-e-team-research-and-artwork.pdf' },
          { label: 'Download reconstructed 3D pin (GLB)', url: 'initiatives/environment-youth-team/bc-e-team-pin.glb' },
          { label: 'Read the model’s construction assumptions (JSON)', url: 'initiatives/environment-youth-team/bc-e-team-pin-construction.json' }
        ]
      }, {
        id: eTeamPeriodRaster.id, title: 'The square emblem in period print', kind: 'printed-program-identity',
        description: 'The square BC E-Team emblem appears in Operation Creeksave’s report covering 1999/2000 and in the Spring 2001 Landmark newsletter. The newsletter specimen is an embedded raster image, retained as period evidence alongside the reconstructed pin.',
        ...fittedPrint(eTeamPeriodRaster.id, image(eTeamPeriodRaster)),
        links: [{ label: 'See the lettering on the pin', url: '?view=initiatives&initiative=environment-youth-team&section=marks&record=bc-e-team-pin-photograph' }],
        sourceRefs: [ref('creeksave-1999-2000', 'Appendix B, PDF p. 11', 11), ref('landmark-2001', 'p. 14, BC E-Team emblem', 14)]
      }]
    },
    {
      id: 'connections', label: 'Connections', type: 'records', layout: 'text', title: 'What the records connect',
      description: 'Funding, administration, umbrella programs and earlier related work are distinct relationships. These records do not establish that every similarly named youth program was the same organization.',
      records: [
        {
          id: 'bc21-funding', title: 'BC 21', kind: 'funding',
          description: 'The Environment Youth Team entry headed June 1994 explicitly describes it as a BC 21-funded initiative of the Ministry of Environment, Lands and Parks. The following page reports 84 internships and nine work crews in 1993/94.',
          sourceRefs: [ref('community-stewardship', 'Printed pp. 62–63; PDF pp. 68–69', 68)],
          links: [{ label: 'Explore BC 21', url: '?view=initiatives&initiative=bc-21' }]
        },
        {
          id: 'guarantee-for-youth', title: 'Guarantee for Youth', kind: 'umbrella-program',
          description: 'The July 1997 ministry backgrounder identifies E-Team as part of Guarantee for Youth and says BC Parks administered it for the Ministry of Environment, Lands and Parks. Its EcoEd component built on the Green Team’s earlier environmental education work.',
          sourceRefs: [ref('e-team-1997', 'Opening paragraph and EcoEd component')]
        },
        {
          id: 'youth-options-bc', title: 'Youth Options BC', kind: 'umbrella-program',
          description: 'The announcement dated 9 April 1998 identifies E-Team as part of Youth Options BC. The 2001 funding guide also says approved positions were posted on the Youth Options BC website.',
          sourceRefs: [ref('e-team-1998', 'Release opening and Youth Options BC paragraph'), ref('green-source-2001', 'Printed p. 53, Who Can Apply?')]
        },
        {
          id: 'forest-renewal-funding', title: 'Forest Renewal BC', kind: 'funding-partner',
          description: 'The appended 1998/99 program backgrounder gives a total E-Team budget of $11.35 million, including $7 million from Forest Renewal BC. This is a funding relationship, not evidence that Forest Renewal BC owned the E-Team identity.',
          sourceRefs: [ref('e-team-1998', '1998/99 program backgrounder, Funding')],
          links: [{ label: 'Forest Renewal BC', url: '?view=government&node=forest-renewal-bc&year=1998' }]
        },
        {
          id: 'campsite-bc', title: 'Campsite BC', kind: 'project-delivery',
          description: 'The April 1998 announcement says E-Team workers would help carry out Campsite BC by working on new and improved provincial-park campsites. This documents shared project work, not a program rename.',
          sourceRefs: [ref('e-team-1998', 'Campsite BC paragraph')]
        },
        {
          id: 'operation-creeksave', title: 'MCC BC–Ecoworks and Operation Creeksave', kind: 'project-partnership',
          description: 'Operation Creeksave’s HRSEP 1999/2000 report identifies it as an Environment Youth Team project. The report reproduces the BC E-Team emblem beside the Ecoworks and Operation Creeksave identities, providing a documented project connection and a period logo specimen.',
          sourceRefs: [ref('creeksave-1999-2000', 'PDF pp. 11 and 13, Appendix B and project announcement', 11)]
        },
        {
          id: 'trans-canada-trail', title: 'Trans Canada Trail', kind: 'project-partnership',
          description: 'The joint announcement of 19 February 2001 describes 20 E-Team crews, about 100 young people, building or improving 175 kilometres of trail. E-Team and Human Resources Development Canada each contributed $320,000; other partners included the BC Transportation Financing Authority through the Land Use Co-ordination Office, the Trails Society of BC and BC Hydro.',
          sourceRefs: [ref('trans-canada-trail-2001', 'Crew description and funding contributions')],
          links: [{ label: 'BC Transportation Financing Authority', url: '?view=government&node=bc-transportation-financing-authority&year=2001' }]
        },
        {
          id: 'surrey-sharp', title: 'Surrey Salmon Habitat Restoration Program (SHaRP)', kind: 'project-funding',
          description: 'Surrey’s March 2002 report records $111,300 in provincial E-Team funding for SHaRP in 2001. It also reports that E-Team had been eliminated and would provide no provincial funding to SHaRP in 2002. This documents support for a local salmon-habitat program and an upper bound for E-Team’s end.',
          sourceRefs: [ref('surrey-sharp-2002', 'p. 2, 2001 funding table and Funding for 2002 SHaRP Program', 2)]
        },
        {
          id: 'environment-youth-corps-relationship', title: 'Environment Youth Corps', kind: 'earlier-related-program',
          description: 'The Corps was established in 1989 and also offered environmental employment and training for young people. Its 1990 recruitment mark is a different design. It is an earlier related provincial program; a formal renaming or succession to E-Team has not been established by the sources reviewed.',
          sourceRefs: [ref('corps-ombudsman-1990', 'p. 48', 48), ref('community-stewardship', 'Printed pp. 62–64', 68)],
          links: [{ label: 'Environment Youth Corps recruitment mark and history', url: '?view=initiatives&initiative=environment-youth-corps' }]
        }
      ].map((record) => ({ ...record, statusLabel: 'Documented relationship' }))
    },
    {
      id: 'timeline', label: 'Timeline', type: 'timeline', title: 'Documented program history', records: [
        { id: 'e-team-1993-94', date: '1993/94', dateRole: 'reported operation', title: 'Internships and work crews are recorded', description: 'A program entry headed June 1994 reports 84 internships and nine work crews during 1993/94. It establishes operation in that fiscal year, not the exact launch day.', sourceRefs: [ref('community-stewardship', 'Printed p. 63; PDF p. 69', 69)] },
        { id: 'e-team-bc21-1994', date: '1994-06', dateRole: 'program entry date', title: 'BC 21 funding is documented', description: 'The community stewardship guide describes Environment Youth Team as a BC 21-funded ministry initiative and lists a program contact in Prince George.', sourceRefs: [ref('community-stewardship', 'Printed pp. 62–64; PDF pp. 68–70', 68)] },
        { id: 'e-team-guarantee-1997', date: '1997-07', dateRole: 'ministry backgrounder', title: 'BC Parks administers E-Team under Guarantee for Youth', description: 'The ministry describes work and training opportunities and its different environmental youth components.', sourceRefs: [ref('e-team-1997')] },
        { id: 'e-team-options-1998', date: '1998-04-09', dateRole: 'announcement', title: 'Sponsors sought for 1,580 youth jobs', description: 'The announcement places E-Team within Youth Options BC and connects the coming year’s work with Forest Renewal BC funding and Campsite BC projects.', sourceRefs: [ref('e-team-1998')] },
        { id: 'e-team-logo-1999-2000', date: '1999/2000', dateRole: 'report period', title: 'Operation Creeksave documents the square emblem', description: 'The final report covering April 1999 to 31 March 2000 reproduces the square BC E-Team logo in Appendix B. Its project announcement also identifies the E-Team relationship; the reporting period does not establish a logo-adoption date.', sourceRefs: [ref('creeksave-1999-2000', 'PDF pp. 2, 11 and 13', 11)] },
        { id: 'e-team-logo-2001', date: 'Spring 2001', dateRole: 'printed logo sighting', title: 'The square emblem appears in Landmark', description: 'The Land Conservancy’s newsletter reproduces the BC E-Team logo. This dates a printed use of the emblem, not the pin’s manufacture or the logo’s adoption.', sourceRefs: [ref('landmark-2001', 'p. 14', 14)] },
        { id: 'e-team-ministry-2001', date: '2001', dateRole: 'funding guide', title: 'Listed under Water, Land and Air Protection', description: 'Environment Canada’s guide describes E-Team as a provincial program for ages 16–24, with at least 20 percent of project time dedicated to training.', sourceRefs: [ref('green-source-2001', 'Printed p. 53')] },
        { id: 'e-team-eliminated-2002', date: '2002-03-28', dateRole: 'report of elimination', title: 'Surrey reports that E-Team has been eliminated', description: 'Surrey’s SHaRP report says the program had been eliminated and records $111,300 of E-Team support for SHaRP in 2001. The report date is an upper bound for the end of the program, not a confirmed closure day.', sourceRefs: [ref('surrey-sharp-2002', 'p. 2', 2)] }
      ]
    },
    { id: 'sources', label: 'Sources', type: 'sources', title: 'Program records and object evidence', records: E_TEAM_SOURCES }
  ]
})
