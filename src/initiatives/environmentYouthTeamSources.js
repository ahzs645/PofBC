// Program records and the photographed object date different things. In particular, the
// dealer's decade attribution is not a pin issue date or a logo-adoption record.
export const E_TEAM_SOURCES = [
  {
    id: 'community-stewardship', title: 'Community Stewardship: A Guide to Establishing Your Own Group',
    publisher: 'Canadian Wildlife Service, Fisheries and Oceans Canada, Fraser Basin Management Program and Forest Renewal BC Watershed Restoration Program',
    url: 'https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/189954.pdf',
    note: 'The Environment Youth Team entry is headed June 1994; the guide’s publication year is not established. Printed pp. 62–64 are PDF pp. 68–70. The entry reports activity in 1993/94.'
  },
  {
    id: 'e-team-1997', title: 'BC E-Team', shortTitle: 'Ministry backgrounder, July 1997',
    publisher: 'Ministry of Environment, Lands and Parks', date: '1997-07',
    url: 'https://archive.news.gov.bc.ca/releases/archive/pre2001/1997/july/bg042.asp',
    note: 'Describes BC Parks administration, the Guarantee for Youth umbrella and the program’s components.'
  },
  {
    id: 'e-team-1998', title: 'Environment Youth Teams Providing More Jobs for Youth: Sponsors Sought for 1,580 Jobs',
    shortTitle: 'Ministry announcement, 9 April 1998',
    publisher: 'Ministry of Environment, Lands and Parks', date: '1998-04-09',
    url: 'https://archive.news.gov.bc.ca/releases/archive/pre2001/1999/april/nr005.asp',
    note: 'Release 330-30:ELP98/99-005 and appended 1998/99 program backgrounder. The document is dated 9 April 1998 despite the archive URL’s /1999/ directory.'
  },
  {
    id: 'trans-canada-trail-2001', title: 'Youth Crews Build Trans Canada Trail in B.C.',
    publisher: 'Human Resources Development Canada, Ministry of Environment, Lands and Parks, Land Use Co-ordination Office, Trails Society of B.C. and BC Hydro', date: '2001-02-19',
    url: 'https://archive.news.gov.bc.ca/releases/archive/pre2001/2001/february/131.asp',
    note: 'Joint announcement 330-30:ELP2001-131 documents 20 E-Team crews working on 175 kilometres of trail and the project’s funding partners.'
  },
  {
    id: 'green-source-2001', title: 'The Green Source: a quick reference guide to funding sources for environmental projects',
    shortTitle: 'Environment Canada funding guide', publisher: 'Environment Canada', date: '2001',
    url: 'https://publications.gc.ca/collections/Collection/En37-125-2001-1E.pdf',
    note: 'Printed p. 53 describes Environment Youth Team under the Ministry of Water, Land and Air Protection, ages 16–24 and a minimum training allocation of 20 percent of project time.'
  },
  {
    id: 'creeksave-1999-2000', title: 'Operation Creeksave: HRSEP 1999/2000 Final Report',
    publisher: 'MCC BC–Ecoworks', date: '1999/2000',
    url: 'https://waves-vagues.dfo-mpo.gc.ca/library-bibliotheque/40860371.pdf',
    note: 'The report covers April 1999 to 31 March 2000. PDF p. 11, Appendix B, reproduces the BC E-Team square emblem; p. 13 identifies Operation Creeksave as an Environment Youth Team project. This is a reporting period, not a verified logo-adoption date.'
  },
  {
    id: 'landmark-2001', title: 'Landmark, Spring 2001', publisher: 'TLC, The Land Conservancy of British Columbia', date: 'Spring 2001',
    url: 'https://conservancy.bc.ca/wp-content/uploads/2016/05/Landmark_2001_February.pdf',
    note: 'Page 14 reproduces the BC E-Team square mark. The masthead says Spring 2001; the later upload directory does not date the logo.'
  },
  {
    id: 'surrey-sharp-2002', title: 'Surrey corporate report R060: Salmon Habitat Restoration Program (SHaRP)',
    publisher: 'City of Surrey', date: '2002-03-28',
    url: 'https://www.surrey.ca/sites/default/files/corporate-reports/RPT_2002-R060.pdf',
    note: 'Report dated 28 March 2002, for Council on 8 April. Page 2 says the E-Team program has been eliminated; this establishes that it had ended by the report date, not its exact closure day.'
  },
  {
    id: 'corps-ombudsman-1990', title: '1990 Annual Report of the Ombudsman', publisher: 'Office of the Ombudsman, British Columbia', date: '1990',
    url: 'https://bcombudsperson.ca/wp-content/uploads/2025/08/1990-Annual-Report-of-the-Ombudsman-web.pdf',
    note: 'Page 48 describes the Environment Youth Corps, established in 1989. This establishes the earlier program but does not establish its formal succession by E-Team.'
  },
  {
    id: 'e-team-pin', title: '1990s British Columbia BC E-Team Environment Team Lapel Pin',
    shortTitle: 'Photographed pin and dealer attribution', publisher: 'Treasure Valley Antiques & Collectibles',
    url: 'https://treasurevalleyantiques.com/collections/memorabilia/products/1990s-british-columbia-bc-e-team-environment-team-lapel-pin',
    note: 'The supplied photographs show the same design. The dealer attributes it to the 1990s and gives an approximate width of 3/4 inch. Its third photograph shows a central butterfly clutch on a stippled gold-tone reverse. Maker, issue date and exact dimensions have not been verified.'
  }
]

export const eTeamSource = (id) => E_TEAM_SOURCES.find((source) => source.id === id)
export const eTeamRef = (sourceId, locator, page) => ({ sourceId, ...(locator ? { locator } : {}), ...(page ? { page } : {}) })
