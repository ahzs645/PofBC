import { britishColumbia } from 'sheetmetalsigns/bc'
import { sources as s } from './sources.js'

// Keep partial evidence searchable. A local practice, a named location, or a proposal
// does not by itself establish the artwork or the authority responsible for a sign.
const note = (id, label, text, sources, custom = false) => ({ id, label, note: text, sources, custom })
const group = (family, rows) => rows.map((row) => ({ family, ...row }))

const mainland = [
  note('abbotsford', 'Abbotsford · Corner signs',
    'The Babich Street photograph shows an overhead sign. The blue and black South Fraser Way sign was for a special dedication. The ordinary sign on a corner post remains unverified.',
    [s.babich, s.abbReport]),
  note('coquitlam', 'Coquitlam',
    'Section 11 assigns installation to the city. Drawing SS-E5.18 shows how to hang a two-way illuminated sign. The green corner signs and blue overhead sign on Westwood Street are filed under both cities pending evidence of ownership.',
    [s.coquitlam, s.coquitlamSignal, s.westwood, s.lougheed]),
  note('port-coquitlam', 'Port Coquitlam',
    'The servicing bylaw is a starting point. The shared boundary signs on Westwood Street cannot yet be attributed to Port Coquitlam alone.',
    [s.poco, s.westwood, s.lougheed]),
  note('north-vancouver-blue', 'District of North Vancouver · Blue signs',
    'By February 2021 the district had replaced the old white signs in Blueridge and Seymour Heights with blue ones. The auction photographs show the retired designs. The new lettering and block layout still need a clear view.',
    [s.northVan]),
  note('langley-city', 'City of Langley',
    'Section 10.30 describes city-supplied street names on signal arms and specifies the bracket assembly. The sign face and lettering need a separate detail.',
    [s.langleyCity]),
  note('langley-township', 'Township of Langley',
    'The December 2026 report locates a four-way stop at 256 Street and Robertson Crescent. Its photograph is too distant to resolve the street names. The township’s servicing bylaw is listed separately from the city’s manual.',
    [s.langleyStop, s.langleyTown]),
  note('maple-ridge', 'Maple Ridge · Haney heritage names',
    'In 2012 Maple Ridge News documented Menzies Street above 119th Avenue, restoring an old Haney name alongside the numbered grid. Section 3.20 gives general requirements for street signs. The historic panel still needs a clear view.',
    [s.mapleRidge, s.mapleDesign], true),
  note('maple-ridge-signal', 'Maple Ridge · 224 Street and 124 Avenue',
    'A 2023 report shows the intersection during conversion to traffic lights. The photograph does not resolve the sign lettering well enough to draw.',
    [s.ridgeCorner]),
  note('new-westminster', 'New Westminster · Regular streets',
    'The city supplies street-name signs for signal work. Photographs document several signals, including the Uptown version. An ordinary sign on a corner post still needs confirmation.',
    [s.newWestSpec, s.newWest]),
  note('surrey-city-parkway', 'Surrey · City Parkway',
    'Drawing SSD-CC.9 in the 2026 report shows CITY PARKWAY between two signal heads. Surrey supplies the overhead sign and the contractor installs it. The drawing illustrates the pole and mounting position. It does not specify the colour or typeface.',
    [s.surreyCity])
]

const island = [
  note('central-saanich', 'Central Saanich',
    'Sheet WS.506 is titled Street Name Standard. It illustrates the post and footing with a stop sign. The street-name lettering is absent.',
    [s.centralSaanich]),
  note('colwood', 'Colwood · Illuminated signs',
    'The bylaw requires illuminated signs at signalized arterial intersections and refers to separate city specifications. The photograph of Adye Road shows a different kind of sign.',
    [s.colwood]),
  note('courtenay', 'Courtenay',
    'CSSD R5 shows the street-name sign and base. A photograph at Cliffe Avenue and Fifth Street shows a green overhead sign, but the lettering is too small to resolve.',
    [s.courtenay, s.fifth]),
  note('port-alberni', 'Port Alberni · Tseshaht First Nation',
    'Tseshaht First Nation presented bilingual stop signs with a whale-tail design in March 2021. Ha-Shilth-Sa also reported a recommendation about Nuu-chah-nulth language on street signs. A street-name installation still needs confirmation.',
    [s.tseshaht], true)
]

