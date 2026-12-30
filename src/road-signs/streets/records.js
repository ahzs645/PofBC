import { britishColumbia } from 'sheetmetalsigns/bc'
import { sources as s } from './sources.js'

// A sighting dates a photograph. Reserve a period for a documented programme.
// “Custom” groups commemorative, neighbourhood, wayfinding and bilingual designs.
const block = { key: 'block', label: 'Block', maxLength: 8 }
const field = (key, label, maxLength = 60) => ({ key, label, maxLength })
const second = (label) => field('name2', label)
const district = field('district', 'District', 32)
const chinese = second('Chinese name in reading order')
const photo = 'The colours, spacing and size are estimates from a photograph.'
const poppy = 'The poppy is an unofficial study of this sign. The photo or drawing sets its outline.'
const van = 'The dimensions follow figure 8-13. The lettering and shades are approximations. Long names can extend past the city’s stock lengths.'
const bike = 'The bicycle follows the direction and line weight in the city drawing.'
const campus = 'The bear and fish are reconstructed from the visible part of the Okanagan Nation Alliance artwork. Some names cross it.'
const textOnly = 'The source specifies colours or lettering. Placement, spacing and any unspecified dimensions are illustrative.'
const boundary = 'The location is on the Coquitlam–Port Coquitlam boundary. The evidence does not identify the owner of the sign.'
const privateNote = 'The bylaw specifies 100 mm Helvetica Medium capitals and lengths of 400–800 mm. Arimo stands in for Helvetica and long names are compressed.'
const useName = (name) => ({ name })
const stock = (name, block) => ({ name, block })
const observation = (year) => ({ evidence: 'photograph', observed: [year], limitations: photo })
const drawing = { evidence: 'drawing' }
const specification = { evidence: 'text', limitations: textOnly }

// Two artworks on four signs, at the north ends of Burrard and Thurlow.
const komagataMaru = [
  ['vancouver-maru', 'Doves', 'The ship and 19 doves recall the 19 people who lost their lives.'],
  ['vancouver-maru-passengers', 'Passengers', 'Thirteen passengers stand close together behind the rail with their eyes closed in mourning.']
].map(([id, scene, detail]) => ({
  id, place: 'Vancouver', variant: 'Komagata Maru Place · ' + scene, custom: true, ...drawing,
  description: `Vancouver unveiled this secondary name for Canada Place on 2024-02-09. Jag Nagra designed both signs. ${detail} The lower line reads Guru Nanak Jahaz in Gurmukhi. The separate Abbotsford sign reads Komagata Maru Way.`,
  limitations: 'The photographed sign faces the opposite way to the City’s published drawing. Only the artwork and curved edge change direction. The lettering follows the photographed sign. Fine lines, colours and dimensions are approximate.',
  keywords: 'Burrard Thurlow Vancouver Canada Place Punjabi', references: [s.maruArt, s.maruPunjabi, s.maruArtist, s.maruCity, s.vancouverMaru],
  fields: [field('block', 'Year', 8), second('Punjabi name')],
  examples: [{ name: 'Komagata Maru Place', block: '1914', name2: 'ਗੁਰੂ ਨਾਨਕ ਜਹਾਜ਼' }]
}))

