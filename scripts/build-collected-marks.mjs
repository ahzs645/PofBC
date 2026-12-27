// Build the small gallery index from the complete acquisition records.
// Assets are local source files, including raster specimens; no remote hotlink is needed.
//
// The acquisition inventory, vector search and historical follow-up registers feed it.
// They add original artwork to bodies and to the one-off programs on the gallery's timelines.
// Every file is checked against the checksum its record gives.
import { readFileSync, writeFileSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { collectedVectorVariants } from './collected-vector-variants.mjs'

const root = new URL('../', import.meta.url)
const read = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'))
const inventory = read('research/identity/collection-2026-10-22/inventory.json')
const register = read('research/identity/vector-search-2026-10-30/source-register.json')
const ticorp = read('research/identity/ticorp-vector-2026-11-08/source-register.json')
const followup = read('research/identity/vector-followup-2026-11-08/source-register.json')
const historical = read('research/identity/historical-vector-followup-2026-10-30/source-register.json')
const innovate = read('research/identity/innovate-bc-vector-2026-11-12/source-register.json')
const railSightings = read('research/identity/bc-rail-sightings-2026-11-12/source-register.json')
const bceid = read('research/identity/bceid-2026-11-12/source-register.json')
const sharedServices = read('research/identity/shared-services-bc-2026-11-12/source-register.json')
const bcCancerNow = read('research/identity/bc-cancer-current-2026-11-12/source-register.json')
// Programs' marks held as supplied reconstructions, with no body of their own in the inventory.
const PROGRAM_PACKAGES = ['health-program-signatures', 'provincial-emergency-program', 'bc-travel-industry-2026-11-12', 'justice-institute-2026-11-12', 'auditor-general-2026-11-12', 'bc-online-2026-11-12', 'bc-cancer-agency-2026-11-12', 'solutions-bc-vector-2026-11-12', 'healthlink-bc-2026-11-12', 'bc-cancer-modern-2026-11-12', 'bc-environment-vector-2026-11-22', 'tourism-recreation-culture-vector-2026-11-22', 'superhost-vector-2026-11-22', 'bcts', 'bc-150-years']
  .map((search) => ({ search, register: read(`research/identity/${search}/source-register.json`) }))
// Supplied packages that add a vector to a body, each read with the search it came from.
const PACKAGES = ['bc-assessment-vector-2026-11-12', 'bc-power-commission-vector-2026-11-12', 'bc-place-vector-2026-11-12', 'bc-railway-vector-2026-11-12', 'bc-railway-dogwood-vector-2026-11-12', 'bc-systems-vector-2026-11-12', 'bc-systems-monogram-vector-2026-11-28', 'bc-housing-1978-vector-2026-11-12', 'bc-petroleum-vector-2026-11-12', 'bc-housing-houses-vector-2026-11-12', 'fvhr-vector-2026-11-12', 'bc-steamship-vector-2026-11-12', 'pge-map-vector-2026-11-12', 'ocean-falls-vector-2026-11-12', 'bc-trade-vector-2026-11-13', 'bc-development-corporation-vector-2026-11-14', 'homeowner-protection-office-2026-11-25', 'phsa-agencies-vector-2026-11-29', 'providence-research-centres-vector-2026-11-29', 'missing-orgs-batch-2026-11-29', 'presentation-review', 'bc-rail-group-2026-12-27', 'archive-logos-2026-12-27']
  .map((search) => ({ search, register: read(`research/identity/${search}/source-register.json`) }))
// A package may bring the body it is for, when the inventory never searched for that body.
// One package may bring several (the PHSA agencies, 29 Nov 2026).
for (const { register: packaged } of PACKAGES) for (const brought of packaged.bodies ?? (packaged.body ? [packaged.body] : [])) {
  if (inventory.bodies.some((body) => body.id === brought.id)) throw new Error(`Body already in the inventory: ${brought.id}`)
  inventory.bodies.push(brought)
}
// Histories of a body's earlier identities: dated pictures of a mark in use (kept as images, and
// said to be) beside any of its vectors, with a design's other sightings as its versions.
const HISTORIES = ['oil-and-gas-commission-history-2026-11-24', 'bc-assessment-history-2026-11-21', 'bc-assessment-1982-reconstruction-2026-11-27', 'evidence-2026-11-21', 'bc-place-history-2026-11-21', 'bc-health-logo-search-2026-11-22', 'bc-health-vector-findings-2026-11-22', 'thompson-health-region-vector-2026-11-22']
  .map((search) => ({ search, register: read(`research/identity/${search}/source-register.json`) }))
const railway = read('research/identity/railway-history-2026-11-12/source-register.json')
const railwayHistory = read('research/identity/railway-history-2026-11-12/history.json')

const checked = (asset) => {
  if (!/^identity-collected\/[a-z0-9._/-]+$/i.test(asset.file) || asset.file.includes('..')) {
    throw new Error(`Invalid asset path: ${asset.file}`)
  }
  const data = readFileSync(new URL(`public/${asset.file}`, root))
  if (createHash('sha256').update(data).digest('hex') !== asset.sha256) {
    throw new Error(`Source checksum differs: ${asset.file}`)
  }
  if (asset.preview) {
    if (!/^identity-collected\/[a-z0-9._/-]+$/.test(asset.preview) || asset.preview.includes('..')) {
      throw new Error(`Invalid preview path: ${asset.preview}`)
    }
    const preview = readFileSync(new URL(`public/${asset.preview}`, root))
    if (asset.previewSha256 && createHash('sha256').update(preview).digest('hex') !== asset.previewSha256) {
      throw new Error(`Preview checksum differs: ${asset.preview}`)
    }
  }
  return asset
}

// The register's labels are its file names; these say what each file shows.
const LABELS = {
  'ticorp-2025-colour-source-vector': 'Full colour, Summer 2025 project update',
  'ticorp-2020-reversed-source-vector': 'White, Spring 2020 project overview',
  'pavco-2025-26-colour-source-vector': 'Full colour, FY2025/26 year in review',
  'pavco-2023-reversed-source-vector': 'White, 2023–2026 accessibility plan',
  'forest-renewal-bc-2000-colour-source-vector': 'Full colour, December 2000 funded-project report',
  'forest-renewal-bc-1999-black-source-vector': 'Black, March 1999 woodlot inventory manual',
  'worksafe-2003-serif-source-vector': 'Distressed WorkSafe wordmark over the board’s name',
  'worksafebc-2004-tagline-source-vector': 'Black and orange with tagline, 2004 annual report',
  'worksafebc-2024-colour-source-vector': 'Black and orange, 2024 annual report',
  'bclc-2009-colour-tagline-source-vector': 'Older palette with tagline, 2009 service plan update',
  'bclc-2009-reversed-source-vector': 'White with coloured dots, 2009 service plan update',
  'bclc-2011-reversed-tagline-source-vector': 'White with coloured dots and tagline, 2010/11 annual report',
  'bccie-2022-source-vector': 'Full colour, 2022–2025 strategic plan',
  'bcfma-2021-source-vector': 'Teal emblem and wordmark, 2020/21 report',
  'bc-housing-corporate-component-source-vector': 'Emblem and wordmark',
  'bc-housing-research-centre-source-vector': 'Research Centre lockup',
  'bcib-2022-horizontal-reversed-source-vector': 'Full name, reversed, 2021/22 report',
  'bcib-2025-tagline-reversed-source-vector': '“Building Opportunity Here”, reversed, 2024/25 report',
  'columbia-power-2024-reversed-source-vector': 'Reversed, 2024 history book',
  'community-living-bc-2014-reversed-source-vector': 'Reversed, 2013/14 annual report',
  'community-living-bc-2023-colour-source-vector': 'Full colour, 2023 report',
  'infrastructure-bc-2026-colour-source-vector': 'Full colour, Spring 2026 brochure',
  'infrastructure-bc-2026-reversed-source-vector': 'Reversed, Spring 2026 brochure',
  'fnha-icon': 'Symbol',
  'fnha-logo-colour': 'Full colour',
  'fnha-logo-white': 'White lettering',
  'interior-health-blue-horizontal-source-extraction': 'Blue, horizontal, 2023 roadmap',
  'phsa-black-source-extraction': 'Black',
  'phsa-white-source-extraction': 'White',
  'bc-oil-gas-commission-2014': 'Full colour, 2014 report',
  'bc-transmission-2009': 'Short name, 2009 service plan',
  'partnerships-bc-2012': 'Full colour, 2012/13 report',
  'bc-public-service-where-ideas-work-2023-reverse': '“Where ideas work”, reversed, 2023 corporate plan',
  'canada-starts-here-2012': '“Canada Starts Here”, 2012',
  'canada-starts-here-bc-jobs-plan-2012': '“Canada Starts Here” with the BC Jobs Plan, 2012',
  BCID_StrongerBC_RGB_pos: 'Endorsed, full colour',
  BCID_StrongerBC_RGB_rev: 'Endorsed, full colour, reversed',
  BCID_StrongerBC_Solid_pos: 'Endorsed, solid colour',
  BCID_StrongerBC_Solid_rev: 'Endorsed, solid colour, reversed',
  StrongerBC_RGB_pos: 'Wordmark, full colour',
  StrongerBC_RGB_rev: 'Wordmark, full colour, reversed',
  StrongerBC_Solid_pos: 'Wordmark, solid colour',
  StrongerBC_Solid_rev: 'Wordmark, solid colour, reversed',
  'welcomebc-2016': 'The flat mark with a gold rule, 2016',
  'welcomebc-current': 'Endorsed, with a gold rule, current',
  'workbc-2016': 'The flat mark with a gold rule, 2016',
  'workbc-current': 'The flat mark with a grey rule, current'
}

// Files dropped because the same design is held as vector artwork (colour aside: a body's colours
// are its standard ones, so a recoloured copy is not another design). The gallery keeps the vector;
// the dropped file's source stays recorded in its acquisition record, and its date, if it has one,
// is kept on the vector as a further sighting.
const SUPERSEDED = {
  'source-ocean-falls-corporation-ocean-falls-ofc-trademark-png': 'ocean-falls-ofc-vector',
  'archival-pge-bc-map-herald-circa-1970-pnra': 'pge-map-green-livery',
  'pge-map-mark': 'pge-map-green-livery',
  'source-bc-steamship-company-bc-steamship-token-1987-obverse-jpg': 'bc-steamship-round-logo',
  'source-transportation-investment-corporation-transportation-investment-corporation-png': 'vector-ticorp-2025-colour-source-vector',
  'source-bc-housing-bc-housing-png': 'vector-bc-housing-corporate-component-source-vector',
  'source-bc-assessment-bc-assessment-jpg': 'bc-assessment-svg',
  // The official EPS stays as the SVG's original download.
  'source-bc-assessment-bc-assessment-eps': 'bc-assessment-svg',
  'source-columbia-power-columbia-power-png': 'vector-columbia-power-2024-reversed-source-vector',
  'source-infrastructure-bc-infrastructure-bc-png': 'vector-infrastructure-bc-2026-colour-source-vector',
  'source-community-living-bc-community-living-bc-png': 'vector-community-living-bc-2023-colour-source-vector',
  'source-knowledge-network-knowledge-network-colour-png': 'source-knowledge-network-knowledge-network-colour-eps',
  'source-bc-pavilion-corporation-pavco-png': 'vector-pavco-2025-26-colour-source-vector',
  'source-forest-enhancement-society-fesbc-horizontal-png': 'source-forest-enhancement-society-fesbc-horizontal-eps',
  'source-forest-enhancement-society-fesbc-vertical-png': 'source-forest-enhancement-society-fesbc-vertical-eps',
  'source-innovate-bc-innovate-bc-teal-png': 'innovate-bc-2024-colour',
  'source-bc-family-maintenance-agency-bc-family-maintenance-agency-png': 'vector-bcfma-2021-source-vector',
  'source-inbc-inbc-print-png': 'source-inbc-inbc-svg',
  'source-bc-council-for-international-education-bccie-png': 'vector-bccie-2022-source-vector',
  'source-interior-health-interior-health-png': 'vector-interior-health-blue-horizontal-source-extraction',
  'source-interior-health-interior-health-white-png': 'vector-interior-health-blue-horizontal-source-extraction',
  'source-interior-health-interior-health-horizontal-jpg': 'vector-interior-health-blue-horizontal-source-extraction',
  'source-interior-health-interior-health-2004-letterhead-png': 'vector-interior-health-blue-horizontal-source-extraction',
  'source-provincial-health-services-authority-phsa-png': 'vector-phsa-black-source-extraction',
  'source-bc-heritage-trust-bc-heritage-trust-1989-logo-png': 'historical-bc-heritage-trust-2002',
  'source-forest-renewal-bc-forest-renewal-bc-1999-original-png': 'vector-forest-renewal-bc-1999-black-source-vector',
  // A third-party vector of the design the Corporation's own reports give as original paths.
  'source-forest-renewal-bc-forest-renewal-bc-supplied-vector-svg': 'vector-forest-renewal-bc-2000-colour-source-vector',
  'source-oil-and-gas-commission-bc-oil-gas-commission-2021-jpeg': 'vector-bc-oil-gas-commission-2014',
  'source-oil-and-gas-commission-bc-oil-gas-commission-2019-jpeg': 'vector-bc-oil-gas-commission-2014',
  'source-partnerships-bc-partnerships-bc-2006-logo-crop-png': 'vector-partnerships-bc-2012',
  'source-pacific-carbon-trust-pacific-carbon-trust-2013-png': 'source-pacific-carbon-trust-pacific-carbon-trust-2013-svg',
  'source-capital-health-region-capital-health-region-2000-letterhead-png': 'historical-capital-health-region-2000-dark-grey',
  'historical-capital-health-region-1999-january-newspaper-raster': 'historical-capital-health-region-2000-dark-grey',
  'historical-capital-health-region-1999-october-letterhead-raster': 'historical-capital-health-region-2000-dark-grey',
  'source-central-vancouver-island-health-region-central-vancouver-island-health-region-1999-png': 'source-central-vancouver-island-health-region-central-vancouver-island-health-region-1999-svg',
  // The hybrid SVG wraps the same low-resolution wordmark as the complete image, which is kept.
  'source-north-okanagan-health-region-north-okanagan-health-region-2000-hybrid-svg': 'source-north-okanagan-health-region-north-okanagan-health-region-2000-png',
  'source-northern-interior-regional-health-board-northern-interior-regional-health-board-2001-png': 'historical-northern-interior-regional-health-board-blue-2001',
  // The reconstruction keeps the Power Pioneers image as its source download.
  'source-bc-power-commission-bc-power-commission-original-logo-jpg': 'bc-power-commission-rebuilt',
  'source-bc-place-ltd-bc-place-1983-logo-png': 'bc-place-1983-rebuilt',
  'source-bc-systems-corporation-bc-systems-1983-logo-png': 'bcsc-1983-white',
  'shared-services-bc-2010-letterhead': 'shared-services-bc-2006-07',
  // The two scans are kept as the logos' downloads.
  'source-bc-petroleum-corporation-bc-petroleum-1983-logo-png': 'bcpc-stacked-white',
  'historical-bc-petroleum-1992-symbol-raster': 'bcpc-emblem-black',
  // The report's 78-pixel image is kept as the emblem's download.
  'source-fraser-valley-health-region-fraser-valley-health-region-2000-jpg': 'fvhr-emblem-colour',
  // The 2003 document's image is kept as the vector's download.
  'solutions-bc-2003': 'solutions-bc-2003-vector',
  // The website's PNG, without the PHSA line, is kept as the vector's download.
  'bc-cancer-logo': 'bc-cancer-phsa'
}

// Another colourway of the same design: shown inside the design's entry as a version to switch
// to, rather than as a separate mark.
const VARIANT_OF = {
  'source-innovate-bc-innovate-bc-logo-png': 'source-innovate-bc-innovate-bc-wordmark-png',
  'source-bc-development-corporation-bc-development-1985-logo-context-png': 'bc-development-1985-bc-flag-rebuilt',
  'historical-capital-health-region-2000-original-colour': 'historical-capital-health-region-2000-dark-grey',
  'historical-capital-health-region-2000-original-greyscale': 'historical-capital-health-region-2000-dark-grey',
  'vector-bc-oil-gas-commission-2014': 'ogc-2009-service-plan',
  'pep-striped-blue': 'pep-striped-ink',
  // The April 2001 sighting of Vancouver/Richmond's colour logo, with the November 2000 one, under its original vector.
  'historical-vancouver-richmond-health-board-colour-2001': 'historical-vancouver-richmond-health-board-colour-2000-original',
  'source-northern-health-northern-health-black-tagline-svg': 'source-northern-health-northern-health-colour-tagline-svg',
  'source-northern-health-northern-health-white-tagline-svg': 'source-northern-health-northern-health-colour-tagline-svg',
  'vector-StrongerBC_RGB_rev': 'vector-StrongerBC_RGB_pos',
  'vector-StrongerBC_Solid_rev': 'vector-StrongerBC_Solid_pos',
  'vector-ticorp-2020-reversed-source-vector': 'vector-ticorp-2025-colour-source-vector',
  'vector-infrastructure-bc-2026-reversed-source-vector': 'vector-infrastructure-bc-2026-colour-source-vector',
  'vector-community-living-bc-2014-reversed-source-vector': 'vector-community-living-bc-2023-colour-source-vector',
  'source-knowledge-network-knowledge-network-svg': 'source-knowledge-network-knowledge-network-colour-eps',
  'vector-pavco-2023-reversed-source-vector': 'vector-pavco-2025-26-colour-source-vector',
  'vector-phsa-white-source-extraction': 'vector-phsa-black-source-extraction',
  'vector-fnha-logo-white': 'vector-fnha-logo-colour',
  'source-first-nations-health-authority-fnha-white-png': 'source-first-nations-health-authority-fnha-horizontal-png',
  'vector-forest-renewal-bc-1999-black-source-vector': 'vector-forest-renewal-bc-2000-colour-source-vector',
  'historical-capital-health-region-2000-dark-white': 'historical-capital-health-region-2000-dark-grey',
  'source-innovate-bc-innovate-bc-white-eps': 'innovate-bc-2024-colour',
  'bcr-dogwood-dark': 'bcr-dogwood-white',
  'bcsc-1983-black': 'bcsc-1983-white',
  'bcsc-monogram-black': 'bcsc-monogram-1987',
  'jibc-logo-reversed': 'jibc-logo',
  'bcpc-stacked-black': 'bcpc-stacked-white',
  'bcpc-emblem-white': 'bcpc-emblem-black',
  'bc-housing-houses-white': 'bc-housing-houses',
  'fvhr-emblem-black': 'fvhr-emblem-colour',
  'solutions-bc-2003-black': 'solutions-bc-2003-vector',
  'bc-cancer-research-white': 'bc-cancer-research',
  'bc-cancer-foundation-2018-white': 'bc-cancer-foundation-2018',
  'bc-cancer-foundation-2026-white': 'bc-cancer-foundation-2026'
}

// What each version is called inside its design's entry.
const VERSION_LABELS = {
  'source-innovate-bc-innovate-bc-wordmark-png': 'Kit PNG · 1067 × 152',
  'source-innovate-bc-innovate-bc-logo-png': 'Web PNG · 154 × 22',
  'source-bc-development-corporation-bc-development-1985-logo-context-png': 'View in context',
  'historical-capital-health-region-2000-original-colour': 'January report · colour',
  'historical-capital-health-region-2000-original-greyscale': 'September report · greyscale',
  'vector-bc-oil-gas-commission-2014': 'Black lettering, 2014 water-use report',
  'pep-striped-ink': 'Black reconstruction',
  'pep-striped-blue': 'Dark blue reconstruction',
  'thompson-health-region-rebuilt': 'Vector reconstruction, black (as on the letterheads)',
  'thompson-health-region-1999-letterhead': 'Image, letterhead (September 1999)',
  'vancouver-richmond-health-board-original-colour-lockup': 'Original vector (Take Care handbook, 2000)',
  'historical-vancouver-richmond-health-board-colour-2000-original': 'Image, diesel review (November 2000)',
  'historical-vancouver-richmond-health-board-colour-2001': 'Image, report (April 2001)',
  'source-northern-health-northern-health-colour-tagline-svg': 'Full colour with tagline',
  'source-northern-health-northern-health-black-tagline-svg': 'Black with tagline',
  'source-northern-health-northern-health-white-tagline-svg': 'White with tagline',
  'vector-StrongerBC_RGB_pos': 'Full colour wordmark',
  'vector-StrongerBC_RGB_rev': 'Reversed colour wordmark',
  'vector-StrongerBC_Solid_pos': 'Solid wordmark',
  'vector-StrongerBC_Solid_rev': 'Reversed solid wordmark',
  'vector-ticorp-2025-colour-source-vector': 'Full colour',
  'vector-ticorp-2020-reversed-source-vector': 'White',
  'vector-infrastructure-bc-2026-colour-source-vector': 'Full colour',
  'vector-infrastructure-bc-2026-reversed-source-vector': 'Reversed',
  'vector-community-living-bc-2023-colour-source-vector': 'Full colour',
  'vector-community-living-bc-2014-reversed-source-vector': 'Reversed',
  'source-knowledge-network-knowledge-network-colour-eps': 'Full colour',
  'source-knowledge-network-knowledge-network-svg': 'White lettering',
  'vector-pavco-2025-26-colour-source-vector': 'Full colour',
  'vector-pavco-2023-reversed-source-vector': 'White',
  'vector-phsa-black-source-extraction': 'Black',
  'vector-phsa-white-source-extraction': 'White',
  'vector-fnha-logo-colour': 'Full colour',
  'vector-fnha-logo-white': 'White lettering',
  'source-first-nations-health-authority-fnha-horizontal-png': 'Full colour',
  'source-first-nations-health-authority-fnha-white-png': 'White',
  'vector-forest-renewal-bc-2000-colour-source-vector': 'Full colour',
  'vector-forest-renewal-bc-1999-black-source-vector': 'Black',
  'historical-capital-health-region-2000-dark-grey': 'Dark and grey',
  'historical-capital-health-region-2000-dark-white': 'Dark and white',
  'innovate-bc-2024-colour': 'Full colour',
  'source-innovate-bc-innovate-bc-white-eps': 'White',
  'bcr-dogwood-white': 'White lettering',
  'bcr-dogwood-dark': 'Dark lettering',
  'bcsc-1983-white': 'White (as printed)',
  'bcsc-1983-black': 'Black',
  'bcsc-monogram-1987': 'Grey and black (newsletter masthead, 1987)',
  'bcsc-monogram-black': 'Black (annual report cover, 1986)',
  'jibc-logo': 'On white',
  'jibc-logo-reversed': 'Reversed (as supplied)',
  'bcpc-stacked-white': 'White (as printed)',
  'bcpc-stacked-black': 'Black',
  'bcpc-emblem-black': 'Black (as printed)',
  'bcpc-emblem-white': 'White',
  'bc-housing-houses': 'Black',
  'bc-housing-houses-white': 'White',
  'fvhr-emblem-colour': 'Colour',
  'fvhr-emblem-black': 'Black',
  'solutions-bc-2003-vector': 'On teal (as printed)',
  'solutions-bc-2003-black': 'Black',
  'bc-cancer-research': 'Colour',
  'bc-cancer-research-white': 'White and purple',
  'bc-cancer-foundation-2018': 'Colour',
  'bc-cancer-foundation-2018-white': 'White and purple',
  'bc-cancer-foundation-2026': 'Navy and purple',
  'bc-cancer-foundation-2026-white': 'White and purple'
}

// Shorter accounts where a body's or file's own record is about a file no longer shown.
const BODY_NOTES = {
  'forensic-psychiatric-services-commission': 'The commission ran the province’s forensic psychiatric services from 1974 and joined the Provincial Health Services Authority after 2001. Its logo is from its annual reports for 2001/02 to 2004/05, with and without the authority’s line below the name.',
  'vancouver-convention-centre-expansion-project': 'The Crown company that built the Vancouver Convention Centre’s west building. It was incorporated in February 2003 and joined PavCo in April 2008. Its logo is from its newsletter and annual reports.',
  'rapid-transit-project-2000': 'The Crown company that built SkyTrain’s Millennium Line. Its logo is from its reports of 1998 to 2001. Its later reports carry the line’s own mark, kept with the Millennium Line.',
  'bc-community-financial-services-corporation': 'The Crown corporation that ran Four Corners Community Savings, a bank branch on Main Street in Vancouver. The mark is Four Corners’, from the corporation’s letterhead.',
  'bc-human-rights-tribunal': 'The Tribunal hears complaints under the Human Rights Code. It has done so since 1997, and took over complaint screening in 2003. Its logo is a flower of grey petals around a gold hexagon. The Tribunal says it began using the logo in August 2021.',
  'campbell-river-nootka-community-health-council': 'Colour website specimens from 2000 and 2002 accompany an editable reconstruction of the larger 2002 GIF. An April 2002 festival programme reproduces the emblem in grayscale.',
  'fraser-valley-health-region': 'The region’s flower of blue and green petals around a white cross, from a September 2000 project report it shared with the BC Cancer Agency, and a printed header with its slogan, “Integrating Health Care”. Leads for its original artwork: recruitment advertisements in Canadian Nurse, June 1998 and May 2000 (vol. 96, no. 5, pp. 46 and 49). Amalgamated into the Fraser Health Authority in December 2001.',
  'provincial-rental-housing-corporation': 'No separate PRHC logo or readable seal has been found. Incorporated in 1961 as Pemco Holdings Ltd., renamed British Columbia Housing Corporation and then, in December 1976, Provincial Rental Housing Corporation. It holds land and has no staff; BC Housing acts for it, and its correspondence and signage carry BC Housing’s identity. Its own reports use plain name headings. Leads: BC Housing’s PRHC land files and CMHC’s British Columbia files at Library and Archives Canada.',
  'bc-petroleum-corporation': 'The Crown corporation that bought and sold the province’s natural gas from 1973. Its curled-flame emblem, alone and over its four-line name, from its 1982/83 and 1991/92 annual reports.',
  'bc-systems-corporation': 'The Province’s shared computing corporation, from 1977. Its operations moved into government in 1996 and it was dissolved in 2000; its role continues in today’s Connected Services BC.',
  'bc-railway-company': 'Its wordmark is the BCRC acrostic (British Columbia Railway Company stepped down on four lines, with the initials in red), seen in three letterings: the heavier one on its website, and the wide Eurostile of the 2024 report’s cover and the Verdana of its letterhead. The 2004 report’s cover has it in white. Before that its reports carried the BCRC initials (2002–2003), and its group of companies the BCR mark and its subsidiaries’ own, BC Rail’s first among them.',
  'okanagan-similkameen-health-region': 'Marks recovered from published documents, and one traced vector. The traced logo is a reconstruction from a supplied image, labelled as such, with the June 1999 health services plan\u2019s cover kept beside it as the published sighting. Dates identify source sightings, not first use.',
  'bc-place-ltd': 'The Crown company that built BC Place Stadium (opened 1983) on the False Creek lands that later held Expo 86. Legislation renamed it BC Enterprise Corporation with effect from 31 March 1987. BCEC ceased operations in 1989 and transferred certain assets and liabilities to the Province and the separately incorporated PavCo.',
  'bc-enterprise-corporation': 'BC Place Ltd. renamed with effect from 31 March 1987, with BC Development Corporation assets and liabilities transferred into it. BCEC ceased operations on 30 September 1989 and transferred certain assets and liabilities to the Province and PavCo. It remained a distinct company until statutory dissolution on 13 March 2023. The gallery holds a colour specimen from a 1988 land-sale prospectus and a monochrome vector reconstruction from a separate print scan.',
  'bc-development-corporation': 'The Crown corporation the Province set up in 1973 to develop industrial land and lend to and invest in B.C. business: industrial parks around the province and the waterfront redevelopments of Lonsdale Quay in North Vancouver and, through its subsidiary First Capital City Development Company (1977), Westminster Quay in New Westminster. Three identities are held: four prisms beside its four-line name, in its advertisements by September 1975; four squares and “The Development Corporation”, registered from 1980; and the Province’s BC-and-flag mark over its name in its 1984–86 annual reports. Its assets passed to BC Enterprise Corporation on 31 March 1987.',
  'bc-power-commission': 'The public utility that brought power to communities outside BC Electric’s territory from 1945, and one of BC Hydro’s two predecessors (established 1962, amalgamated 1965). Its emblem was on the commission’s red service trucks.',
  'bc-steamship-company': 'The Crown company that ran the Princess Marguerite between Victoria and Seattle from 1975. It sold its ships in 1988 and was renamed Victoria Line Ltd. in 1994.',
  'transportation-investment-corporation': 'One design in full colour and white, both original vector artwork from Pattullo Bridge Replacement Project publications.',
  'bc-housing': 'The British Columbia Housing Management Commission, known as BC Housing, since 1967: its house-shaped BC of 1978, the illustrated houses it registered as a trademark (advertised 2010), and today’s emblem from its 2015 rebrand, with the Research Centre lockup.',
  'columbia-power': 'The logo as original vector artwork, reversed, from the 2024 history book.',
  'infrastructure-bc': 'One design in full colour and reversed, both original vector artwork from the Spring 2026 brochure.',
  'community-living-bc': 'One design in full colour and reversed, both original vector artwork from its 2014 and 2023 reports.',
  'knowledge-network': 'One design, in full colour and with white lettering, as vector artwork from the official brand kit.',
  'bc-pavilion-corporation': 'The former PavCo was incorporated on 3 May 1984, before it received certain BCEC assets and liabilities in 1989. The present corporation was formed on 1 April 2008 by amalgamating former PavCo and Vancouver Convention Centre Expansion Project Ltd. The held design appears in full colour and white in PavCo’s own publications.',
  'forest-enhancement-society': 'The horizontal and vertical logos from the official 2026 logo kit, as vector artwork, and the 10th-anniversary logo.',
  'innovate-bc': 'The stacked signature appears in the 2024/2025 Impact Report and the official white EPS. The separate horizontal wordmark has two published PNG sizes and a vector reconstruction.',
  'bc-family-maintenance-agency': 'The logo as original vector artwork from the 2020/21 annual report.',
  'inbc': 'The logo as vector artwork from the official website.',
  'bc-council-for-international-education': 'The logo as original vector artwork from the 2022–2025 strategic plan.',
  'interior-health': 'The horizontal logo as original vector artwork, seen on a June 2004 letterhead and in a 2023 roadmap, with the stacked logo and the symbol as published images.',
  'provincial-health-services-authority': 'The green map and three-line name appear on both covers of the January 2004 Steps Forward report with a two-line tagline. Later specimens show the authority’s black and reversed signatures.',
  'bc-heritage-trust': 'The boxed Trust mark as original vector artwork from the 2001/02 annual report; the same mark is on its 1989 conservation publication.',
  'forest-renewal-bc': 'One design in full colour and black, both original vector artwork from the Corporation’s 1999 and 2000 publications.',
  'partnerships-bc': 'The wordmark as original vector artwork from the 2012/13 annual report; the same wordmark is in the 2006 service plan.',
  'capital-health-region': 'Capital Health Region of Victoria. One design in two original vector versions from 2000 publications, the same mark as on its 1999 and 2000 letterheads and newspaper notices. Dates identify appearances, not adoption.',
  'central-vancouver-island-health-region': 'The March 2002 report The World Without Linen Bags reproduces authentic 1999 letterheads. The full logo uses original PDF vector paths and glyph outlines, not a new trace. A grayscale emblem is also preserved from an embedded source image. Letter dates are sightings; no adoption date is asserted.',
  'north-okanagan-health-region': 'The NOHR emblem and acronym wordmark from the June 2000 report cover. The emblem alone is original vector; the full logo survives only as an image, its wordmark very small (46 × 22 px). No font substitution or traced wordmark supplied.',
  'northern-interior-regional-health-board': 'Original blue vector emblem and full name from the July 2001 annual report; the same mark is on an April 2001 organizational chart. Dates identify source appearances, not first use.'
}
// Display labels for files whose inventory label says how they were made; that stays in the record
// (reconstruction: true), not on the page.
const ASSET_LABELS = {
  'source-innovate-bc-innovate-bc-wordmark-png': 'Innovate BC horizontal wordmark',
  'source-urban-transit-authority-urban-transit-authority-png': 'Urban Transit Authority: signature',
  'source-expo-86-corporation-expo86-symbol-svg': 'Expo 86: symbol',
  'source-expo-86-corporation-expo86-wordmark-svg': 'Expo 86: the 86 numerals',
  'source-fraser-valley-health-region-fraser-valley-health-region-2000-jpg': 'Fraser Valley Health Region: Flower and cross',
  // The inventory called this a geometric corporate symbol; it is the Province's BC and waving flag.
  'source-bc-development-corporation-bc-development-1985-logo-png': 'British Columbia Development Corporation: The Province’s BC and flag, 1985',
  'source-bc-development-corporation-bc-development-1985-logo-context-png': 'British Columbia Development Corporation: BC and flag under its name, 1985'
}
const ASSET_NOTES = {
  'source-bc-development-corporation-bc-development-1985-logo-png': 'The Province’s BC lettering and waving flag, as BCDC printed it in the back matter of its eleventh annual report, for the year ended 31 March 1985. The same arrangement is under its name in the 1984 report (PDF page 24); the 1986 report sets the flag beside “Partners in Enterprise”. Scan texture retained.',
  'source-bc-development-corporation-bc-development-1985-logo-context-png': 'The same page, wider: “British Columbia Development Corporation — A Provincial Crown Corporation working for the people of British Columbia” above the Province’s BC and flag.',
  'source-urban-transit-authority-urban-transit-authority-png': 'The Urban Transit Authority’s signature, drawn in 2020 by Colin Stepney (Cjstepney); a contemporary original is still wanted.',
  'source-expo-86-corporation-expo86-symbol-svg': 'The Expo 86 symbol, as drawn for Wikimedia Commons from merchandise photographs.',
  'source-expo-86-corporation-expo86-wordmark-svg': 'The 86 numerals from the Expo 86 wordmark, as drawn for Wikipedia in 2008. The drawing does not include the word EXPO.',
  'source-fraser-valley-health-region-fraser-valley-health-region-2000-jpg': 'Four petals in blue and green around a white cross, from the cover of the Fraser Valley Health Centre / Eastern Fraser Valley Cancer Centre project report of September 2000. The report embeds it at only 78 pixels square.',
  'vector-ticorp-2025-colour-source-vector': 'The BC emblem, a gold divider and the name on three lines, as original vector paths from page 1 of the Pattullo Bridge Replacement Project’s Summer 2025 project update. The PDF’s print colours are converted to sRGB.',
  'vector-ticorp-2020-reversed-source-vector': 'The publication’s own white version, as original vector paths from the back cover of the Spring 2020 project overview. Its blue page is left out, so it needs a dark ground.'
}

/** A register entry as the inventory's asset record, so both read the same in the gallery. */
const fromRegister = (entry, search = 'vector-search-2026-10-30') => {
  if (!LABELS[entry.id]) throw new Error(`No label for ${entry.id}`)
  if (!entry.genuineVectorVerified || entry.validation?.embeddedImages || entry.validation?.textElements || entry.validation?.externalResources?.length) {
    throw new Error(`Not verified as pure vector: ${entry.id}`)
  }
  const original = entry.sourceBytesUnchanged
  return checked({
    id: `vector-${entry.id}`,
    label: `${entry.organization}: ${LABELS[entry.id]}`,
    file: `identity-collected/${entry.bodyId}/${basename(entry.file)}`,
    format: 'svg',
    isVector: true,
    supplied: false,
    reconstruction: false,
    publisher: entry.publisher ?? entry.organization,
    sourcePage: entry.sourcePageUrl ?? entry.sourceUrl,
    sourceUrl: entry.sourceUrl,
    sourceLocator: entry.sourcePdfPage ? `PDF page ${entry.sourcePdfPage}` : entry.sourcePackageEntry ?? null,
    sourceFile: entry.sourceTitle ?? null,
    sourceDate: entry.sourceDate ?? null,
    ...(entry.specimenDate ? { specimenDate: entry.specimenDate } : {}),
    dateNote: entry.dateMeaning ?? '',
    observedDate: entry.retrievedDate,
    evidenceType: original ? 'official-svg-download' : 'native-pdf-vector-extraction',
    notes: entry.notes,
    fidelityNote: entry.fidelityNote ?? (original
      ? 'Published SVG retained byte for byte, checked for real geometry and no embedded images or text, and rendered. Its source is linked below.'
      : `${entry.provenance} ${entry.method ?? ''}`.trim()),
    sha256: entry.sha256,
    bytes: entry.bytes,
    darkBackground: Boolean(entry.darkBackgroundRecommended),
    ...(entry.timelineId ? { timelineEra: entry.timelineId } : {}),
    search
  })
}

const additions = new Map()
for (const entry of register.assets) {
  if (!additions.has(entry.bodyId)) additions.set(entry.bodyId, [])
  additions.get(entry.bodyId).push(fromRegister(entry))
}
for (const entry of ticorp.assets) {
  if (!additions.has(entry.bodyId)) additions.set(entry.bodyId, [])
  additions.get(entry.bodyId).push(fromRegister(entry, 'ticorp-vector-2026-11-08'))
}
for (const entry of followup.assets) {
  if (!additions.has(entry.bodyId)) additions.set(entry.bodyId, [])
  additions.get(entry.bodyId).push(fromRegister(entry, 'vector-followup-2026-11-08'))
}

// The Department of Travel Industry’s logo, catalogued in Departmental Logos,
// and the Justice Institute's, a public body outside the inventory's Crown corporations.
for (const { search, register: packaged } of PROGRAM_PACKAGES) for (const { verification, ...asset } of packaged.assets) {
  if (!verification?.genuineVectorVerified || verification.embeddedImages !== 0 || verification.textElements !== 0) {
    throw new Error(`Not verified as pure vector: ${asset.id}`)
  }
  for (const extra of asset.downloads ?? []) checked(extra)
  if (!additions.has(packaged.program)) additions.set(packaged.program, [])
  additions.get(packaged.program).push(checked({ ...asset, search }))
}

// Historical specimens use inventory-shaped records; detailed extraction evidence stays in
// their source register rather than in the gallery bundle. They must name an inventory body.
const bodyIds = new Set(inventory.bodies.map((body) => body.id))
// Supplied images of marks with no vector: kept as images, and said to be.
for (const { bodyId, ...asset } of railSightings.assets) {
  if (!bodyIds.has(bodyId)) throw new Error(`Unknown body: ${bodyId}`)
  if (asset.isVector || !asset.supplied) throw new Error(`Expected a supplied image: ${asset.id}`)
  if (!additions.has(bodyId)) additions.set(bodyId, [])
  additions.get(bodyId).push(checked({ ...asset, search: 'bc-rail-sightings-2026-11-12' }))
}
// A program's published image, kept as published.
for (const [search, register] of [['bceid-2026-11-12', bceid], ['shared-services-bc-2026-11-12', sharedServices], ['bc-cancer-current-2026-11-12', bcCancerNow]]) for (const asset of register.assets) {
  if (asset.isVector) throw new Error(`Expected an image: ${asset.id}`)
  if (!additions.has(register.program)) additions.set(register.program, [])
  additions.get(register.program).push(SUPERSEDED[asset.id] ? asset : checked({ ...asset, search }))
}
for (const { bodyId, verification, ...asset } of innovate.assets) {
  if (!bodyIds.has(bodyId)) throw new Error(`Unknown body: ${bodyId}`)
  // Vector paths over the report's own photograph, so not pure vector, and recorded as such.
  if (asset.isVector || verification?.textElements !== 0 || verification.externalResources?.length !== 0) {
    throw new Error(`Unexpected record for ${asset.id}`)
  }
  if (!additions.has(bodyId)) additions.set(bodyId, [])
  additions.get(bodyId).push(checked({ ...asset, search: 'innovate-bc-vector-2026-11-12' }))
}
for (const { search, register: packaged } of PACKAGES) for (const { bodyId, program, verification, ...asset } of packaged.assets) {
  // A file belongs to a body, or to a one-off program or timeline (WorkSafeBC's, PreparedBC's).
  const owner = program ?? bodyId
  if (!program && !bodyIds.has(bodyId)) throw new Error(`Unknown body: ${bodyId}`)
  // Every file is verified as pure vector unless its record says plainly that it is not: an image,
  // or an SVG that keeps a bitmap (the missing-organizations batch of 29 Nov 2026 brings both).
  const declaredRaster = asset.isVector === false && asset.containsRaster === true
  if (!declaredRaster && (!verification?.genuineVectorVerified || verification.embeddedImages !== 0 || verification.textElements !== 0 || verification.externalResources?.length !== 0)) {
    throw new Error(`Not verified as pure vector: ${asset.id}`)
  }
  for (const extra of asset.downloads ?? []) checked({ file: extra.file, sha256: extra.sha256 })
  if (!additions.has(owner)) additions.set(owner, [])
  additions.get(owner).push(checked({ ...asset, search }))
}
for (const { search, register: history } of HISTORIES) {
  for (const bodyId of Object.keys(history.bodyUpdates ?? {})) if (!bodyIds.has(bodyId)) throw new Error(`Unknown body update: ${bodyId}`)
  for (const { bodyId, verification, ...asset } of history.assets) {
    if (!bodyIds.has(bodyId)) throw new Error(`Unknown body: ${bodyId}`)
    if (asset.isVector && (!verification?.genuineVectorVerified || verification.embeddedImages !== 0 || verification.textElements !== 0 || verification.externalResources?.length !== 0)) {
      throw new Error(`Not verified as pure vector: ${asset.id}`)
    }
    for (const extra of asset.downloads ?? []) checked({ file: extra.file, sha256: extra.sha256 })
    if (!additions.has(bodyId)) additions.set(bodyId, [])
    additions.get(bodyId).push(checked({ ...asset, search }))
  }
}
// The 16 November vector searches: each package proposes SVGs for marks the gallery held only as
// images — originals found as vector paths in official PDFs or on official sites, and, where none
// exists, reconstructions that say so. Each file is checked here for what it claims: no embedded
// image, no live text, no outside reference.
const FOLDED = new Map()
const VECTOR_SEARCHES = ['annual-report-marks-2003-04', 'health-bodies-vector-2026-11-16', 'health-regions-lower-mainland-vector-2026-11-16', 'historic-crowns-vector-2026-11-16', 'current-bodies-vector-2026-11-16', 'railway-marks-vector-2026-11-16', 'reversed-vectors-2026-11-21', 'traced-vectors-2026-11-22', 'bc-health-vector-findings-2026-11-22', 'thompson-health-region-vector-2026-11-22', 'greater-trail-chc-vector-2026-11-22', 'south-cariboo-vector-2026-12-27', 'gallery-reconstructions-2026-11-24', 'campbell-river-nootka-vector-2026-11-24']
const pureVector = (asset) => {
  const svg = readFileSync(new URL(`public/${asset.file}`, root), 'utf8')
  if (/<(?:\w+:)?(?:image|text|foreignObject|script)\b/i.test(svg) || /(?:xlink:)?href\s*=\s*["'](?!#)/i.test(svg)) {
    throw new Error(`Not pure vector: ${asset.id}`)
  }
  return asset
}
for (const search of VECTOR_SEARCHES) for (const { dataFile, bodyId, program, targetAssetId, sameDesign = true, asset } of read(`research/identity/${search}/proposed-assets.json`)) {
  if (dataFile !== 'collectedData.js') continue
  // A body's file, or a one-off program's specimen (Shared Services BC's), filed under that program.
  const owner = bodyId ?? program
  if (bodyId ? !bodyIds.has(bodyId) : !additions.has(program)) throw new Error(`Unknown owner: ${owner}`)
  if (asset.format !== 'svg' || !asset.isVector || asset.search !== search) throw new Error(`Unexpected record for ${asset.id}`)
  if (!additions.has(owner)) additions.set(owner, [])
  additions.get(owner).push(checked(pureVector(asset)))
  // The image it was drawn from, or found in place of, becomes a version of it, so the vector
  // leads the card and the image stays beside it as evidence.
  if (sameDesign && !VARIANT_OF[targetAssetId]) {
    for (const [id, keeper] of Object.entries(VARIANT_OF)) if (keeper === targetAssetId) VARIANT_OF[id] = asset.id
    VARIANT_OF[targetAssetId] = asset.id
    FOLDED.set(targetAssetId, asset.id)
    VERSION_LABELS[targetAssetId] ??= 'Published image'
    VERSION_LABELS[asset.id] ??= asset.reconstruction ? 'Vector reconstruction' : 'Vector'
  }
}
for (const { bodyId, verification, ...asset } of historical.assets) {
  if (!bodyIds.has(bodyId)) throw new Error(`Unknown historical body: ${bodyId}`)
  if (asset.isVector && (!verification?.genuineVectorVerified || verification.embeddedImages !== 0 || verification.textElements !== 0 || verification.externalResources?.length !== 0)) {
    throw new Error(`Not verified as pure vector: ${asset.id}`)
  }
  if (!additions.has(bodyId)) additions.set(bodyId, [])
  // A superseded file is not shown, so its file need not be held.
  const record = { ...asset, search: 'historical-vector-followup-2026-10-30' }
  additions.get(bodyId).push(SUPERSEDED[asset.id] ? record : checked(record), ...collectedVectorVariants(record))
}
for (const bodyId of Object.keys(historical.bodyUpdates)) {
  if (!bodyIds.has(bodyId)) throw new Error(`Unknown historical body update: ${bodyId}`)
}
// The railway history's acquisitions (PGE and BC Rail source crops), read as the historical ones are.
for (const { bodyId, verification, ...asset } of railway.assets) {
  if (!bodyIds.has(bodyId)) throw new Error(`Unknown railway body: ${bodyId}`)
  if (asset.isVector && (!verification?.genuineVectorVerified || verification.embeddedImages !== 0 || verification.textElements !== 0 || verification.externalResources?.length !== 0)) {
    throw new Error(`Not verified as pure vector: ${asset.id}`)
  }
  if (!additions.has(bodyId)) additions.set(bodyId, [])
  const record = { ...asset, search: 'railway-history-2026-11-12' }
  additions.get(bodyId).push(SUPERSEDED[asset.id] ? record : checked(record))
}
for (const bodyId of Object.keys(railway.bodyUpdates)) {
  if (!bodyIds.has(bodyId)) throw new Error(`Unknown railway body update: ${bodyId}`)
}

// Dates of the files each kept file stands for, as further sightings of its design, after any
// sightings its register records directly (a dated specimen held only as a citation, not a file).
const alsoSeenOf = (all, id) => all.filter((asset) => SUPERSEDED[asset.id] === id && asset.sourceDate)
  .map((asset) => ({ date: asset.sourceDate, source: asset.sourcePage || asset.sourceUrl || null }))
const kept = (assets) => assets.filter((asset) => !SUPERSEDED[asset.id])
  .map((asset) => {
    const alsoSeen = [...(asset.alsoSeen ?? []), ...alsoSeenOf(assets, asset.id)]
    return alsoSeen.length ? { ...asset, alsoSeen } : asset
  })
// A later register can point an existing design at a version it adds (its preferred reconstruction),
// so the design keeps its ID and the file it was first held as.
const DESIGN_UPDATES = Object.assign({}, ...[...PACKAGES, ...HISTORIES].map(({ register }) => register.designUpdates))
const finished = (asset) => ({
  ...asset,
  ...DESIGN_UPDATES[asset.id],
  ...(ASSET_NOTES[asset.id] ? { notes: ASSET_NOTES[asset.id] } : {}),
  ...(ASSET_LABELS[asset.id] ? { label: ASSET_LABELS[asset.id] } : {}),
  ...(VERSION_LABELS[asset.id] ? { versionLabel: VERSION_LABELS[asset.id] } : {}),
  // A register's own version of an image that a vector has since folded in moves to that vector.
  ...(VARIANT_OF[asset.id] ? { variantOf: VARIANT_OF[asset.id] } : FOLDED.has(asset.variantOf) ? { variantOf: FOLDED.get(asset.variantOf) } : {})
})

// Where later research changed a body's years: the Steamship Company was renamed in 1994, not
// dissolved in 1992, and its legal end is untraced.
const BODY_DATES = {
  'bc-steamship-company': { to: null },
  // Operations passed to government in 1996; the corporation was dissolved on 30 April 2000.
  'bc-systems-corporation': { to: 2000 }
}

const bodies = inventory.bodies.map((body) => {
  const { queries, researchSources, ...display } = body
  for (const asset of kept(display.assets)) checked(asset)
  const added = additions.get(body.id) ?? []
  additions.delete(body.id)
  const record = added.length ? {
    ...display,
    ...historical.bodyUpdates[body.id],
    ...railway.bodyUpdates[body.id],
    ...Object.assign({}, ...HISTORIES.map(({ register: history }) => history.bodyUpdates?.[body.id])),
    status: 'asset-collected',
    assets: [...display.assets, ...added]
  } : display
  return {
    ...record,
    ...(BODY_NOTES[body.id] ? { notes: BODY_NOTES[body.id] } : {}),
    ...BODY_DATES[body.id],
    assets: kept(record.assets).map(finished)
  }
})
// What is left belongs to the one-off programs, which are timelines rather than inventory bodies.
const specimens = [...additions].map(([program, assets]) => ({ program, assets: kept(assets).map(finished) }))

for (const [id, keeper] of Object.entries({ ...SUPERSEDED, ...VARIANT_OF })) {
  const ids = new Set([...bodies, ...specimens].flatMap((each) => each.assets.map((asset) => asset.id)))
  if (!ids.has(keeper) || (VARIANT_OF[id] && !ids.has(id))) throw new Error(`Unknown consolidation: ${id} → ${keeper}`)
}

const seenIds = new Set()
const seenFiles = new Set()
for (const { assets } of [...bodies, ...specimens]) for (const asset of assets) {
  if (seenIds.has(asset.id) || seenFiles.has(asset.file)) throw new Error(`Duplicate collected asset: ${asset.id} (${asset.file})`)
  seenIds.add(asset.id)
  seenFiles.add(asset.file)
}
for (const id of Object.keys(DESIGN_UPDATES)) if (!seenIds.has(id)) throw new Error(`Unknown design update: ${id}`)

// Decorative scenes, liveries and application photos have provenance and checksums too,
// but never become adopted-logo entries merely because they were cropped from a source.
const contextByFile = new Map(railway.contextAssets.map((asset) => [asset.file, checked(asset)]))
for (const item of railwayHistory.evidence) {
  if (!contextByFile.has(item.file) || seenFiles.has(item.file)) {
    throw new Error(`Railway context is missing or counted as a logo: ${item.file}`)
  }
  contextByFile.delete(item.file)
}
if (contextByFile.size) throw new Error('Unassigned railway supporting images')
const railwayIds = new Set(bodies.filter((body) => ['pacific-great-eastern-railway', 'bc-railway-company'].includes(body.id))
  .flatMap((body) => body.assets.map((asset) => asset.id)))
const railwayVersions = bodies.flatMap((body) => body.assets).filter((asset) => asset.variantOf)
// An era that named an image now names the vector drawn in its place, which carries it as a version.
for (const era of railwayHistory.eras) if (era.assetIds) era.assetIds = era.assetIds.map((id) => FOLDED.get(id) ?? id)
for (const era of railwayHistory.eras) for (const id of era.assetIds ?? []) {
  if (!railwayIds.delete(id)) throw new Error(`Missing or repeated railway logo: ${id}`)
  // A design's other colourways go with it.
  for (const version of railwayVersions) if (version.variantOf === id) railwayIds.delete(version.id)
}
if (railwayIds.size) throw new Error(`Railway logos without a design group: ${[...railwayIds].join(', ')}`)

writeFileSync(new URL('src/gallery/railwayHistoryData.js', root),
  '// Generated by scripts/build-collected-marks.mjs from the sourced railway history.\n' +
  '// Design dates, reproduction dates and corporate events remain separate.\n' +
  `export const RAILWAY_HISTORY = ${JSON.stringify(railwayHistory, null, 2)}\n`)

writeFileSync(new URL('src/gallery/collectedData.js', root),
  '// Generated by scripts/build-collected-marks.mjs from the source-linked acquisition inventory.\n' +
  '// Logo dates are recorded separately from organization dates.\n' +
  `export const COLLECTED_BODIES = ${JSON.stringify(bodies, null, 2)}\n` +
  '// Published vector specimens of the one-off programs, by the timeline each belongs to.\n' +
  `export const COLLECTED_SPECIMENS = ${JSON.stringify(specimens, null, 2)}\n`)
console.log(`Wrote ${bodies.length} research records, ${bodies.reduce((sum, body) => sum + body.assets.length, 0)} body assets and ${specimens.reduce((sum, each) => sum + each.assets.length, 0)} program specimens to ${fileURLToPath(new URL('src/gallery/collectedData.js', root))}`)