const interior = [
  note('kamloops-veterans', 'Kamloops · Veterans Street Sign Project',
    'The city lists streets chosen for a commemorative poppy. They include Bostock Place, Clapperton Road, Dalgleish Drive, Duck Road, Hargraves Place, Kipp Road, McGowan Avenue, Pearse Place, Tunstall Crescent, Vicars Road and Wood Street. The list gives the histories but no consistent placement for the poppy.',
    [s.kamloops], true),
  note('mcbride', 'McBride · Main Street',
    'The village replaced its street signs in 2022 with help from the CN Community Fund. In January 2023 it reported signs stolen at 2nd, 3rd and 5th Avenues along Main Street. Bylaw 704 includes fabrication and installation of street-name signs in the village’s subdivision fees. Neither source shows the lettering up close.',
    [s.mcbride, s.mcbrideBylaw]),
  note('nelson', 'Nelson',
    'Under section 1.14 of Bylaw 3170, the city supplies road names and traffic signs for new or improved roads at the owner’s expense. The clause does not specify their appearance.',
    [s.nelson]),
  note('prince-george-dakelh', 'Prince George · Dakelh Ti',
    'Lheidli T’enneh First Nation chose Dakelh Ti for the former O’Grady Road. The council report quoted by CKPG gives the meaning “First Nation Road”. A 2025-06-24 city notice uses the new name between Marleau Road and Stringer Crescent. These records establish the name. They do not show the face of the replacement sign.',
    [s.pgRename, s.pgDakelh]),
  note('prince-george-davis', 'Prince George · Davis Road',
    'On 2015-12-09 My Prince George Now reported the installation at 5th Avenue and Kelly Street. It expected signs for Guru Nanak Darbar Temple on Davis Road later that week. The Davis Road installation and wording still need confirmation.',
    [s.pgKelly], true),
  note('sparwood', 'Sparwood',
    'The district specifies double-faced nameplates at every intersection, matching the signs in use. The text leaves the colours and letter style open.',
    [s.sparwood]),
  note('whistler', 'Whistler',
    'The resort municipality publishes a standard drawing index. A local street-name detail or legible photograph is still needed to distinguish street signs from pedestrian wayfinding.',
    [s.whistler])
]

const languages = [
  note('duncan-proposal', 'Duncan · Seven proposed Hul’q’umi’num’ names',
    'In January 2021 the Downtown Duncan BIA proposed signs for Canada Avenue (Q’lhan Shelh), Government Street (St s’hwulmuhw Shelh), Station Street (Liloot Shelh), First Street (Yuwen Shelh), Second Street (Sxwuts’ts’ulii Shelh), Third Street (Smuyuqw’a Shelh) and Fourth Street (Thuthiqut Shelh). The 2024 photograph shows different wording on Government Street. The two drawings follow the installed signs.',
    [s.duncanProposal, s.duncan], true),
  note('masset', 'Haida Gwaii · Masset',
    'A Haisla project lead described seeing wooden canoe-shaped street signs in Masset. The interview does not establish a particular street, spelling or administering community.',
    [s.kitamaat], true),
  note('old-massett', 'Haida Gwaii · Old Massett',
    'A report of canoe-shaped signs specifically at Old Massett remains unverified. The council and Haida place-name resources give community context. The separate interview names Masset.',
    [s.massett, s.haida, s.kitamaat], true),
  note('skidegate', 'Haida Gwaii · Skidegate',
    'The earlier catalogue mentions copper-shaped street signs. The council and Haida place-name sources give context but do not confirm that shape or the text of a particular sign.',
    [s.skidegate, s.haida], true)
]

export const notes = [
  ...britishColumbia.gaps.filter(({ id }) => id === 'route-shields'),
  ...group('mainland', mainland), ...group('island', island), ...group('interior', interior), ...group('languages', languages)
]