const lowerMainland = [
  ...komagataMaru,
  {
    id: 'burnaby', place: 'Burnaby', ...drawing,
    description: 'On 27 north–south streets north of Dundas Street, Burnaby plans to move “N.” from the start of the name to the end of the street type. The city scheduled installation by 2027-03-31. Choose an example to compare both arrangements.',
    limitations: 'The city illustrates both layouts with “Example” and block 100. Its maintenance page specifies 200 mm blanks. The typeface and length are estimates. The schedule does not confirm installation.',
    references: [s.burnaby, s.burnabySize], fields: [block],
    examples: [stock('Example Avenue North', 100), stock('North Example Avenue', 100), useName('Beta Avenue North'), useName('Willingdon Avenue North')]
  },
  {
    id: 'burnaby-overhead', place: 'Burnaby', variant: 'Signal arm', ...observation(2006),
    description: 'Kensington Avenue at Hastings Street. White capitals on green fill the height of the overhead sign. The smaller AVE sits above the block number.',
    limitations: `${photo} The city’s statement about 200 mm blanks does not establish an overhead height.`,
    references: [s.kensington], fields: [block], examples: [stock('Kensington Avenue', 400)]
  },
  {
    id: 'abbotsford-komagata-maru', place: 'Abbotsford', variant: 'Komagata Maru Way', custom: true, ...observation(2023),
    description: 'South Fraser Way keeps its name on a blue upper panel. The black commemorative panel below points along the stretch between Fairlane Street and Ware Street.',
    limitations: `${photo} This example shows the right-facing arrow unveiled in July 2023. The ordinary city blade needs its own evidence.`,
    references: [s.abbotsford, s.abbReport], fields: [second('Commemorative name')],
    examples: [{ name: 'South Fraser Way', name2: 'Komagata Maru Way' }]
  },
  {
    id: 'coquitlam-mall', place: 'Coquitlam', variant: 'South Mall', ...observation(2015),
    description: 'Above the road at Coquitlam Centre, SOUTH MALL appears in spaced white capitals inside a pale frame. The photograph looks towards the mall near Johnson Street and Packard Avenue.',
    limitations: `${photo} The raised detail at the upper right is too small to read and is omitted. This photograph documents a mall entrance. It does not establish a citywide layout or street ownership.`,
    references: [s.southMall, s.coquitlamSignal], examples: [useName('South Mall')]
  },
  {
    id: 'westwood-street', place: 'Coquitlam / Port Coquitlam', variant: 'Westwood and Greene', ...observation(2025),
    description: 'Green corner blades with white edges, a mixed-case name and a stacked street type and block number. Westwood Street shows 700 and Greene Street shows 800.',
    limitations: `${boundary} ${photo}`, references: [s.westwood], fields: [block],
    examples: [stock('Westwood Street', 700), stock('Greene Street', 800)]
  },
  {
    id: 'westwood-overhead', place: 'Coquitlam / Port Coquitlam', variant: 'Westwood at Lougheed', ...observation(2025),
    description: 'At Lougheed Highway the overhead sign for Westwood Street has a blue field, white border, dark surround and raised St.',
    limitations: `${boundary} ${photo}`, references: [s.lougheed], examples: [useName('Westwood Street')]
  },
  {
    id: 'port-moody', place: 'Port Moody', variant: 'Dewdney Trunk Road', ...observation(2024),
    description: 'A green overhead sign with a smaller raised road type at St. Johns Street. The city’s 2024 notice shows the junction.',
    limitations: `${photo} The small photograph gives only a rough guide to the letterforms.`,
    references: [s.portMoody, s.portSpec], examples: [useName('Dewdney Trunk Road')]
  },
  {
    id: 'pitt-meadows', place: 'Pitt Meadows', variant: 'Harris Road', ...observation(2026),
    description: 'A dark-framed blue signal sign with white capitals at Harris Road and Lougheed Highway.',
    limitations: `${photo} Ownership and the small suffix are uncertain at this highway junction.`,
    references: [s.pitt], examples: [useName('Harris Road')]
  },
  {
    id: 'new-westminster-signals', place: 'New Westminster', variant: 'Blue signal signs', ...observation(2011),
    description: 'Near Royal City Centre, 6TH ST. and 6TH AVE. have a raised TH and a large abbreviated street type. The sign for ROYAL AVE. at 6th Street has the same white edge and blue field.',
    limitations: `${photo} The two views date from July 2011. The later Uptown sign spells out SIXTH and adds a separate district badge.`,
    references: [s.newWestSixth, s.newWestRoyal], examples: [useName('6th Street'), useName('6th Avenue'), useName('Royal Avenue')]
  },
  {
    id: 'new-westminster-uptown', place: 'New Westminster', variant: 'Uptown at Royal City Centre', custom: true, ...observation(2016),
    description: 'The sign reads SIXTH ST in tall white capitals. A white rule separates the blue name from the darker tab on the left. A red UP panel and a blue TOWN panel meet across a yellow fold.',
    limitations: `${photo} The 2016 badge is reconstructed from an oblique view. The association’s later logo has TOWN on yellow and adds New West underneath. The changeover date remains open.`,
    keywords: '6th Street district', references: [s.newWestUptown, s.uptownAssociation], examples: [useName('Sixth Street')]
  },
  {
    id: 'new-westminster-crosstown', place: 'New Westminster', variant: 'Rotary Crosstown', custom: true,
    evidence: 'photograph',
    description: 'A gold Rotary Crosstown tab stands above a dark Seventh Avenue sign. A diagonally divided end panel marks the pedestrian and bicycle route.',
    limitations: `${photo} The reported route and the visible wheel support a Rotary emblem. The photograph cannot resolve the teeth, small lettering or bicycle frame. The three symbols are illustrative.`,
    references: [s.newWest, s.newWestSpec], fields: [field('district', 'Route name', 32)],
    examples: [{ name: 'Seventh Avenue', district: 'Rotary Crosstown' }]
  },
  {
    id: 'richmond-poppy', place: 'Richmond', variant: 'Remembrance', custom: true, ...observation(2016),
    description: 'A red poppy precedes white capitals on a green sign. The 2016 programme commemorated local service members on 61 streets. The photograph shows Scotchbrook Road and Bowcock Road.',
    limitations: `${photo} ${poppy} Part of the Bowcock sign is hidden.`,
    references: [s.richmondPoppy], fields: [block], examples: [stock('Scotchbrook Road', 8000), stock('Bowcock Road', 8000)]
  },
  {
    id: 'chilliwack-poppy', place: 'Chilliwack', variant: 'Main Street remembrance', custom: true, ...observation(2019),
    description: 'Main Street between Patten and Wellington has green signs with white mixed-case lettering and a red poppy at the left. The city unveiled the last one on 2019-10-24.',
    limitations: `${photo} ${poppy}`, references: [s.mainPoppy], examples: [useName('Main Street')]
  },
  {
    id: 'surrey-corner', place: 'Surrey', variant: 'Numbered corner', ...observation(2012),
    description: 'The plain green signs at 126 Street and 89 Avenue have white numbers, a small raised street type and no second name.',
    references: [s.surreyCorner], examples: [useName('126 Street'), useName('89 Avenue')]
  },
  {
    id: 'surrey-top', place: 'Surrey', variant: 'Will Senger Way', custom: true, ...observation(2024),
    description: 'At the Cloverdale rodeo grounds, the city unveiled a black commemorative strip above the numbered 177B Street sign on 2024-05-14.',
    references: [s.surreyTop, s.sengerDrawing], fields: [second('Commemorative name')],
    examples: [{ name: '177 B Street', name2: 'Will Senger Way' }], keywords: '177B'
  },
  {
    id: 'surrey-veterans', place: 'Surrey', variant: 'Veterans Way proposal', custom: true, ...drawing,
    description: 'In 2006, Surrey staff recommended the Veterans Way designation for 106 Avenue. The original request was for 107A Avenue. The report shows separate green and black signs with mixed-case serif lettering.',
    limitations: `The report shows a proposed arrangement. It does not establish an installation. Sizes and shades are approximate. The leaf and poppy are drawn together as on the proposal. ${poppy}`,
    references: [s.surreyVeterans], fields: [second('Commemorative name')],
    examples: [{ name: '106 Avenue', name2: 'Veterans Way' }], keywords: 'remembrance 107A'
  },
  {
    id: 'surrey-district', place: 'Surrey', variant: 'Community districts', custom: true, ...drawing,
    description: 'A black arch carries the district name. Surrey approved the Ocean Park signs on 2026-05-25 for 16 Avenue at 128 and 130 streets and 17 Avenue at 128 Street. The policy also allows a heritage name below the number.',
    limitations: 'The report illustrates Ocean Park above 16 Avenue. “District Name” with North Bluff Road is a policy illustration. The figures have no dimensions. Council approval does not confirm installation.',
    references: [s.surreyDistrict, s.oceanPark, s.surreyDetail], fields: [district, second('Heritage name')],
    examples: [{ name: '16 Avenue', district: 'Ocean Park' }, { name: '16 Ave', district: 'District Name', name2: 'North Bluff Road' }]
  },
  {
    id: 'surrey-heritage', place: 'Surrey', variant: 'Heritage marker', custom: true, ...drawing,
    description: 'Surrey illustrates a separate black marker for the historic name of a road or geographic feature. The policy example is Kensington Mud Bay Road.',
    limitations: 'The policy figure gives no dimensions. The rounded corners, serif type and vertical spacing are estimates.',
    references: [s.surreyMarker], examples: [useName('Kensington Mud Bay Road')]
  },
  {
    id: 'surrey-fisher', place: 'Surrey', variant: 'Larry Fisher Way', custom: true, ...observation(2025),
    description: 'A narrow black, white-edged sign marks a street connecting the City Centre buildings off 96 Avenue in the Health and Technology District.',
    limitations: `${photo} This is a site-specific dedication. It does not establish the design for other Surrey streets.`,
    references: [s.fisher], examples: [useName('Larry Fisher Way')]
  },
  {
    id: 'surrey-guru-nanak', place: 'Surrey', variant: 'Guru Nanak Village Way', custom: true, ...observation(2022),
    description: 'A green 175A Street sign over a black panel with the honorary name in English and Punjabi. It was unveiled at 64 Avenue in Cloverdale on 2022-07-22.',
    limitations: `${photo} Appendix II shows the proposed lettering. The Gurmukhi is transcribed visually and needs a fluent reader’s review.`,
    keywords: '175A bilingual Gurmukhi', references: [s.guruNanak, s.guruDrawing],
    fields: [second('Honorary name'), field('name3', 'Punjabi inscription')],
    examples: [{ name: '175 A Street', name2: 'Guru Nanak Village Way', name3: 'ਗੁਰੂ ਨਾਨਕ ਪਥ' }]
  }
]
const vancouver = [
  {
    id: 'vancouver-side', variant: 'Street name blade', ...drawing,
    description: 'Aqua Street shows the 24 × 7 inch blank in the city manual. The sloping black field starts just beyond the 2 inch mounting area. The type sits above the block number.',
    limitations: van, references: [s.vancouver, s.vancouverText], fields: [block], examples: [stock('Aqua Street', 6100)]
  },
  {
    id: 'vancouver-cycle', variant: 'Bike route', custom: true, ...drawing,
    description: 'A white bicycle on a green end panel marks a cycling route. The city draws Lakewood Drive on a 42 × 7 inch blank.',
    limitations: `${van} ${bike}`, references: [s.vancouver, s.vancouverText, s.cardero], fields: [block], examples: [stock('Lakewood Drive', 800)]
  },
  {
    id: 'vancouver-greenway', variant: 'Greenway', custom: true, ...drawing,
    description: 'A gold Ridgeway panel rises above W 37th Avenue. The block number sits high at the right beside the bike symbol. The city gives an overall size of 44 × 9¾ inches.',
    limitations: `${van} ${bike}`, references: [s.vancouver, s.vancouverText],
    fields: [block, field('district', 'Greenway name', 32)], examples: [{ ...stock('W 37th Avenue', 1300), district: 'Ridgeway' }]
  },
  {
    id: 'vancouver-overhead', variant: 'Overhead', ...drawing,
    description: 'On the green overhead blade, the street type and the name are the same size. The Robson Street example measures 67 × 14 inches.',
    limitations: van, references: [s.vancouver, s.vancouverText], examples: [useName('Robson Street')]
  },
  {
    id: 'vancouver-overhead-cycle', variant: 'Overhead bike route', custom: true, ...drawing,
    description: 'A white bicycle sits to the left of Yukon Street on the same green background as the name. The city draws this example at 75 × 14 inches.',
    limitations: `${van} ${bike}`, references: [s.vancouver, s.vancouverText, s.cardero], examples: [useName('Yukon Street')]
  },
  {
    id: 'vancouver-robson', variant: 'Robson at Burrard', custom: true, ...observation(2010),
    description: 'The black sign at the 900 block of Robson Street has a wide white border and a neighbourhood mark after the block number.',
    limitations: `${photo} The skyline, tower and red Downtown wordmark are a reconstruction. The city crest on the 1100 block is a different mark.`,
    references: [s.robson], fields: [block], examples: [stock('Robson Street', 900)]
  },
  {
    id: 'vancouver-khalsa-diwan', variant: 'Khalsa Diwan Road', custom: true, ...observation(2019),
    description: 'The photograph shows a bright orange blade with the street type written out, near the Khalsa Diwan Society Gurdwara on 2019-04-20.',
    limitations: `${photo} This source does not establish permanence or municipal ownership.`,
    references: [s.khalsa], examples: [useName('Khalsa Diwan Road')]
  },
  {
    id: 'vancouver-chinatown', variant: 'Chinatown', custom: true, ...observation(2010), observed: [2008, 2010],
    description: 'White Chinese lettering above the English name and the block below, all on a shaped black plaque. At Shanghai Alley the two English words are the same height.',
    limitations: `${photo} The source lettering is approximated with a traditional Chinese serif. Some corners also have a separate Silk Road marker.`,
    keywords: 'bilingual Chinese East Georgia', references: [s.georgia, s.shanghai], fields: [chinese, block],
    examples: [{ ...stock('E Georgia Street', 200), name2: '佐治東街' }, { ...stock('Shanghai Alley', 500), name2: '上海巷' }, { ...stock('Main Street', 600), name2: '緬街' }]
  },
  {
    id: 'vancouver-silk-road', variant: 'Chinatown · Silk Road', custom: true, ...observation(2011),
    description: 'An arrow-shaped Silk Road tab in red sits above a black W Pender Street sign. Small walking and cycling symbols mark the route. Another view shows the tab in Chinese above a different shaped sign.',
    limitations: `${photo} This drawing follows the English side with a right-facing tab. The two pictograms follow the photographed walking figure and right-facing bicycle.`,
    keywords: 'West Pender Chinatown heritage 絲綢之路 片打西街', references: [s.vanSilk, s.shanghai],
    fields: [block, field('district', 'Route name', 32)], examples: [{ ...stock('W Pender Street', '000'), district: 'Silk Road' }]
  },
  {
    id: 'punjabi-market', variant: 'Punjabi Market', custom: true, ...observation(1993),
    description: 'A black blade crosses a yellow ring bearing the market name in English and Punjabi. A city photograph shows the installation at East 49th Avenue on 1993-06-27.',
    limitations: `${photo} The Gurmukhi is a visual transcription. Have a fluent reader check the lettering before reuse.`,
    keywords: 'bilingual Gurmukhi East 49th ਪੰਜਾਬੀ ਮਾਰਕੀਟ Little India', references: [s.punjabi, s.vanPunjabi],
    fields: [block, second('Punjabi inscription')], examples: [{ ...stock('E 49th Avenue', 100), name2: 'ਐਵੀਨਿਊ' }]
  }
].map((format) => ({ place: 'Vancouver', ...format }))

