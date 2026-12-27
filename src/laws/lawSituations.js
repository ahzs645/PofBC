// Everyday starting points on the Laws page, chosen and checked by hand against the held wording.
// Each names one to three main Acts and the sections to read first, then Acts that also apply.
// scripts/build-law-map.mjs stops if an Act or section here is missing or repealed, and the wording
// quoted in ACROSS has to match the Act.

/** `sections` are printed numbers in the body of the Act. `local` says local rules matter too. */
export const SITUATIONS = [
  { id: 'rent', group: 'Home', title: 'Renting a home', you: 'You, renting a home',
    main: [['02078', ['32', '41', '19', '28', '58']]], also: ['96210', '12025'],
    words: 'tenant tenancy landlord lease apartment eviction deposit' },
  { id: 'strata', group: 'Home', title: 'Living in a strata', you: 'You, in a strata',
    main: [['98043', ['91', '99', '108', '119', '121']]], also: ['12025', '96250'],
    words: 'condo townhouse council bylaws fees levy' },
  { id: 'build', group: 'Home', title: 'Building a house', you: 'You, building a house', local: true,
    main: [['98031', ['22', '20']], ['15002', ['3']]], also: ['03039', '96250'],
    words: 'construction permit code warranty owner builder' },
  { id: 'short-term-rental', group: 'Home', title: 'Renting out a room to visitors', you: 'You, hosting visitors', local: true,
    main: [['23032', ['6', '13', '14']]], also: ['12035', '98043'],
    words: 'airbnb vrbo short term rental host vacation' },
  { id: 'job', group: 'Work', title: 'Starting a job', you: 'You, at work',
    main: [['96113', ['16', '40', '45', '49.1']], ['19001', ['21', '22']]], also: ['96210', '96244', '23018'],
    words: 'employee employer wages overtime holiday sick leave boss' },
  { id: 'hurt', group: 'Work', title: 'Getting hurt at work', you: 'You, hurt at work',
    main: [['19001', ['134', '150', '21']]], also: ['96113'],
    words: 'worksafe wcb injury compensation claim' },
  { id: 'company', group: 'Work', title: 'Starting a company', you: 'You, starting a company', local: true,
    main: [['02057', ['10', '13', '21']]], also: ['03050', '96348', '96113'],
    words: 'business incorporate name registry' },
  { id: 'drive', group: 'Getting around', title: 'Driving a car', you: 'You, at the wheel', local: true,
    main: [['96318', ['25', '146', '150', '214.2']], ['96231', ['117']]], also: ['96338', '04044'],
    words: 'licence speed limit phone icbc insurance vehicle' },
  { id: 'marry', group: 'Family', title: 'Getting married', you: 'You, getting married',
    main: [['96282', ['8', '16', '20', '7']]], also: ['11025', '96328', '96479'],
    words: 'wedding marriage licence spouse' },
  { id: 'separate', group: 'Family', title: 'Separating, with children', you: 'You, separating',
    main: [['11025', ['37', '40', '147', '81']]], also: ['96127', '02029', '96379', '96443'],
    words: 'divorce custody parenting child support property' },
  { id: 'death', group: 'Family', title: 'When someone dies', you: 'You, settling an estate',
    main: [['09013', ['20', '37', '60']], ['04035', ['5']]], also: ['96479', '99004', '96464'],
    words: 'will estate probate funeral executor inheritance' },
  { id: 'school', group: 'Family', title: 'Sending a child to school', you: 'You and your child',
    main: [['96412', ['2', '7', '12', '82']]], also: ['11019', '96216'],
    words: 'student parent education fees homeschool teacher' },
  { id: 'doctor', group: 'Health', title: 'Seeing a doctor', you: 'You, at the doctor',
    main: [['96286', ['7', '17']], ['96181', ['4', '5']], ['22043', ['120']]], also: ['08038', '12022'],
    words: 'medical msp consent complaint clinic hospital patient' },
  { id: 'assistance', group: 'Health', title: 'Needing income assistance', you: 'You, asking for help',
    main: [['02040', ['4', '17']], ['02041', ['2', '5']]], also: ['96210'],
    words: 'welfare disability pwd benefits appeal' },
  { id: 'hunt', group: 'Outdoors', title: 'Hunting or fishing', you: 'You, outdoors',
    main: [['96488', ['11', '12', '26']]], also: ['02079', '96338'],
    words: 'angling licence wildlife season' },
  { id: 'park', group: 'Outdoors', title: 'Camping in a provincial park', you: 'You, at the campsite',
    main: [['96344', ['29.2', '13', '14']]], also: ['96488', '04031'],
    words: 'campground campsite bc parks fees' },
  { id: 'wildfire', group: 'Outdoors', title: 'Leaving because of a wildfire', you: 'You, leaving home', local: true,
    main: [['23037', ['77', '107', '108']], ['04031', ['12']]], also: ['16019'],
    words: 'evacuation evacuate emergency fire order' },
  { id: 'records', group: 'Rules and rights', title: 'Asking to see a public record', you: 'You, asking for a record',
    main: [['96165', ['4', '5', '22', '25']]], also: ['03063', '15027'],
    words: 'foi freedom of information privacy request' },
  { id: 'vote', group: 'Rules and rights', title: 'Voting', you: 'You, at the polls',
    main: [['96106', ['29', '31']], ['23015', ['1']]], also: ['96107', '14018'],
    words: 'election ballot register voter' },
  { id: 'dispute', group: 'Rules and rights', title: 'Settling a small dispute', you: 'You, in a dispute',
    main: [['12025', ['4', '118']], ['96430', ['3']], ['12013', ['6']]], also: ['04045', '96379'],
    words: 'sue small claims court tribunal lawsuit owed money' }
]