const moreMainland = [
  {
    id: 'north-vancouver-mixed', place: 'District of North Vancouver', variant: 'Former mixed case', ...observation(2021),
    description: 'A retired white Berkley Road sign has mixed-case black lettering with a raised Rd over 1300. The district auction also included white signs in capitals.',
    limitations: `${photo} The 2021 photograph dates the sale, not the installation.`,
    references: [s.northVan, s.northAuction], fields: [block], examples: [stock('Berkley Road', 1300)]
  },
  {
    id: 'surrey-historic', place: 'Surrey', variant: 'Historic Cloverdale', custom: true, ...drawing, observed: [2017],
    description: 'The arch carries “Historic Cloverdale” above the street number. Surrey Archives confirmed seven historic names for the black strip below. The 2017 photograph shows Robinson Avenue and the city’s drawing shows Clover Valley Road.',
    limitations: 'The other five examples apply the city’s proposed layout to its list of names. They have not been individually verified on the street. Sizes, lettering and shades are approximate.',
    keywords: '56A 57A 58A 176A district heritage', references: [s.cloverdaleDrawing, s.cloverdaleNames, s.surreyOld], fields: [district, second('Heritage name')],
    examples: [
      ['56 A Avenue', 'Robinson Avenue'], ['57 Avenue', 'Melrose Avenue'], ['57 A Avenue', 'Hawthorne Avenue'],
      ['58 Avenue', 'Broadway'], ['58 A Avenue', 'Bond Avenue'], ['176 Street', 'Clover Valley Road'], ['176 A Street', 'King Street']
    ].map(([name, name2]) => ({ name, district: 'Cloverdale', name2 }))
  },
  {
    id: 'ubc-vancouver-former', place: 'UBC Vancouver', variant: 'Earlier blue signs', custom: true, ...observation(2015),
    description: 'At Memorial Road and West Mall, white lettering and the university crest share a blue plate. The block number is at the right, below the road type where present.',
    limitations: `${photo} The shield is visible on Memorial and partly hidden on West Mall.`, keywords: 'University of British Columbia campus Point Grey',
    references: [s.memorial], fields: [block], examples: [stock('Memorial Road', 6300), stock('West Mall', 1800)]
  }
]
const smallImage = 'The image in the report is small. The lettering, colour and size are estimates for this junction.'
const crossroads = [
  {
    id: 'chilliwack-overhead', place: 'Chilliwack', variant: 'Overhead street name', ...specification,
    description: 'The 2014 bylaw specifies a 300 mm aluminium panel with green Clearview lettering on white. Its length depends on the name. Arrows are added where needed.',
    limitations: 'Yale Road illustrates the specification. The font is a substitute for Clearview. The bylaw leaves case, spacing and letter height open.',
    references: [s.chilliArm, s.chilliwack], examples: [useName('Yale Road')]
  },
  {
    id: 'richmond-overhead', place: 'Richmond', variant: 'Signal arm', ...drawing,
    description: 'Drawing SD_ST-NAME shows Gilbert Road with a small raised Rd and Richmond at bottom right. The panel is 381 mm high. The shorter two lengths use two fixing points and the longer two use three.',
    limitations: 'The four lengths are 1219, 1372, 1524 and 1676 mm. This drawing is monochrome. The white on green, typeface and choice of length for each name are illustrative.',
    references: [s.richmondSD, s.richmondArm], examples: [useName('Gilbert Road')]
  },
  {
    id: 'mission-connector', place: 'Mission', variant: 'Route 11 and Cedar Valley Connector', ...observation(2025),
    description: 'Two arrows share a green overhead panel. ROUTE 11 points left above the name for the right turn. The smaller CONN sits high beside CEDAR VALLEY.',
    limitations: `${photo} This example identifies a particular junction. The photograph does not establish which authority supplied the sign.`,
    keywords: 'Highway 11', references: [s.mission], fields: [second('Left turn')],
    examples: [{ name: 'Cedar Valley Connector', name2: 'Route 11' }]
  },
  {
    id: 'abbotsford-signal', place: 'Abbotsford', variant: 'Babich Street', ...observation(2023),
    description: 'A blue signal-arm sign at George Ferguson Way has a narrow white border, mixed-case lettering and a smaller St.',
    limitations: smallImage, references: [s.babich], examples: [useName('Babich Street')]
  },
  {
    id: 'north-vancouver-city', place: 'City of North Vancouver', variant: 'Lonsdale and Esplanade', ...observation(2024), observed: [2012, 2024],
    description: 'The green overhead signs for Lonsdale in 2024 and Esplanade in 2012 use a smaller raised Ave. The city’s servicing bylaw assigns supply and installation to the city.',
    limitations: `${photo} The examples share a layout in this guide. The exact typeface and edge treatment are uncertain.`,
    references: [s.lonsdale, s.northCity, s.esplanade], examples: [useName('Lonsdale Avenue'), useName('Esplanade Avenue')]
  },
  {
    id: 'delta-signal', place: 'Delta', variant: 'North Delta', ...observation(2024),
    description: 'A green street sign hangs from the pedestrian crossing arm at 116 Street and 75A Avenue. Avenue appears in capitals at the height of the number.',
    limitations: smallImage, references: [s.northDelta, s.delta], examples: [useName('75A Avenue')]
  }
]

const island = [
  {
    id: 'victoria-douglas', place: 'Victoria', variant: 'Douglas at Broughton', custom: true, ...observation(2018),
    description: 'The 1000 block of Douglas and the 700 block of Broughton have a pale illustrated square at the left. At the right, Street sits over the block number. Both photographs of Douglas show a diagonal form with a round front and a row of openings.',
    limitations: `${photo} The view of Broughton is dark. The direction and outline suggest the same motif, modelled here with one drawing. Its subject is uncertain. Broad Street has a separate bastion design.`,
    references: [s.vicDouglas, s.vicDouglasMay, s.vicBroughton], fields: [block], examples: [stock('Douglas Street', 1000), stock('Broughton Street', 700)]
  },
  {
    id: 'victoria-bastion', place: 'Victoria', variant: 'Bastion on Broad and Yates', custom: true, ...observation(2018),
    description: 'A white bastion appears beside Broad and Yates on black signs. Street sits above 1000 or 600 at the right. A view of Langley Street also shows a peaked tower. CHEK described nearly forty years of use when replacement began in 2021.',
    limitations: `${photo} The clearer Yates view resolves two roof lines, unequal windows and a pale band below the tower. Fine details of the timber and foliage are approximate. The Langley view is too oblique to confirm its block number.`,
    references: [s.vicBroad, s.vicYates, s.vicLangley, s.vicDowntown], fields: [block], examples: [stock('Broad Street', 1000), stock('Yates Street', 600)]
  },
  {
    id: 'duncan-craig', place: 'Duncan', variant: 'Craig Street', ...observation(2024),
    description: 'Seen from Station Street, the Craig Street blade has a white field, dark mixed-case lettering and a raised St. It shows no second line.',
    limitations: `${photo} A pole obscures part of the g. The view does not establish the design on other blocks.`,
    references: [s.duncanCraig], examples: [useName('Craig Street')]
  },
  {
    id: 'victoria-hudlin', place: 'Victoria', variant: 'Doug Hudlin Memorial Way', custom: true, ...observation(2024),
    description: 'A circular honorary marker for Little League umpire Doug Hudlin shows a baseball inside a gold ring. Victoria unveiled it on 2024-06-23 for Higgins Street beside National Little League Park.',
    limitations: `${photo} The report describes a marker above the existing sign. Only the round marker is illustrated. Part of the stitching and lower inscription is obscured.`,
    references: [s.victoriaUmp], fields: [second('Lower inscription')], examples: [{ name: 'Doug Hudlin', name2: 'Memorial Way' }]
  },
  {
    id: 'port-alberni', place: 'Port Alberni', variant: 'Johnston and Adelaide', ...observation(2025),
    description: 'White condensed capitals on blue. The abbreviated street type sits above a block number. These two signs cross above a stop sign at Adelaide Street and Johnston Road.',
    limitations: `${photo} Adelaide shows 4600. The block on Johnston is indistinct. Johnston is part of Highway 4 and the photograph does not identify who supplied these signs.`,
    references: [s.johnston], fields: [block], examples: [stock('Adelaide Street', 4600), useName('Johnston Road')]
  },
  {
    id: 'oak-bay-frame', place: 'Oak Bay', variant: 'Prince Andrew Place', ...observation(2026),
    description: 'A dark frame surrounds a green sign projecting from a single post. The raised street type sits by itself. Compare Wilmot Place, where a block number appears below the type.',
    limitations: `${photo} The year dates the news report. Its inset photograph is undated. The punctuation after Pl is indistinct. The post and brace are omitted.`,
    references: [s.oakFrame], examples: [useName('Prince Andrew Place')]
  },
  {
    id: 'saanich-signal', place: 'Saanich', variant: 'Quadra Street', ...observation(2025),
    description: 'White lettering on green above the intersection with Cook Street. A small street type and block sit at the right of the large name.',
    limitations: `${smallImage} The block is too small to read and has been left blank.`,
    references: [s.quadra], fields: [block], examples: [useName('Quadra Street')]
  },
  {
    id: 'saanich-turns', place: 'Saanich', variant: 'Cloverdale and Cook', ...observation(2025),
    description: 'On the same signal arm as Quadra Street, the top arrow sends drivers right toward Cloverdale Avenue. The bottom arrow points left to Cook Street. A white line separates the two names.',
    limitations: `${smallImage} The blocks are left blank. The street types are abbreviated here as Ave and St because the small letters are unclear.`,
    references: [s.quadra], fields: [field('block', 'Upper block', 8), second('Street to the left'), field('block2', 'Lower block', 8)],
    examples: [{ name: 'Cloverdale Avenue', name2: 'Cook Street' }]
  },
  {
    id: 'north-saanich', place: 'North Saanich', variant: 'District colours', ...specification,
    description: 'Council policy COU-109 calls for reflective white letters on a reflective blue background. The district encourages a common theme for names within each development.',
    limitations: 'Only the colour combination and reflectivity are specified here. Sample Road illustrates the colours. The shape, typeface, case, arrangement and dimensions are illustrative.',
    references: [s.northSaanich], examples: [useName('Sample Road')]
  },
  {
    id: 'sooke', place: 'Sooke', variant: 'District roads', ...drawing,
    description: 'Schedule 1 of policy CO-019 shows Whiffin Spit Road in white on green. The street type sits above the block number. Sooke requires both streets and their blocks to be identified at intersections.',
    limitations: 'The drawing specifies a height of 6 inches and a variable length. Font, colour and spacing are approximate.',
    fields: [block], references: [s.sookeDrawing, s.sooke], examples: [stock('Whiffin Spit Road', 1500)]
  },
  {
    id: 'sooke-private', place: 'Sooke', variant: 'Private roads', ...drawing,
    description: 'The district uses blue to distinguish private roads. The example in schedule 1 reads Evelyn Lane, with Rd above 1300 at the right.',
    limitations: 'The 6 inch height and the unusual combination of Lane and Rd follow the diagram. The example does not establish an address in use.',
    fields: [block], references: [s.sookeDrawing], examples: [stock('Evelyn Lane Road', 1300)]
  },
  {
    id: 'sooke-veteran', place: 'Sooke', variant: 'Veterans’ commemorations', custom: true, ...drawing,
    description: 'Sooke’s policy illustrates a taller white sign for streets named after local veterans. Caffery Place has the district crest on the left and a red poppy to the right of the 2300 block.',
    limitations: `The diagram specifies a height of 9 inches. Lettering and length are estimated. The crest follows the district arms. Small details on the sign are uncertain. ${poppy}`,
    keywords: 'remembrance commemorative', fields: [block], references: [s.sookeDrawing, s.sookeNames], examples: [stock('Caffery Place', 2300)]
  },
  {
    id: 'colwood', place: 'Colwood', variant: 'Walking and cycling connection', custom: true, ...observation(2021),
    description: 'Adye Road has a blue name, a yellow NO EXIT warning and a green arrow marked CONNECTION. The symbols tell people they can continue on foot or by bicycle. The city began installing these signs around Colwood Corners and Colwood Lake Estates.',
    limitations: `${photo} The white castle uses Colwood’s artwork. The hiker and bicycle on the connection arrow follow this photograph.`,
    keywords: 'bicycle pedestrian bike path wayfinding', references: [s.colwoodAdye],
    fields: [field('district', 'Traffic warning', 21), second('Arrow label')],
    examples: [{ name: 'Adye Road', district: 'No Exit', name2: 'Connection' }]
  },
  {
    id: 'comox', place: 'Comox', variant: 'Hawthorn Place', ...drawing,
    description: 'Drawing R19 shows HAWTHORN PL in white capitals on a blue, double-sided aluminium sign. The town specifies 100 mm Helvetica Compact at 80% width. The main name and PL have the same height.',
    limitations: 'The drawing uses nominal metric heights and lengths of 16–32 inches in 2 inch steps. Arimo stands in for Helvetica Compact. Lettering is fitted to the longest blank when necessary. The white ship follows the town’s earlier sail plan.',
    references: [s.comox], examples: [useName('Hawthorn Place')]
  },
  {
    id: 'saanich', place: 'Saanich', variant: 'Tolmie and Alder', ...observation(2014),
    description: 'The green signs at Tolmie Avenue and Alder Street have a large mixed-case name, a small Av or St and a block number. Drawing C18SS shows how the two signs cross above a stop sign.',
    limitations: 'The drawing shows 150 and 230 mm options and does not prescribe the photographed lettering. This example uses 150 mm. The colours and proportions follow the corner photograph.',
    references: [s.tolmie, s.saanich], fields: [block], examples: [stock('Tolmie Avenue', 800), stock('Alder Street', 3200)]
  },
  {
    id: 'campbell-river', place: 'Campbell River', variant: 'At a stop sign', ...drawing,
    description: 'The CR-R18 schematic has black capitals and a block of three zeros below AVE. The city specifies an extruded aluminium blade with length to suit the name.',
    limitations: 'Both dimensions vary. This example uses a 150 mm height and interprets the bylaw’s “reflectorized while” as white. The schematic uses E as the sample name.',
    references: [s.cr18, s.campbell], fields: [block], examples: [stock('E Avenue', '000')]
  },
  {
    id: 'campbell-river-signal', place: 'Campbell River', variant: 'At traffic lights', ...drawing,
    description: 'Here the colours change to reflective white lettering on blue. CR-R19 shows a 300 mm sign, 1580 mm long for S.Dogwood Street and 1300 mm for S. Alder Street.',
    limitations: 'The blue logo has a white outline as on the drawing. The spacing after the S follows the two different examples. Other lengths and the lettering are estimates.',
    references: [s.cr19, s.campbell], examples: [useName('S.Dogwood Street'), useName('S. Alder Street')]
  },
  {
    id: 'langford', place: 'Langford', variant: 'Core and other public roads', ...specification,
    description: 'Black capitals on white, 150 mm high. The coat of arms is in full colour in the core and black on other public roads outside the collector category.',
    limitations: `${privateNote} Choose Colour or Black to compare the two treatments. The reconstructed arms, their placement and the sample street name are illustrative.`,
    references: [s.langford], fields: [field('district', 'Arms (Colour or Black)', 8)],
    examples: [{ name: 'Sample Road', district: 'Colour' }, { name: 'Sample Road', district: 'Black' }]
  },
  {
    id: 'langford-collector', place: 'Langford', variant: 'Collector roads', ...specification,
    description: 'Collector roads have taller 230 mm signs. The city calls for a full-colour coat of arms and detailing alongside the black lettering on white.',
    limitations: `${privateNote} The placement of the reconstructed arms and the street name are illustrative. Other detailing is unspecified.`,
    references: [s.langford], examples: [useName('Sample Road')]
  },
  {
    id: 'langford-private', place: 'Langford', variant: 'Private roads', ...specification,
    description: 'Reflective white capitals on reflective blue, on a 150 mm extruded aluminium sign. The private-road row specifies no coat of arms.',
    limitations: `${privateNote} The street name is illustrative.`,
    references: [s.langford], examples: [useName('Sample Road')]
  },
  {
    id: 'parksville-signal', place: 'Parksville', variant: 'Island Highway junctions', custom: true, ...observation(2025), observed: [2024, 2025],
    description: 'White mixed-case lettering sits below a shallow band with a central motif. The Alberni Highway sign uses a full-height Hwy. The other sign reads S. Corfield St N.',
    limitations: `${smallImage} Glare makes the green particularly uncertain. The orange shape is an outline study. The emblem’s subject and the fine lettering remain unresolved. The small marks beside S and N are interpreted as stops.`,
    references: [s.parksville, s.corfield], examples: [useName('Alberni Highway'), useName('S. Corfield St N.')]
  },
  {
    id: 'victoria-chinatown', place: 'Victoria', variant: 'Chinatown', custom: true, ...observation(2017), observed: [2006, 2017],
    description: 'On these red signs, read the right-hand Chinese column first, then the left. The large English name omits the street type. A small number appears at the lower right.',
    limitations: `${photo} The decorative lettering is approximated. The Fisgard number is unclear and has been left blank.`,
    keywords: 'bilingual Chinese', references: [s.vicRed, s.vicFisgard, s.vicHistory], fields: [chinese, block],
    examples: [{ ...stock('Government Street', 1700), name2: '加富門街' }, { name: 'Fisgard Street', name2: '菲斯格街' }]
  },
  {
    id: 'victoria-fan-tan', place: 'Victoria', variant: 'Fan Tan Alley', custom: true, ...observation(2018), observed: [2012, 2018],
    description: 'At Fan Tan Alley, the three Chinese characters run from right to left above a full English line. The photographs show a dragon beside the characters.',
    limitations: `${photo} The decorative type is approximated. The reconstructed dragon follows the 2018 panel. The last character follows the photographed plaque. The walking guide also uses a different form of the name.`,
    keywords: 'Chinatown bilingual Chinese', references: [s.fanTan, s.fanTanOld, s.vicHistory], fields: [chinese],
    examples: [{ name: 'Fan Tan Alley', name2: '番攤里' }]
  }
]
const lakeNote = 'Lake Country specifies FHWA Series C2001 CA on 2 mm flat aluminium. The model uses a Series C substitute. The white ink, 150 mm height, letter case and sample wording are illustrative.'
const signalNote = 'The standard calls for 250 mm white “clear-vue” lettering on green with Type 9 sheeting. The local authority may require other colours or internal illumination.'
const signalEstimate = 'The drawing uses a substitute alphabet, an assumed 400 mm background height and sample wording.'
const lyon = stock('Lyon Street', 200)
const third = stock('3rd Avenue', 300)
const kelly = stock('Kelly Street', 400)
const fifth = stock('5th Avenue', '')