/** Shown with every situation. */
export const SITUATION_NOTE = 'General information, not legal advice. Laws and sections picked by hand. Others may apply.'

/** What local government rests on, by place. Bylaws made under these Acts are not held here. */
export const PLACES = [
  { id: 'most', name: 'Most of BC', acts: ['03026', 'r15001'], about: 'Municipalities and regional districts work under these two Acts.' },
  { id: 'vancouver', name: 'City of Vancouver', acts: ['vanch'], about: 'Vancouver has its own Act.' },
  { id: 'islands', name: 'Gulf Islands', acts: ['96239', 'r15001'], about: 'The Islands Trust has its own Act.' },
  { id: 'whistler', name: 'Whistler', acts: ['96407', '03026', 'r15001'], about: 'Whistler has an Act of its own as well as the general ones.' },
  { id: 'nisgaa', name: 'Nisg̱a’a Lands', acts: ['99002'], about: 'This Act puts the Nisg̱a’a Final Agreement into BC law.' },
  { id: 'tsawwassen', name: 'Tsawwassen Lands', acts: ['07039'], about: 'This Act puts the Tsawwassen Final Agreement into BC law.' },
  { id: 'maanulth', name: 'Maa-nulth lands', acts: ['07043'], about: 'This Act puts the Maa-nulth Final Agreement into BC law.' },
  { id: 'tlaamin', name: 'Tla’amin Lands', acts: ['13002'], about: 'This Act puts the Tla’amin Final Agreement into BC law.' }
]

export { BODIES } from './publicBodies.js'

/** The laws that apply across the rest: [Act, section, its own words, the same in plain words]. */
export const ACROSS = [
  ['96238', '2', 'Every provision of this Act applies to every enactment', 'How every other law is to be read'],
  ['96210', '4', 'If there is a conflict between this Code and any other enactment, this Code prevails', 'Equal treatment, above other laws'],
  ['19044', '3', 'the government must take all measures necessary to ensure the laws of British Columbia are consistent with the Declaration', 'Indigenous peoples’ rights'],
  ['96165', '3', 'this Act applies to all records in the custody or under the control of a public body', 'Seeing public records, guarding private ones'],
  ['96338', '5', 'A person who contravenes an enactment by doing an act that it forbids', 'What happens when a law is broken'],
  ['96402', '3', 'A regulation has no effect unless it or a copy of it is deposited with the registrar', 'When a regulation counts']
]

export { STORIES, storyLink, storyOf } from './lawStories.js'