const interior = [
  {
    id: 'skin-tyee', place: 'Skin Tyee Band', variant: 'Oaklynn Drive', custom: true, ...observation(2024),
    description: 'Man Cave Creations made this framed plaque for the street named after Oaklynn Schweder at the band office. The raised serif letters spell Oaklynn above Drive. The second picture shows the face close up.',
    limitations: `${photo} A flat drawing indicates the relief with two tones. The photograph documents presentation of the plaque. Installation had yet to be confirmed.`,
    references: [s.oaklynn], examples: [useName('Oaklynn Drive')]
  },
  {
    id: '100-mile-house', place: '100 Mile House', variant: 'Birch and First', custom: true, ...observation(2024),
    description: 'Dark blue serif lettering on white. A curved green end panel finishes in a narrow navy strip. The green is at the left on Birch Avenue and the right on First Street in this view.',
    limitations: `${photo} The photograph and its captions identify the two names. Part of First is hidden behind Birch. Roboto Slab stands in for the serif lettering.`,
    keywords: 'One Hundred Mile House', references: [s.hundredMile], fields: [field('side', 'Green end (left or right)', 5)],
    examples: [{ name: 'Birch Avenue', side: 'Left' }, { name: 'First Street', side: 'Right' }]
  },
  {
    id: 'burns-lake', place: 'Burns Lake', variant: 'Francois Lake Drive', ...observation(2023),
    description: 'The narrow white capitals read FRANCOIS LK DR. LK is as tall as the name. DR is smaller and set apart. The sign sits above a stop sign at Highway 16 near the rail crossing.',
    limitations: `${photo} The photograph is overexposed, so the shade of green is uncertain. The location does not identify which authority installed the sign.`,
    references: [s.burnsCorner], examples: [useName('Francois Lake Drive')]
  },
  {
    id: 'cranbrook-baker', place: 'Cranbrook', variant: 'Baker Street corner', custom: true, ...observation(2025),
    description: 'At 10th Avenue South, the green corner sign stacks BAKER over STREET in white serif capitals. The smaller word is centred below the name. The overhead sign abbreviates the same street.',
    limitations: `${photo} The edge of the sign is in shadow. The serif type is approximated with Tinos Bold.`,
    references: [s.bakerCorner], examples: [useName('Baker Street')]
  },
  {
    id: 'cranbrook-avenue', place: 'Cranbrook', variant: '10th Avenue South', custom: true, ...observation(2025),
    description: 'An arched green sign crosses the Baker Street sign. It has a raised TH, a full-height AVENUE S and a smaller line below a white rule. The former name of 10th Avenue South was Norbury Avenue.',
    limitations: `${photo} The small line is partly obscured. “Norbury Avenue” illustrates the historical name confirmed by the archive caption. Its exact abbreviation on the sign is unresolved. The tiny light shape in the arch is unresolved. The diagram preserves only its approximate outline and leaves the small upper lettering blank.`,
    references: [s.bakerCorner, s.norbury], fields: [second('Former name')], examples: [{ name: '10th Avenue South', name2: 'Norbury Avenue' }]
  },
  {
    id: 'cranbrook-signal', place: 'Cranbrook', variant: 'Baker Street overhead', ...observation(2026),
    description: 'The green overhead sign at 10th Avenue reads BAKER ST on one line. Compare the two-line sign on the corner post.',
    limitations: `${smallImage} The February photograph shows the sign above the intersection after conversion to a four-way stop. A later report describes removal of the traffic light. The sign’s present status is uncertain.`,
    references: [s.bakerSignal, s.bakerRemoval], examples: [useName('Baker Street')]
  },
  {
    id: 'cranbrook-tenth', place: 'Cranbrook', variant: 'Former 10th Street North', ...observation(2023),
    description: 'A blue sign with the full word STREET and a raised TH. In January 2023 the city resolved a mix of addresses on this stretch by adopting Kootenay Street North.',
    limitations: `${photo} The report shows one sign reading 10TH STREET N at the time of the change. It does not establish how long the sign remained.`,
    references: [s.kootenay], examples: [useName('10th Street North')]
  },
  {
    id: 'cranbrook-north', place: 'Cranbrook', variant: 'Kootenay and 10th', custom: true, ...observation(2023),
    description: 'A second blue sign on the same road read KOOTENAY (10TH) ST N. The number is in parentheses with a raised TH. The two signs record the different names once used between 18th and 24th avenues.',
    limitations: `${photo} This is a historical example. The 2023 report described the two surviving signs at the time of the vote to use Kootenay Street North.`,
    references: [s.kootenay], fields: [second('Number in parentheses')], examples: [{ name: 'Kootenay Street North', name2: '10th' }]
  },
  {
    id: 'revelstoke', place: 'Revelstoke', variant: 'Victoria and Mackenzie', ...observation(2025),
    description: 'Two dark signs project from the same post. Victoria Road East has a raised RD and full-size E. Mackenzie Avenue has a raised AVE.',
    limitations: `${photo} The sign faces look nearly black in overcast light. Their exact colour is uncertain.`,
    references: [s.revelstoke], examples: [useName('Victoria Road East'), useName('Mackenzie Avenue')]
  },
  {
    id: 'kamloops-uji', place: 'Kamloops', variant: 'Uji Way', custom: true, ...observation(2022),
    description: 'Near Riverside Park, the green sign reads 宇治通り above UJI WAY, with a white torii on the left. Kamloops and Uji, Japan, formalized their sister city relationship on 1990-07-01.',
    limitations: `${photo} The gate is a simplified drawing. The date belongs to the sister city agreement. The sign is visible in the lower right of the photograph.`,
    keywords: 'Japanese bilingual sister cities', references: [s.ujiSign, s.uji], fields: [second('Japanese inscription')],
    examples: [{ name: 'Uji Way', name2: '宇治通り' }]
  },
  {
    id: 'kamloops-spurraway', place: 'Kamloops', variant: 'Spurraway and Reighmount', ...observation(2022),
    description: 'At Spurraway Road and Reighmount Drive the block still sits above the street type. The white lettering is closer to a conventional sans serif, with a wide W and rounded numbers. Two bolts fasten each sign at the right.',
    limitations: `${photo} Arimo stands in for the typeface. The bolts and post are omitted.`,
    references: [s.kamloopsSpurraway], fields: [block], examples: [stock('Spurraway Road', 4900), stock('Reighmount Drive', 200)]
  },
  {
    id: 'kamloops-victoria', place: 'Kamloops', variant: 'Victoria Street by the Plaza Hotel', ...observation(2012),
    description: 'The green overhead sign reads VICTORIA ST. The smaller ST sits to the right of VICTORIA. A narrow white outline follows the rounded corners.',
    limitations: `${photo} The sign appears at the right edge of a 2012 photograph. The type and narrow border are estimated.`,
    references: [s.kamloopsPlaza], examples: [useName('Victoria Street')]
  },
  {
    id: 'kamloops-signal', place: 'Kamloops', variant: 'Overhead avenues', ...observation(2022),
    description: 'At Victoria Street the green overhead sign spells out THIRD AVE. At Lansdowne Street the sign reads 5TH AVE. Both use full-height capitals and omit the block number.',
    limitations: `${photo} The one-way arrow mounted below THIRD AVE is a separate sign.`,
    aliases: { 'Third Avenue': '3rd Victoria', '5th Avenue': 'fifth Lansdowne' },
    references: [s.kamloopsThird, s.kamloopsFifth], examples: [useName('Third Avenue'), useName('5th Avenue')]
  },
  {
    id: 'prince-george-numbered', place: 'Prince George', variant: 'Numbered avenue', ...observation(2015),
    description: 'At Lyon Street, the 3rd Avenue sign has a raised RD, full-height AVE and 300 at upper right. At Kelly Street, 5th Avenue uses the same raised ordinal. No block number is visible there.',
    limitations: `${photo} These are the upper signs in the English and Punjabi pairs.`,
    aliases: { '3rd Avenue': 'third 3 Lyon', '5th Avenue': 'fifth 5 Kelly' },
    references: [s.pg, s.pgKelly], fields: [block], examples: [third, fifth]
  },
  {
    id: 'prince-george-punjabi', place: 'Prince George', variant: 'English and Punjabi', custom: true, ...observation(2015),
    description: 'At 3rd Avenue and Lyon Street and at 5th Avenue and Kelly Street, a longer Punjabi sign hangs below each English one. Local temples paid for the signs and the city made and installed them to help visitors find the temples.',
    limitations: `${photo} The Gurmukhi follows the visible lettering. These transcriptions need review by a fluent reader. Editing the English name leaves the Punjabi inscription unchanged.`,
    keywords: 'bilingual Gurmukhi Sikh Guru Gobind Singh', aliases: { '3rd Avenue': 'third 3', '5th Avenue': 'fifth 5' },
    references: [s.pg, s.pgKelly], fields: [block, second('Punjabi inscription')],
    examples: [
      { ...lyon, name2: 'ਲਾਇਯਨ ਸਟਰੀਟ' }, { ...third, name2: '3rd ਐਵੀਨਊ' },
      { ...kelly, name2: 'ਕੈਲੀ ਸਟਰੀਟ' }, { ...fifth, name2: '5th ਐਵੀਨਊ' }
    ]
  },
  {
    id: 'osoyoos', place: 'Osoyoos', variant: 'Block range tab', custom: true, ...drawing,
    description: 'Osoyoos puts the block range on a rectangular tab below a round-ended street name. Figure 1 shows CHARDONNAY CT in 4 inch black capitals on reflective white. The town uses CR for Crescent and CIR for Circle.',
    limitations: 'The specified heights are 6 inches for the main panel and 2½ inches for the tab, which is 9 inches wide. The typeface, end curves and width of the main panel are estimates from the diagram.',
    references: [s.osoyoos], fields: [field('block', 'Block range', 16)], examples: [stock('Chardonnay Court', '1 - 20')]
  },
  {
    id: 'sicamous-old-town', place: 'Sicamous', variant: 'Old Town Road souvenir', custom: true, ...observation(2019),
    description: 'After repeated thefts of the Old Town Road sign, Sicamous produced a souvenir version for sale. Tall white capitals and a smaller raised RD sit inside a fine white border.',
    limitations: `${photo} This is the souvenir shown by the district. The sign uses the Sicamous script mark. The small lettering below it relies on the district’s wordmark. The photograph does not establish the design of the installed signs.`,
    references: [s.sicamous, s.sicamousSale], examples: [useName('Old Town Road')]
  },
  {
    id: 'kitimat', place: 'Kitimat', variant: 'Wilson Street', ...observation(2025),
    description: 'The dark blue sign reads WILSON in white capitals with no street type visible. The 2025 report identifies the street as a tribute to Haisla artist Lyle Wilson.',
    limitations: `${photo} This sighting is specific to Wilson Street. The Haisla Nation’s separate street signs are in Kitamaat Village.`,
    references: [s.kitimat], examples: [useName('Wilson')]
  },
  {
    id: 'trail', place: 'Trail', variant: 'East Trail', ...observation(2026),
    description: 'White condensed capitals and a full-height abbreviation on blue extruded signs, photographed at Goepel Street and Second Avenue.',
    references: [s.trail], examples: [useName('Goepel Street'), useName('Second Avenue')]
  },
  {
    id: 'penticton', place: 'Penticton', variant: 'Signal arms', ...observation(2015), observed: [2015, 2026],
    description: 'The Westminster Avenue sign has condensed white capitals, a smaller AVE aligned at the bottom and a narrow white inset border on dark blue. The Eckhardt Avenue sign at Main Street also uses a smaller AVE.',
    limitations: `${photo} The Eckhardt sign is distant. Its lettering and border are modelled on the clearer Westminster example.`,
    references: [s.penticton, s.eckhardt], examples: [useName('Westminster Avenue'), useName('Eckhardt Avenue')]
  },
  {
    id: 'penticton-corner', place: 'Penticton', variant: 'Corner posts', ...observation(2025), observed: [2025, 2026],
    description: 'White capitals on blue with a smaller abbreviation at the right. The photographs show Penticton Avenue at Manitoba Street and Bassett Street at Westminster Avenue.',
    limitations: `${photo} The pair at Bassett has a fine light edge. Its thickness and the block details on Westminster are unclear.`,
    references: [s.pentCorner, s.bassett], examples: ['Penticton Avenue', 'Manitoba Street', 'Bassett Street', 'Westminster Avenue'].map(useName)
  },
  {
    id: 'vernon-signal', place: 'Vernon', variant: '43rd Avenue', ...observation(2026),
    description: 'Over the intersection with 27th Street, the number and AVE are white on a blue field. The little RD sits at the top of the number.',
    limitations: smallImage, keywords: '43 Avenue', references: [s.vernonPhoto, s.vernon], examples: [useName('43rd Avenue')]
  },
  {
    id: 'clinton-vimy', place: 'Clinton', variant: 'Vimy Lane', custom: true, ...observation(2022),
    description: 'A red poppy and white VIMY LANE lettering on green mark the lane dedicated on 2022-04-09. The street type is written in full.',
    limitations: `${photo} ${poppy}`, keywords: 'remembrance veterans', references: [s.clinton], examples: [useName('Vimy Lane')]
  },
  {
    id: 'sun-peaks', place: 'Sun Peaks', variant: 'Village Way', ...observation(2022),
    description: 'Mixed-case white lettering on a dark green blade. The street type is smaller and raised at the right.',
    limitations: `${photo} Village Way is the clearer of the two signs. The intersecting street is identified in the caption.`,
    references: [s.peaks], examples: [useName('Village Way'), useName('Sun Peaks Road')]
  },
  {
    id: 'bonaparte-roper', place: 'Bonaparte', variant: 'Roper Road', ...observation(2006),
    description: 'On the Bonaparte reserve, white capitals and a full stop after RD appear on a dark green sign. The English and Secwepemctsín wording is on the stop sign below it. The Roper Road blade itself reads only in English.',
    limitations: `${photo} The stop sign is outside this street-name drawing.`,
    keywords: 'Stuctwesemc', references: [s.bonaparte], examples: [useName('Roper Road')]
  },
  {
    id: 'kelowna-guisachan', place: 'Kelowna', variant: 'Guisachan and Rose', custom: true, ...observation(2024),
    description: 'A left arrow points to Rose Avenue, written in parentheses below the dividing line. Guisachan Road and the block number occupy the upper panel in white capitals on blue.',
    limitations: `${photo} The second street type is fixed as AV on the photographed example.`,
    references: [s.rose, s.kelowna], fields: [block, second('Avenue to the left')], examples: [{ ...stock('Guisachan Road', 1100), name2: 'Rose Avenue' }]
  },
  {
    id: 'lake-country', place: 'Lake Country', variant: 'Public roads', ...specification,
    description: 'Lake Country specifies engineering-grade green for the street-name background. Strata roads have their own colour.',
    limitations: lakeNote, references: [s.lakeCountry], examples: [useName('Sample Road')]
  },
  {
    id: 'lake-country-strata', place: 'Lake Country', variant: 'Strata roads', ...specification,
    description: 'Blue identifies a strata road under the same bylaw that specifies green for other street signs.',
    limitations: lakeNote, references: [s.lakeCountry], examples: [useName('Sample Road')]
  },
  {
    id: 'west-kelowna', place: 'West Kelowna', ...specification,
    description: 'West Kelowna specifies white letters on a reflective green sign. At signals the white lettering must be reflective. The city calls for diamond-grade sheeting with protective film.',
    limitations: `${textOnly} The 150 mm height and sample wording are assumptions.`,
    references: [s.westKelowna], examples: [useName('Sample Road')]
  },
  ...['Coldstream', 'Summerland'].map((place) => ({
    id: `${place.toLowerCase()}-signal`, place, variant: 'Signal arm', ...specification,
    description: signalNote, limitations: signalEstimate, references: [s[place.toLowerCase()]], examples: [useName('Sample Road')]
  }))
]
const okanagan = [
  { name: 'Alumni Avenue', name2: 'np̕aƛ̕mqsts iʔ scmaʔmayaʔs', name3: 'graduated with higher learning' },
  { name: 'Athletics Court', name2: 'snk̕ʷak̕ʷulstn', name3: 'a place of physical training' },
  { name: 'Discovery Avenue', name2: 'sk̕әɬpax̌әx̌num̕t', name3: 'discovery of a new idea' },
  { name: 'Diversity Place', name2: 'cnt̕uxʷliws', name3: 'variations within a group' },
  { name: 'International Mews', name2: 'xәƛ̕pulaxʷ iʔ cwilx', name3: 'nations throughout the land' },
  { name: 'Knowledge Lane', name2: 'aʔ cmystim', name3: 'what we know through fact' },
  { name: 'Lower Residence Lane', name2: 'sniliʔtn', name3: 'a place where people stay' },
  { name: 'Research Road', name2: 'sƛ̓aʔƛ̓ʔam tә spax̌ax̌t', name3: 'searching for knowledge' },
  { name: 'Transit Way', name2: 'naʔuʔkʷmn iʔ sxʷaʔxʷuytns', name3: 'the transportation path' },
  { name: 'University Way', name2: 'nwist snmaʔmayaʔtn', name3: 'higher learning place' },
  { name: 'Upper Campus Way', name2: 'xwiɬ k̕әl tqәltkusms', name3: 'path to the upper place' },
  { name: 'Upper Residence Place', name2: 'sniliʔtn', name3: 'a place where people stay' }
]

const hulquminum = second('Hul’q’umi’num’ name')
const gloss = field('name3', 'Meaning')
const languages = [
  {
    id: 'lytton-fifth', place: 'Lytton', variant: 'Fifth Street', ...observation(2020),
    description: 'Two yellow signs share a post. A cluster of baskets precedes “cheeyksht” in lower case on the upper blade. Below, “Fifth” appears in the side of a freight car behind a steam locomotive.',
    limitations: `${photo} This is a historical view. The upper line is a visual transcription. Check it with a speaker before reuse. The weave follows a study of the Lytton First Nation emblem. The mounting bracket hides part of the wheel arrangement.`,
    keywords: 'bilingual Lytton First Nation Nłeʔkepmxcín train locomotive rail baskets', references: [s.lyttonFifth, s.baskets],
    fields: [second('Upper sign')], examples: [{ name: 'Fifth', name2: 'cheeyksht' }]
  },
  {
    id: 'kitamaat-village', place: 'Kitamaat Village', variant: 'Haisla Nation · Raven Crescent', custom: true, ...observation(2026),
    description: 'Teresa Windsor based the blade on the gélw̓a, or canoe. The left and right ends carry different ornaments. The Haisla Nation describes its use of x̄áʼisla and English. The report describes 14 metal street signs.',
    limitations: `${photo} The blue strip is visible beneath the curved hull in the presentation photo. Its construction is unknown. The lettering is a visual transcription. Confirm the marks with a speaker before reuse.`,
    keywords: 'xaisla Haisla canoe Raven', references: [s.haisla, s.kitamaat], fields: [second('x̄áʼisla name')],
    examples: [{ name: 'Raven Cresc.', name2: 'ḡaax̄' }]
  },
  {
    id: 'duncan-station', place: 'Duncan', variant: 'Station Street', ...observation(2024),
    description: 'In downtown Duncan, Station Street has a curved crown with the city mark. On the lower line, Shelh is raised beside Liloot and the English gloss “Train” is in parentheses.',
    limitations: `${photo} The city clock tower and the Cowichan Tribes emblem also appear on the earlier proposal. The small circular lettering cannot be read on the installed blade. The lettering follows the installed sign photographed in 2024. The 2021 report shows a proposal.`,
    keywords: 'Hul’q’umi’num’ Hulquminum Cowichan', references: [s.duncan, s.duncanProposal],
    fields: [hulquminum, field('district', 'Raised word', 20), gloss], examples: [{ name: 'Station Street', name2: 'Liloot', district: 'Shelh', name3: 'Train' }]
  },
  {
    id: 'duncan-government', place: 'Duncan', variant: 'Government Street', ...observation(2024),
    description: 'At the same corner as Station Street, the Government Street sign has a straight top. Below the English street name it reads “Hwulmuhw (First People)”.',
    limitations: `${photo} The wording comes from the 2024 photograph. The list in the earlier proposal differs from the installation.`,
    keywords: 'Hul’q’umi’num’ Hulquminum Cowichan', references: [s.duncan, s.duncanProposal],
    fields: [hulquminum, gloss], examples: [{ name: 'Government Street', name2: 'Hwulmuhw', name3: 'First People' }]
  },
  {
    id: 'ubc-okanagan-former', place: 'UBC Okanagan', variant: 'Earlier blue pair', ...observation(2010),
    description: 'In 2010, Discovery Avenue had two blue plates. The smaller plate with the Syilx name hung below the English street sign. The 2022 installation combined the names on a single panel and added a gloss.',
    limitations: `${photo} The university shield is clearer on the crossing University Way sign. The lower line is a visual transcription of the 2010 photograph. Refer to the university’s updated Nsyilxcn names for present usage.`,
    keywords: 'University of British Columbia Kelowna campus', references: [s.ubcOld, s.discovery, s.ubcNames],
    fields: [second('Lower inscription')], examples: [{ name: 'Discovery Avenue', name2: 'sk’əɬpaxəxnumt' }]
  }
]

// Retain the upstream IDs and their links. New sightings supplement those drawings.
// Years in "observed" are individual sightings, not a range of continuous use.
const updates = {
  'bc-ministry-overhead': {
    description: 'Green sign on a traffic-signal arm, 300 mm high. At the Beacon Avenue intersection in Sidney the sign reads Highway 17.',
    limitations: 'The second example sets the photographed wording in the ministry layout. The photo alone does not confirm its dimensions or establish a town-wide design.',
    aliases: { 'Highway 17': 'Sidney Beacon Avenue Patricia Bay Highway' },
    moreSources: [s.sidneyHighway], moreExamples: [useName('Highway 17')]
  },
  'bc-ministry-directions': {
    description: 'The left turn appears above the right turn. The sign over Highway 97 in Summerland directs traffic left to Solly Road and right to Prairie Valley Road.',
    limitations: 'The second example follows the wording visible in the photograph and confirmed in the article body. Its caption mentions Rosedale Avenue in error. The dimensions follow the ministry drawing.',
    aliases: { 'Solly Road': 'Summerland Highway 97' },
    moreSources: [s.summerHighway], moreExamples: [{ name: 'Solly Road', name2: 'Prairie Valley Road' }]
  },
  nanaimo: {
    description: 'The 200 mm sign has white Helvetica Medium lettering on blue. A photographed example reads Vanderneuk Rd. at Rutherford Road.',
    limitations: 'The border and shade are illustrative. Arimo stands in for Helvetica. The Vanderneuk photograph confirms the wording and colour combination. Its dimensions are unknown.',
    moreSources: [s.vanderneuk], moreExamples: [useName('Vanderneuk Road')]
  },
  vancouver: {
    description: 'Mixed case on a sloping black field. The 2022 photographs show Trutch Street before its renaming. Compare the Aqua Street drawing for the city’s specified blank sizes.',
    limitations: `${photo} The manual gives a 7 inch height and six lengths for this style. This model retains the proportions of the photographed signs.`,
    moreSources: [s.patQuinn, s.vancouver, s.vancouverSale], moreExamples: [stock('Trutch Street', 1900), stock('Pat Quinn Way', 700)]
  },
  'vancouver-capitals': {
    moreSources: [s.patQuinn], moreExamples: [stock('Expo Boulevard', '000')],
    limitations: `${photo} The bracket partly hides the curved city name. The Robson crest is a simplified study. The photograph of Expo Boulevard does not establish the same emblem.`
  },
  'view-royal': {
    limitations: 'Arimo narrowed stands in for Helvetica Compact. The small white panel carries the town’s crowned sailing vessels.'
  },
  'view-royal-private': {
    limitations: 'Highway Gothic D stands in for the specified E(M). The same town emblem appears above the private road caption.'
  },
  surrey: {
    custom: true, label: 'Surrey · Heritage and commemorative strips', observed: [],
    description: 'A black strip below the number gives a second name. Surrey’s 2019 report shows Komagata Maru Way on 75A Avenue. Will Senger Way reverses the order of the signs.',
    limitations: 'The city drawings illustrate the design. The 75A Avenue example comes from the proposal for 120, 120A and 121A streets. It does not document each installation.',
    references: [s.surrey, s.surreyMaru, s.surreyJohnston, s.cloverdaleDrawing], keywords: '75A Avenue', moreExamples: [{ name: '75 A Avenue', name2: 'Komagata Maru Way' }]
  },
  'richmond-bc': {
    limitations: `${photo} Point Avenue comes from the earlier catalogue. The city’s SD_ST-NAME sheet covers the separate overhead sign.`,
    moreSources: [s.richmondSD]
  },
  'north-vancouver-district': {
    label: 'District of North Vancouver · Former capitals',
    description: 'Black capitals on a white ribbed sign. Lampman Place appears in the 2021 auction photograph after the district replaced signs in Blueridge and Seymour Heights.',
    references: [s.northAuction, s.northVan], moreExamples: [stock('Lampman Place', 2400)]
  },
  'west-vancouver': {
    description: 'The sign above the stop sign reads Westhill Dr with 2500 below the street type. The white edge rounds the corners of the blue panel.',
    limitations: `${photo} The file is titled Westhill Way, but the legible sign facing the camera reads Westhill Dr.`
  },
  chilliwack: {
    observed: [2020, 2023], moreSources: [s.chilliwack, s.chilliCorner, s.nevin], moreExamples: ['Yale Road', 'Sache Street', 'Trutch Avenue', 'Ford Road', 'Nevin Road'].map(useName),
    description: 'Green capitals on a white extruded blade, with a smaller raised type. The photographs cover Yale and Sache in Rosedale, Vicars and Trutch in Chilliwack and Ford and Nevin in the east. The last photograph is an undated file image published in 2025.',
    limitations: `${photo} The 2014 bylaw calls for 300 mm blades and 100 mm Arial capitals. The photographs do not establish that these particular signs match those dimensions.`
  },
  victoria: {
    custom: true, label: 'Victoria · Su’it Street',
    description: 'On the blue blade, the Lekwungen spelling and pronunciation sit below the English form. The city unveiled the sign with the Esquimalt and Songhees First Nations in July 2022. The name means “truth”.',
    limitations: `${photo} The second line follows the sign in Capital Daily. The city’s news release prints səʔit without the accent. The single-line Cook Street example is illustrative.`,
    keywords: 'bilingual Indigenous language Su\'it Songhees Esquimalt', references: [s.vicCapital, s.vicSuit]
  },
  'victoria-downtown': {
    custom: true, references: [s.vicDowntown], moreExamples: [stock('Johnson Street', 600)],
    description: 'Light capitals on black in the downtown core. STREET is written in full above the block number. The city began phasing out the earlier bastion signs in 2021.'
  },
  kelowna: {
    description: 'White on blue with a white edge. The 150 mm drawing leaves a margin on the left. The smaller street type sits above the block. The logo appears in the title block of the drawing.',
    references: [s.kelowna]
  },
  'kelowna-oversize': { references: [s.kelowna] },
  'kelowna-advance': {
    references: [s.kelowna],
    limitations: 'The guide lettering is a reconstruction. The long arrow uses the geometry in SS-R62. The shade of blue is an estimate.'
  },
  'kelowna-overhead': {
    description: 'The SS-R62 signal-arm example is 380 mm high. Section 6.20 specifies white letters 215 mm high on blue, subject to local colour requirements.',
    references: [s.kelowna, s.kelownaArm]
  },
  kamloops: {
    label: 'Kamloops · Corner signs', observed: [2021, 2022, 2023],
    description: 'On these green signs the block number sits above the street type. At 10th and 11th avenues, the ordinal th stays lower case while NICOLA is in capitals. The block on Nicola changes from 900 to 1000 between the corners.',
    limitations: `${photo} The Nicola Street example shows the corner at 10th Avenue. At Hillside the sign reads DR, although the photograph title says Road.`,
    moreSources: [s.kamloopsEleventh, s.kamloopsDownie, s.kamloopsHillside],
    moreExamples: [stock('Nicola Street', 900), stock('10th Avenue', 600), stock('11th Avenue', 500), stock('Downie Street', 700), stock('Hillside Drive', 1500)]
  },
  'prince-george': {
    label: 'Prince George · Named street', observed: [2015, 2023],
    description: 'White capitals on a green extruded sign. The street type sits above the block number. Lyon Street shows 200 and Kelly Street shows 400. At Southridge, the Dakelh Ti blade has TI over 7000. The crossing sign reads SOUTHRIDGE with 7000 at lower right.',
    limitations: `${photo} The earlier catalogue supplies the Marleau Road drawing. Its Citizen photograph was unavailable for this review. The city confirms the location. Two 2015 photographs verify Lyon and Kelly. The 2023 Southridge photo shows the lower left corner of the Dakelh Ti sign behind the other blade.`,
    moreSources: [s.pg, s.pgKelly, s.pgDakelh, s.pgSouthridge],
    moreExamples: [lyon, kelly, stock('Dakelh Ti', 7000), stock('Southridge', 7000)]
  },
  'vancouver-pair': {
    keywords: 'Musqueam Trutch Street Kitsilano', moreSources: [s.musqueam, s.vanPair, s.vanHistory],
    description: 'The upper sign bears the legal name in hən̓q̓əmin̓əm̓, the language of Musqueam. The teal sign below gives the English translation, Musqueamview. Musqueam and the city unveiled the pair on the former Trutch Street on 2025-06-20.'
  },
  'ubc-vancouver': {
    limitations: `${photo} Noto Sans stands in for the serif hən̓q̓əmin̓əm̓ lettering. The salmon and woven field are a study of the visible crop on West Mall. The UBC shield uses the university’s artwork.`,
    description: 'UBC unveiled the bilingual signs in April 2018. By February 2019 the university reported signs on nine major streets at Point Grey. The photograph at University Boulevard and West Mall shows both English names above a hən̓q̓əmin̓əm̓ name and its meaning.',
    keywords: 'University of British Columbia campus Point Grey Musqueam', moreSources: [s.ubcWest, s.ubcCampus],
    moreExamples: [{ ...stock('West Mall', 2000), name2: 'sme:ntásəm', name3: 'facing the mountains' }]
  },
  'ubc-okanagan': {
    keywords: 'University of British Columbia campus Kelowna Syilx',
    description: 'UBC publishes 12 Nsyilxcn street names with meanings and recordings. The En’owkin Centre’s language keepers and speakers developed the updated names. The Okanagan Nation Alliance chose the blue-green colour, inspired by Kalamalka Lake.',
    limitations: `The university’s illustrations give proportions. The 300 mm height is assumed. ${campus} The spelling and punctuation follow UBC’s written list.`,
    references: [s.ubcNames, s.ubcAudio], examples: okanagan
  },
  ucluelet: {
    description: 'The District and Yuułuʔiłʔatḥ unveiled signs at Otter Street and Peninsula Road on 2022-07-29. The West Barkley dialect of Nuučaan̓uɫ is above the English lettering on the green sign.',
    keywords: 'Nuu-chah-nulth', moreSources: [s.ucluelet], moreExamples: [{ name: 'Otter Street', name2: 'k̓ʷak̓ʷaƛ t̓ašii' }]
  }
}

const revise = (format) => {
  const { moreSources = [], moreExamples = [], ...changes } = updates[format.id] ?? {}
  return {
    ...format, references: [...format.references, ...moreSources], examples: [...format.examples, ...moreExamples],
    custom: format.family === 'languages', ...changes
  }
}

const group = (family, formats) => formats.map((format) => ({
  family, fields: [], custom: family === 'languages',
  label: [format.place, format.variant].filter(Boolean).join(' · '), ...format
}))

export const formats = [
  ...britishColumbia.formats.map(revise),
  ...group('mainland', [...lowerMainland, ...vancouver, ...moreMainland, ...crossroads]),
  ...group('island', island),
  ...group('interior', interior),
  ...group('languages', languages)
]
