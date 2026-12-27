import { bearAwareId, bearAwareMarkId, bearAwareReport, bearAwareTitle } from '../initiatives/bearAwareArtwork.js'
import { environmentYouthCorpsAd, environmentYouthCorpsId, environmentYouthCorpsScan } from '../initiatives/environmentYouthCorpsArtwork.js'
import { environmentYouthTeamId, eTeamPinPhoto, eTeamPeriodRaster } from '../initiatives/environmentYouthTeamArtwork.js'
import { fireSmartGuide, fireSmartDesigns } from './fireSmart.js'
import { strongerBCGuide, strongerBCMatrix } from './strongerBC.js'
import { buyBCStandards } from './buyBC.js'
import { ecosystemsAtRiskSources } from './ecosystemsAtRisk.js'

// The history around each of the Province's one-off marks.
//
// A one-off is one mark, but the body or campaign it names seldom had only one. WorkBC was a
// wordmark beside the Best Place on Earth mark, then two flat marks of its own; BC Stats had a web
// logo in the flag years and has none of its own today. So each one-off sits on a timeline of the
// eras its body has had, oldest first, the way BC Hydro's three identities do — and an era whose
// mark the gallery does not hold is still on it, as a gap, not left out (QA_CASES 19: an
// uncatalogued logo is not "no logo").
//
// An era is one of four things:
//   held      — the gallery has its mark (`marks` names the one-offs, by id);
//   generator — the generator draws its mark, and `generator` is the patch that opens it there;
//   sought    — the body had a mark of its own then, which the gallery has not obtained;
//   none      — the body used the Province's or its ministry's marks, and had none of its own.
//
// Every date says what it rests on (the gallery's APPLICABILITY vocabulary) and cites where it came
// from. Most rest on the Wayback Machine: a capture shows a mark was in use on that day, not when it
// was adopted, so those are "first seen" and never promoted to adoption. Where a mark was archived
// but nobody has looked at it yet, the era says that too, rather than describing it from its
// filename. The research behind this is in research/identity/ (2026-09-26).

import { header2003, header2005, governmentMarks, provincialLogos } from './designSources.js'

const wayback = (stamp, url) => `https://web.archive.org/web/${stamp}/${url}`

/** A source: what it is, where it is, and where in it the claim is. */
const source = (title, url, locator) => ({ title, url, ...(locator ? { locator } : {}) })

// ── Sources shared by more than one timeline ─────────────────────────────────────────────────────

const BCTS_BROCHURE = source(
  'BC Timber Sales, Ministry of Forests, 2004',
  'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/308267',
  'Legislative Library catalogue. PDF pages 2 and 15 show the covers. Pages 3 and 5–6 describe implementation and field offices.'
)
const INVERMERE_2004 = source(
  'Invermere Timber Supply Area, Timber Supply Review 3, Data Package',
  'https://data.nrs.gov.bc.ca/TSR_Historical/TSA/Invermere_09/TSR_2005/Data_Package/InvermereTSR3_Data_Package_v3.0.pdf',
  'Draft v3.0, cover dated 8 March 2004'
)
const FLAG_HISTORY = source('Flags of the World · Dean McGee, 8 October 2007',
  'https://www.crwflags.com/fotw/flags/ca-bc.html', 'Government Logo, on the overlap of the crest and flag')

const TYEE_2011 = source(
  'The Tyee, “What happened to the Best Place on Earth?”, 4 Oct 2011',
  'https://thetyee.ca/Mediacheck/2011/10/04/BC-Best-Place-On-Earth/',
  '“launched in 2005 and registered with [CIPO] the following year”; since March 2011 it has “slowly and quietly disappeared”'
)

const GLOBAL_2011 = source(
  'Global News (Postmedia), 7 Oct 2011',
  'https://globalnews.ca/news/163800/',
  'the slogan dropped “a few months ago”; “the logo of a rising sun and mountain … will live on”'
)

const WILDFIRE_NAMES = source(
  'Forest fire management in British Columbia (PMC8938580), note 2',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC8938580/',
  '“the Forest Protection Division (1912), then the Protection Branch (1978), then the Wildfire Management Branch (2010)”'
)

/** The oval ministry crest, shared by BC Timber Sales' plans of 2017–2022 and a Wildfire Service logo. */
const OVAL_CREST_NOTE = 'An oval ministry crest (British Columbia and Forests, Lands and Natural Resource ' +
  'Operations around an eagle, two conifers, a deer and a fish over water)'

/** The tagline's years, which bound any mark that carries it. */
const TAGLINE_YEARS = 'The Best Place on Earth tagline was launched in 2005 and dropped from government use in 2011.'

// The Department of Recreation and Conservation's annual reports, where its marks are printed. The
// report years are a year behind the printing: the 1971 report was printed in 1972, and so on.
const DRC_1970 = 'https://www.for.gov.bc.ca/hfd/Library/Annual/DoRC_AR1970.pdf'
const DRC_1971 = 'https://www.for.gov.bc.ca/hfd/Library/Annual/DoRC_AR1971.pdf'
const DRC_1972 = 'https://rbcm.ca/wp-content/uploads/2025/07/annual_report_1972.pdf'
const DRC_1972_MINISTRY = 'https://www.for.gov.bc.ca/hfd/Library/Annual/DoRC_AR1972.pdf'
const HUNTING_1972_73 = 'https://a100.gov.bc.ca/pub/acat/documents/r22560/1972-73_regs_1349111839194_5a23440a481368d43a30699894a1f67aae06e99a8899d701e8aa3ef3a088fe81.pdf#page=1'
// The same synopsis series after 1972–73: the F&W oval stays on the covers to 1976–77.
const HUNTING_SYNOPSIS = 'https://a100.gov.bc.ca/pub/acat/documents/r22560/'
const HUNTING_1973_74 = HUNTING_SYNOPSIS + '1973-74_regs_1349112223890_5a23440a481368d43a30699894a1f67aae06e99a8899d701e8aa3ef3a088fe81.pdf#page=1'
const HUNTING_1974_75 = HUNTING_SYNOPSIS + '1974-75_regs_1349112487297_5a23440a481368d43a30699894a1f67aae06e99a8899d701e8aa3ef3a088fe81.pdf#page=1'
const HUNTING_1975_76 = HUNTING_SYNOPSIS + 'BCHunt-Reg-1976_1300238778593_ff7369eb45bd3c0eaf7aa60115410b849ceff476f3123fe850bd3594309b6c1d.pdf#page=1'
const HUNTING_1976_77 = HUNTING_SYNOPSIS + 'BCHunt-Reg-1977_1300238934050_ff7369eb45bd3c0eaf7aa60115410b849ceff476f3123fe850bd3594309b6c1d.pdf#page=1'
const HUNTING_1977_78 = HUNTING_SYNOPSIS + 'BCHunt-Reg-1978_1300284063918_1c3c376c6de48faef6de4479800672da80a562aa6b1cb9a0da1974a6df6c2851.pdf#page=1'
const LANDS_FAX_1994 = 'https://docs.openinfo.gov.bc.ca/Response_Package_FIN-2016-64551.pdf#page=17'
const DRC_1973 = 'https://www.for.gov.bc.ca/hfd/Library/Annual/DoRC_AR1973.pdf'
const DRC_REPORT = (year, url, page, locator) =>
  source(`Department of Recreation and Conservation, Annual Report ${year}, PDF page ${page}`, `${url}#page=${page}`, locator)
const DRC_SQUARES = 'Printed on the section dividers of the annual reports for 1971, 1972 and 1973 (printed 1972–1974), ' +
  'and on their back covers. No identity manual or designer has been found, so these are the reports’ dates, ' +
  'not an introduction; the 1970 report uses an earlier badge.'

// ── The timelines ────────────────────────────────────────────────────────────────────────────────

export const TIMELINES = {
  // The Province's own mark, which every one-off sets a name beside.
  'bc-mark': {
    label: 'The BC mark',
    eras: [
      {
        id: 'bc-mark-crest',
        status: 'generator',
        years: '1977 manual',
        label: 'The framed crest',
        note: 'The Visual Identity Program adapted the arms for printing and put a thick frame around them. ' +
          'Some letterheads kept the crest after the flag arrived.',
        generator: { era: 'historical' },
        guide: { guide: 'general', page: 'G05' },
        applicability: {
          kind: 'dated_specimen',
          years: '1977',
          note: 'The General Manual explains the choice of symbol. Its date establishes use by that year.'
        },
        sources: [FLAG_HISTORY]
      },
      {
        id: 'bc-mark-flag',
        status: 'generator',
        years: 'documented by 1982–2005',
        label: 'The flag logo',
        note: 'Before the sun mark, the Province’s logo was a stylised provincial flag beside “BC”; the ' +
          'generator’s Flag identity draws it.',
        generator: { era: 'flag' },
        applicability: {
          kind: 'estimated_era',
          years: 'documented by 1982–2005',
          note: 'The September 1982 provincial guideline already permitted the flag wordmark on appropriate new ' +
            'materials. This does not establish first use or universal adoption. The 2005 boundary is the sun mark’s launch.'
        },
        sources: [
          source('B.C. Identity Program, 27 September 1982', 'https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/b75b0006-a27b-4976-a4c3-f2a0492c019a/content#page=2',
            'PDF p. 2: policy memo and gradual rollout; PDF p. 7: horizontal and stacked artwork.'),
          FLAG_HISTORY
        ]
      },
      {
        id: 'bc-mark-arms',
        status: 'generator',
        years: 'By 2003',
        label: 'Arms and wordmark',
        note: 'The coat of arms stands free of the frame, next to the name in serif capitals. ' +
          'The government website carried this arrangement in 2003.',
        generator: { era: 'crest' },
        applicability: {
          kind: 'dated_specimen',
          years: '21 October 2003',
          note: 'The archived header dates this example. The same image address served the landscape by June 2005.'
        },
        sources: [header2003, header2005]
      },
      {
        id: 'bc-mark-best-place',
        status: 'held',
        marks: ['best-place-on-earth'],
        years: '2005–2011',
        label: 'The Best Place on Earth',
        note: 'The sun rising behind mountains over the sea, “British Columbia” in Garamond, a gold keyline, ' +
          'and the slogan beneath it.',
        applicability: { kind: 'sighting', years: '2005–2011', note: TAGLINE_YEARS },
        sources: [TYEE_2011, GLOBAL_2011, header2005]
      },
      {
        id: 'bc-mark-alone',
        status: 'generator',
        years: '2011–present',
        label: 'After the slogan',
        note: 'The Province retired the slogan in 2011. A version without it already appeared online in ' +
          '2005. The landscape also appears with French, bilingual and international wordmarks.',
        generator: { era: 'current' },
        applicability: {
          kind: 'reported',
          years: '2011–present',
          note: '2011 dates the retirement of the slogan. It is unclear when the sun went flat or when each variant appeared.'
        },
        sources: [GLOBAL_2011, header2005, governmentMarks, provincialLogos]
      }
    ]
  },

  'work-bc': {
    label: 'WorkBC',
    eras: [
      {
        id: 'workbc-best-place',
        status: 'held',
        marks: ['work-bc'],
        years: '2007–2011',
        label: 'Beside the Best Place on Earth mark',
        note: 'WorkBC began as the Province’s labour-market action plan as well as a website. WorkBC.ca is ' +
          'first seen in April 2007, with the Best Place on Earth mark beside a WorkBC wordmark.',
        applicability: {
          kind: 'estimated_era',
          years: '2007–2011',
          note: `Bounded by WorkBC.ca’s first capture and by the tagline this mark carries. ${TAGLINE_YEARS}`
        },
        sources: [
          source('WorkBC.ca, 29 Apr 2007 (Wayback Machine)', wayback('20070429043407', 'http://workbc.ca/'),
            'the Best Place on Earth mark and a separate WorkBC wordmark'),
          source('B.C. news release, 11 Oct 2007', 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2007ECD0041-001278.htm',
            '“British Columbia’s WorkBC action plan”'),
          TYEE_2011
        ]
      },
      {
        id: 'workbc-flat-rule',
        status: 'held',
        marks: ['vector-workbc-2016'],
        years: '2016–2018',
        label: 'The flat mark, with a gold rule',
        note: 'The BC mark with its sun drawn flat, a thin gold rule, then “Work” in blue and “BC” in gold, ' +
          'the same template as WelcomeBC’s header of the same year. The gallery holds the archived header ' +
          'file itself, byte for byte. The header between 2012 and 2016 was archived but has not been looked at.',
        applicability: {
          kind: 'first_observation',
          years: '2016–2018',
          note: 'Its header file is first captured in January 2016 and replaced by July 2018.'
        },
        seenAt: [wayback('20160125130340', 'https://www.workbc.ca/images/workbc-header-logo.svg')],
        sources: [
          source('WorkBC.ca header logo, 25 Jan 2016 (Wayback Machine)', wayback('20160125130340', 'https://www.workbc.ca/images/workbc-header-logo.svg'))
        ]
      },
      {
        id: 'workbc-grey-rule',
        status: 'held',
        marks: ['vector-workbc-current'],
        years: '2018–present',
        label: 'The flat mark, with a grey rule',
        note: 'The flat sun at the left, a grey upright rule, and “Work” in blue with “BC” in gold, in the ' +
          'screen colours #234075 and #e3a82b. The file served today is the one first captured in July ' +
          '2018; it carried over into the 2023 redesign of WorkBC.ca unchanged.',
        applicability: {
          kind: 'first_observation',
          years: '2018–present',
          note: 'First captured 18 July 2018; the file live today is byte for byte the same.'
        },
        seenAt: ['https://www.workbc.ca/themes/custom/workbc/logo.svg'],
        sources: [
          source('WorkBC.ca logo, as served today', 'https://www.workbc.ca/themes/custom/workbc/logo.svg',
            'identical to the capture of 18 Jul 2018'),
          source('B.C. news release, 8 Feb 2023', 'https://news.gov.bc.ca/releases/2023PSFS0005-000146',
            '“a newly redesigned WorkBC.ca”')
        ]
      }
    ]
  },

  'welcome-bc': {
    label: 'WelcomeBC',
    eras: [
      {
        id: 'welcomebc-2008',
        status: 'sought',
        years: '2008–2009',
        label: '“Welcome to British Columbia”',
        note: 'WelcomeBC was announced on 13 June 2007 as the umbrella for the Province’s settlement ' +
          'programs. Its first site carried a logo titled “Welcome to British Columbia”, which the Wayback ' +
          'Machine did not keep.',
        applicability: {
          kind: 'first_observation',
          years: '2008–2009',
          note: 'The program’s announcement is documented; the logo is known only from its first site, ' +
            'first captured in April 2008.'
        },
        sources: [
          source('B.C. news release, 23 Jun 2008', 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2008AG0030-000974.htm',
            '“announced WelcomeBC … on June 13, 2007”'),
          source('WelcomeBC.ca, 12 Apr 2008 (Wayback Machine)', wayback('20080412015022', 'http://www.welcomebc.ca/en/index.html'))
        ]
      },
      {
        id: 'welcomebc-shaded',
        status: 'held',
        marks: ['welcome-bc'],
        years: 'before 2016',
        label: 'Beside the shaded sun',
        note: 'The mark here: the BC mark with its shaded sun, and “WelcomeBC” beside it in large Garamond. ' +
          'The site’s logos of 2010 and 2013 were archived but have not been looked at, so which years it ' +
          'is from is not settled.',
        applicability: {
          kind: 'estimated_era',
          years: 'before 2016',
          note: 'Its shaded sun puts it before the flat header WelcomeBC.ca had by March 2016.'
        },
        seenAt: [
          wayback('20100212214518', 'http://www.welcomebc.ca/shared/images/logo_welcomeBC.gif'),
          wayback('20130524172318', 'http://www.welcomebc.ca/images/logo-png.aspx')
        ],
        sources: [
          source('WelcomeBC.ca, 7 Jun 2010 (Wayback Machine)', wayback('20100607101227', 'http://www.welcomebc.ca/en/index.html'))
        ]
      },
      {
        id: 'welcomebc-flat-rule',
        status: 'held',
        marks: ['vector-welcomebc-2016'],
        years: '2016–2025',
        label: 'The flat mark, with a gold rule',
        note: 'The BC mark with its sun drawn flat, a thin gold rule, then “Welcome” in blue and “BC” in ' +
          'gold, the same template as WorkBC’s header of the same year.',
        applicability: {
          kind: 'first_observation',
          years: '2016–2025',
          note: 'On the site from March 2016; last seen on 7 September 2025.'
        },
        seenAt: [wayback('20160413214302', 'http://www.welcomebc.ca/images/welcomebc-header-logo.svg')],
        sources: [
          source('WelcomeBC.ca header logo, 13 Apr 2016 (Wayback Machine)', wayback('20160413214302', 'http://www.welcomebc.ca/images/welcomebc-header-logo.svg'))
        ]
      },
      {
        id: 'welcomebc-2025',
        status: 'held',
        marks: ['vector-welcomebc-current'],
        years: '2025–present',
        label: 'Endorsed, with the program named',
        note: 'Since the site’s redesign in September 2025: the BC mark at the left, an upright gold rule, and ' +
          '“WelcomeBC” to its right, in BC blue and gold: a horizontal endorsed arrangement, not a stacked one.',
        applicability: {
          kind: 'first_observation',
          years: '2025–present',
          note: 'First seen on 12 September 2025, five days after the last capture of the mark before it.'
        },
        seenAt: ['https://www.welcomebc.ca/getmedia/ce0988e3-03e0-4fed-a743-8ace3a34d1ce/WelcomeBC_cmyk_pos_Print.svg'],
        sources: [
          source('WelcomeBC.ca logo, as served today', 'https://www.welcomebc.ca/getmedia/ce0988e3-03e0-4fed-a743-8ace3a34d1ce/WelcomeBC_cmyk_pos_Print.svg')
        ]
      }
    ]
  },

  // The three sought eras' specimens were retrieved from the Wayback Machine and looked at on 30 Oct
  // 2026 (research/identity/vector-search-2026-10-30/research/timeline_findings.json and
  // timeline_extra_findings.json). Each is a small archived raster; no original vector was found,
  // and the rasters are not bundled here, so the eras stay sought.
  'bc-stats': {
    label: 'BC Stats',
    eras: [
      {
        id: 'bcstats-1996',
        status: 'sought',
        years: '1996–1998',
        label: 'Its first web logo',
        note: 'BC Stats, “the statistical agency of the Province of British Columbia”, had a site of its own ' +
          'by 1996, headed by an image titled “BC STATS logo”. The archived image, a 350 × 86 GIF, has been ' +
          'retrieved and looked at: the provincial flag, then BC STATS in white italic capitals on a blue ' +
          'band. Only that small raster is known, and it is not reproduced here; no original vector artwork ' +
          'has been found, and when the logo was adopted is not established.',
        applicability: { kind: 'first_observation', years: '1996–1998', note: 'Seen on the site from October 1996 to January 1998.' },
        seenAt: [wayback('19961228003016', 'http://www.bcstats.gov.bc.ca/pics/flagcol2.gif')],
        sources: [source('BCStats.gov.bc.ca, 20 Oct 1996 (Wayback Machine)', wayback('19961020180542', 'http://www.bcstats.gov.bc.ca/'))]
      },
      {
        id: 'bcstats-ministry',
        status: 'none',
        years: '2000–2003',
        label: 'Under the ministry’s banner',
        note: 'The site took the Ministry of Finance’s banner, in the Province’s web template of the time, ' +
          'with no mark of BC Stats’ own.',
        applicability: { kind: 'first_observation', years: '2000–2003', note: 'Seen on the site from February 2000 to November 2003.' },
        sources: [source('BCStats.gov.bc.ca, 16 Aug 2000 (Wayback Machine)', wayback('20000816001837', 'http://www.bcstats.gov.bc.ca/'))]
      },
      {
        id: 'bcstats-2004',
        status: 'sought',
        years: '2004–2006',
        label: 'Beside the government crest',
        note: 'The government’s crest in the header, beside a BC Stats logo. The archived logo, a 108 × 20 ' +
          'GIF, has been retrieved and looked at: a small dark blue serif BC STATS wordmark. Only that ' +
          'small raster is known, and it is not reproduced here; no original vector artwork has been found, ' +
          'and when the logo was adopted is not established.',
        applicability: { kind: 'first_observation', years: '2004–2006', note: 'Seen on the site from April 2004 to January 2006.' },
        seenAt: [wayback('20041205214534', 'http://www.bcstats.gov.bc.ca/images/bcstats_logo.gif')],
        sources: [source('BCStats.gov.bc.ca, 5 Dec 2004 (Wayback Machine)', wayback('20041205214534', 'http://www.bcstats.gov.bc.ca/'))]
      },
      {
        id: 'bcstats-shaded',
        status: 'held',
        marks: ['bc-stats'],
        years: '2007–2012',
        label: 'Beside the shaded sun',
        note: 'The mark here (“BC” in gold running into “Stats”) is most likely the one in the site’s ' +
          'header of these years, a single image linking to the government on its left and to BC Stats on ' +
          'its right. That header has not been compared with this mark.',
        applicability: {
          kind: 'estimated_era',
          years: '2007–2012',
          note: 'The header is first captured in September 2007 and on the site until January 2012.'
        },
        seenAt: [wayback('20070925235643', 'http://www.bcstats.gov.bc.ca/images/bcstats_logo.jpg')],
        sources: [source('BCStats.gov.bc.ca, 14 Jan 2010 (Wayback Machine)', wayback('20100114111109', 'http://www.bcstats.gov.bc.ca/'))]
      },
      {
        id: 'bcstats-2012',
        status: 'sought',
        years: '2012–2017',
        label: 'The last site of its own',
        note: 'A new site with a new logo. The archived logo, a 400 × 100 PNG, has been retrieved and looked ' +
          'at: the BC mark beside “BC” in gold and “Stats” in blue. BC Stats reports dated 2013 carry the ' +
          'shaded sun, a gold rule and the BCStats wordmark, but only as embedded bitmaps; a raster logo in ' +
          'a report of 2011 does not date the website’s. Only rasters are known, and none is reproduced ' +
          'here; no original vector artwork has been found, and when the logo was adopted is not established.',
        applicability: { kind: 'first_observation', years: '2012–2017', note: 'Seen from February 2012 to January 2017.' },
        seenAt: [wayback('20120319163902', 'http://www.bcstats.gov.bc.ca/Libraries/Website_Pictures/BCStats.sflb.ashx')],
        sources: [source('BCStats.gov.bc.ca, 24 Feb 2012 (Wayback Machine)', wayback('20120224195540', 'http://www.bcstats.gov.bc.ca/Home.aspx'))]
      },
      {
        id: 'bcstats-gov',
        status: 'none',
        years: '2017–present',
        label: 'On gov.bc.ca',
        note: 'Its site now redirects into gov.bc.ca, under the government’s own header. Whether its ' +
          'publications carry a mark of their own has not been checked.',
        applicability: { kind: 'first_observation', years: '2017–present', note: 'Redirected by April 2017.' },
        sources: [source('BC Stats on gov.bc.ca', 'https://www2.gov.bc.ca/gov/content/data/about-data-management/bc-stats')]
      }
    ]
  },

  'environmental-reporting-bc': {
    label: 'Environmental Reporting BC',
    eras: [
      {
        id: 'erbc-soe',
        status: 'none',
        years: '1993–2012',
        label: 'State of Environment reporting',
        note: 'Before the program had a name, the Province published five State of Environment reports, ' +
          'from 1993 to 2007, under its ministries’ and the government’s marks.',
        applicability: { kind: 'reported', years: '1993–2012', note: 'The reports’ years are the Province’s own account of them.' },
        sources: [
          source('Environmental Reporting BC, previous reports', 'https://www2.gov.bc.ca/gov/content/environment/research-monitoring-reporting/reporting/environmental-reporting-bc/previous-reports-indicators',
            '“five State of Environment Reports for B.C. from 1993 to 2007”')
        ]
      },
      {
        id: 'erbc-shaded',
        status: 'held',
        marks: ['environmental-reporting-bc'],
        years: '2012–2016',
        label: 'Beside the shaded sun',
        note: 'The program launched in 2012. Its lockup with the shaded-sun BC mark is in the Province’s own ' +
          'report templates of 2015 and 2016, which fits the mark here.',
        applicability: {
          kind: 'estimated_era',
          years: '2012–2016',
          note: 'The launch year is documented; the mark is dated only by its templates, and the templates ' +
            'have not been compared with it.'
        },
        seenAt: ['https://github.com/bcgov/envreportutils.internal'],
        sources: [
          source('Environmental Reporting BC, previous reports', 'https://www2.gov.bc.ca/gov/content/environment/research-monitoring-reporting/reporting/environmental-reporting-bc/previous-reports-indicators',
            '“Environmental Reporting BC was launched in 2012”'),
          source('bcgov/envreportutils.internal (GitHub)', 'https://github.com/bcgov/envreportutils.internal',
            'report-template logos committed 2015–2016')
        ]
      },
      {
        id: 'erbc-gov',
        status: 'none',
        years: '2016–present',
        label: 'On gov.bc.ca',
        note: 'Its pages moved into gov.bc.ca and carry only the government’s header. Whether its reports ' +
          'still carry the program’s own mark has not been checked.',
        applicability: { kind: 'first_observation', years: '2016–present', note: 'Redirected into gov.bc.ca by August 2016.' },
        sources: [source('Environmental Reporting BC on gov.bc.ca', 'https://www2.gov.bc.ca/gov/content/environment/research-monitoring-reporting/reporting/environmental-reporting-bc')]
      }
    ]
  },

  'public-service': {
    label: 'BC Public Service',
    eras: [
      {
        id: 'wiw-2007',
        status: 'held',
        marks: ['public-service'],
        years: 'from 2007',
        label: '“Where ideas work”, beside the shaded sun',
        note: 'The BC Public Service’s employer brand, launched in 2007: “BC Public Service” under the mark ' +
          'and the slogan beside it.',
        applicability: {
          kind: 'reported',
          years: 'from 2007',
          note: 'The brand’s launch year is the Public Service’s own; when this lockup gave way to the next ' +
            'is not recorded.'
        },
        sources: [
          source('Where Ideas Work, corporate plan (2016), p. 6', wayback('20170206230813', 'http://www2.gov.bc.ca/assets/gov/careers/forms-tools/all-employees/corporate_plan_where_ideas_work.pdf'),
            '“Where Ideas Work brand launched”, under 2007')
        ]
      },
      {
        id: 'wiw-later',
        status: 'held',
        marks: ['vector-bc-public-service-where-ideas-work-2023-reverse'],
        years: 'by 2017–present',
        label: 'The later “Where ideas work” logo',
        note: 'The brand is still in use under a logo of its own: the BC mark with “BC Public Service”, a gold ' +
          'rule, and “Where ideas work”. The gallery holds the reversed artwork of the 2023 corporate plan; ' +
          'whether it is the same drawing as the 2018 career-page file has not been established.',
        applicability: { kind: 'first_observation', years: 'by 2017–present', note: 'Its logo files are first seen in 2017 and 2018.' },
        seenAt: ['https://whereideaswork.gov.bc.ca/wp-content/uploads/2018/03/wiw-pos-rgb.png'],
        sources: [
          source('Where Ideas Work', 'https://whereideaswork.gov.bc.ca/', 'the logo file, uploaded March 2018, still served'),
          source('BC Public Service corporate plan (2023)', 'https://www2.gov.bc.ca/assets/gov/careers/about-the-bc-public-service/corporate-digital/corporateplan_2023.pdf',
            'p. 11: the reverse lockup, from which the gallery’s file is extracted')
        ]
      }
    ]
  },

  'ecosystems-at-risk': {
    label: 'Ecosystems at Risk',
    eras: [{
      id: 'ecosystems-at-risk-brochures', status: 'held', years: '1993 and 2006', label: 'The brochure-series badge',
      marks: ['ecosystems-at-risk-badge'],
      note: 'The tilted badge appears on the Garry Oak Ecosystems and Estuaries in British Columbia covers, with differences in its tilt and ink colours.',
      applicability: { kind: 'dated_specimen', years: '1993 and 2006', note: 'October 1993 and March 2006 are the publication dates of the two held specimens.' },
      sources: ecosystemsAtRiskSources
    }]
  },

  [bearAwareId]: {
    label: bearAwareTitle, initiativeId: bearAwareId,
    eras: [{
      id: 'bear-aware-1997-checklist', status: 'held', years: 'Documented in 1997',
      label: 'The paw on the Bear Aware checklist', marks: [bearAwareMarkId],
      note: 'The checklist pairs a five-clawed paw with the stacked words Be Bear Aware. The paw appears inside the oval on the window sign.',
      applicability: { kind: 'dated_specimen', years: '1997', note: 'The final report documents these uses during the 1997 campaign.' },
      sources: [source('Revelstoke Bear Awareness Program, 1997 Final Report', bearAwareReport + '#page=28', 'PDF pages 27–28')]
    }]
  },

  [environmentYouthTeamId]: {
    label: 'Environment Youth Team (BC E-Team)', initiativeId: environmentYouthTeamId,
    eras: [{
      id: 'bc-e-team-period-print', status: 'held', years: 'Seen in 1999/2000 and Spring 2001',
      label: 'Square emblem in print', marks: [eTeamPeriodRaster.id],
      note: 'The reports show the square BC E-Team emblem. The gallery holds the Spring 2001 printed specimen.',
      applicability: { kind: 'dated_specimen', years: '1999/2000 and Spring 2001', note: 'The report period and newsletter date document sightings, not adoption.' },
      sources: [source('Landmark, Spring 2001', eTeamPeriodRaster.sourcePage, eTeamPeriodRaster.sourceLocator),
        ...eTeamPeriodRaster.alsoSeen.map(({ label, source: url }) => source(label, url))]
    }, {
      id: 'bc-e-team-pin-undated', status: 'held', years: 'Undated',
      label: 'Enamel pin and modern reconstructions', marks: [eTeamPinPhoto.id],
      note: 'The pin photograph documents the object independently from the dated print specimen. The SVG versions are modern reconstructions.',
      applicability: { kind: 'unknown', years: 'Undated', note: eTeamPinPhoto.dateNote },
      sources: [source('BC E-Team pin listing, object reference', eTeamPinPhoto.sourcePage, eTeamPinPhoto.sourceLocator)]
    }]
  },

  [environmentYouthCorpsId]: {
    label: 'Environment Youth Corps', initiativeId: environmentYouthCorpsId,
    eras: [{
      id: 'environment-youth-corps-1990-recruitment', status: 'held', years: 'Seen in June 1990',
      label: 'The recruitment campaign mark', marks: [environmentYouthCorpsScan.id],
      note: 'A waving British Columbia flag appears above the program name in the recruitment advertisement.',
      applicability: { kind: 'dated_specimen', years: 'June 1990', note: 'The newspaper printings document use of the mark in June 1990.' },
      sources: [source(environmentYouthCorpsAd.title, environmentYouthCorpsScan.sourcePage, environmentYouthCorpsScan.sourceLocator),
        ...environmentYouthCorpsScan.alsoSeen.map(({ label, source: url }) => source(label, url))]
    }]
  },

  'firesmart-bc': {
    label: 'FireSmart BC', initiativeId: 'firesmart-bc',
    eras: [{
      id: 'firesmart-bc-2025-guide', status: 'held', years: 'July 2025', label: 'The FireSmart BC brand family',
      marks: fireSmartDesigns.map(({ key }) => 'firesmart-bc-' + key),
      note: 'The guide shows Ember in four poses and pairs positive and reverse artwork for the provincial signature and each of the four sub-brands.',
      applicability: { kind: 'dated_specimen', years: 'July 2025', note: 'The date identifies this edition of the guide. The individual marks have their own histories.' },
      sources: [source('FireSmart BC Brand Guidelines', fireSmartGuide, 'PDF pages 5, 13, 16–17, 19–20 and 22')]
    }]
  },

  'buy-bc': {
    label: 'Buy BC', initiativeId: 'buy-bc',
    eras: [
      {
        id: 'buy-bc-early-graphics', status: 'sought', years: '2002', label: 'Graphics licensed to the BC Agriculture Council',
        note: 'The handover agreement identifies Buy BC graphics. A dated specimen would establish the lettering and layout used at the time.',
        applicability: { kind: 'first_observation', years: '2002', note: 'The date belongs to the licensing announcement.' },
        sources: [source('Ministry of Agriculture, Food and Fisheries, September 21, 2002', 'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2002AGF0019-000822.htm', 'Five-year licence for the Buy BC graphics')]
      },
      {
        id: 'buy-bc-standards', status: 'held', years: 'Documented in 2023', label: 'The landscape emblem and buyBC wordmark',
        marks: ['buy-bc-vertical-colour', 'buy-bc-horizontal-colour', 'buy-bc-icon-colour'],
        note: 'The guide places the lettering below or beside the emblem. For small digital icons it uses the emblem alone.',
        applicability: { kind: 'dated_specimen', years: '2023', note: 'The PDF creation date documents this copy of the graphic standards. The design’s first use remains undated.' },
        sources: [source('Buy BC Graphic Standards', buyBCStandards, 'PDF pages 3–4 and 8')]
      }
    ]
  },

  'pacific-gateway': {
    label: 'Canada’s Pacific Gateway',
    initiativeId: 'pacific-gateway',
    eras: [
      {
        id: 'gateway-2008',
        status: 'held',
        marks: ['pacific-gateway'],
        years: '2008–2011',
        label: 'Canada’s Pacific Gateway',
        note: 'The Province’s international brand under Premier Campbell, with a site of its own launched ' +
          'in September 2008.',
        applicability: {
          kind: 'first_observation',
          years: '2008–2011',
          note: 'Its banner is first seen on gov.bc.ca in April 2008, and its site redirected elsewhere by ' +
            'August 2011. No source ties this lockup with the BC mark to a date of its own.'
        },
        sources: [
          source('B.C. news release, 1 Apr 2009', 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2009STED0020-000614.htm',
            '“CanadasPacificGateway.ca … was launched in September 2008”'),
          GLOBAL_2011
        ]
      },
      {
        id: 'gateway-starts-here',
        status: 'held',
        marks: ['vector-canada-starts-here-2012', 'vector-canada-starts-here-bc-jobs-plan-2012'],
        years: 'from 2011',
        label: '“Canada Starts Here”',
        note: 'Premier Clark’s government replaced the brand with “Canada Starts Here”, revealed at Prince ' +
          'Rupert on 20 September 2011: a logo of stacked shipping containers. The gallery holds the flat ' +
          'artwork printed in the BC Jobs Plan of September 2012, alone and with the plan’s name, not the ' +
          'three-dimensional containers of the launch photographs.',
        applicability: { kind: 'reported', years: 'from 2011', note: 'Its reveal is reported to the day.' },
        sources: [
          TYEE_2011, GLOBAL_2011,
          source('BC Jobs Plan, 11 Sep 2012 (hosted by AMSSA)', 'https://www.amssa.org/wp-content/uploads/2015/05/BC-Jobs-Plan.pdf',
            'p. 24: the container mark and the Jobs Plan lockup, from which the gallery’s files are extracted')
        ]
      }
    ]
  },

  'stronger-bc': {
    label: 'StrongerBC',
    eras: [
      {
        id: 'strongerbc-2020',
        status: 'held',
        marks: ['stronger-bc'],
        years: '2020–2022',
        label: 'StrongerBC for everyone',
        note: 'The name of the Province’s economic recovery plan of September 2020. Its guidelines of ' +
          'January 2021 give the “StrongerBC for everyone” word mark, set with the BC mark or on its own, for ' +
          'government use.',
        applicability: {
          kind: 'sighting',
          years: '2020–2022',
          note: 'The plan’s release is documented to the day; the word mark to its guidelines’ month.'
        },
        sources: [
          source('B.C. news release, 17 Sep 2020', 'https://news.gov.bc.ca/releases/2020PREM0052-001780',
            '“StrongerBC for everyone: BC’s Economic Recovery Plan”'),
          source('Use of the StrongerBC marks (Jan 2021)', 'https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/corporate-identity-assets/visid-pdfs/bcid_use_of_strongerbc.pdf', 'pp. 1–2')
        ]
      },
      {
        id: 'strongerbc-2022',
        status: 'held',
        marks: [
          'vector-BCID_StrongerBC_RGB_pos', 'vector-StrongerBC_RGB_pos', 'vector-StrongerBC_Solid_pos',
          'strongerbc-for-everyone-endorsed', 'strongerbc-for-everyone-wordmark'
        ],
        years: '2022–present',
        label: 'StrongerBC, the core brand',
        note: 'The 2022 economic plan and brand matrix place CleanBC, WorkBC, ChildCareBC and Buy BC in the wider StrongerBC campaign. The March 2024 guide shows the plain and “for everyone” layouts side by side. It reserves the latter for provincial government use.',
        applicability: {
          kind: 'sighting',
          years: '2022–present',
          note: 'The plan and brand matrix date to 2022. The guide documents these layouts in March 2024.'
        },
        sources: [
          source('StrongerBC graphic identity standards, March 2024', strongerBCGuide, 'pp. 1–5'),
          source('StrongerBC brand matrix, May 2022', strongerBCMatrix),
          source('B.C. news release, 17 Feb 2022', 'https://news.gov.bc.ca/releases/2022JERI0004-000230'),
          source('Download the BC marks', 'https://www2.gov.bc.ca/gov/content/governments/services-for-government/policies-procedures/bc-visual-identity/download-marks',
            'StrongerBC endorsed mark and wordmark: the packages the gallery’s eight SVG files come from')
        ]
      }
    ]
  },

  'bc-wildfire-service': {
    label: 'BC Wildfire Service',
    eras: [
      {
        id: 'bcws-protection-branch',
        status: 'none',
        years: '1978–2010',
        label: 'The Protection Branch',
        note: 'The Forest Service’s fire division, from 1912, became the Protection Branch in 1978. Its site ' +
          'of 2007 to 2010 carried a photographic banner with the branch’s name beside the Province’s own ' +
          'mark, and no mark of its own.',
        applicability: {
          kind: 'reported',
          years: '1978–2010',
          note: 'The names’ years are from a published history of the service; the banner is seen from 2007.'
        },
        seenAt: [wayback('20070606083658im_', 'http://bcwildfire.ca/images/portal/FOR_FPB_long_banner.gif')],
        sources: [WILDFIRE_NAMES, source('bcwildfire.ca, 6 Jun 2007 (Wayback Machine)', wayback('20070606083658', 'http://bcwildfire.ca/'))]
      },
      {
        id: 'bcws-wildfire-management-branch',
        status: 'none',
        years: '2010–2015',
        label: 'The Wildfire Management Branch',
        note: 'Renamed in 2010, the branch went under the Province’s Best Place on Earth mark and its ' +
          'ministry’s name, on its site and on its guides.',
        applicability: {
          kind: 'first_observation',
          years: '2010–2015',
          note: 'The name’s start is from the service’s history; its last byline on a news release is 26 June 2015.'
        },
        sources: [
          WILDFIRE_NAMES,
          source('bcwildfire.ca, 10 Jan 2013 (Wayback Machine)', wayback('20130110113346', 'http://bcwildfire.ca/')),
          source('B.C. news release, 26 Jun 2015', 'https://archive.news.gov.bc.ca/releases/news_releases_2013-2017/2015FLNR0142-000961.htm',
            'the last byline reading “Wildfire Management Branch”')
        ]
      },
      {
        id: 'bcws-oval-crest',
        status: 'sought',
        years: 'June 2021',
        label: 'The oval crest, “Wildfire Service”',
        note: `The name BC Wildfire Service appears at the end of June 2015. ${OVAL_CREST_NOTE}, with a ` +
          '“Wildfire Service” scroll beneath, was published as its logo in 2021. The ministry it names ' +
          'suggests it is older, which is not established.',
        applicability: {
          kind: 'first_observation',
          years: 'June 2021',
          note: 'The June 2021 publication shows the artwork; earlier use is unestablished. ' +
            'The 30 June 2015 news release dates the name only.'
        },
        seenAt: ['https://s3.amazonaws.com/wpe-e-know.ca/eknow/wp-content/uploads/2021/06/BC-Wildfire-Service-logo.jpg'],
        sources: [
          source('B.C. news release, 30 Jun 2015', 'https://archive.news.gov.bc.ca/releases/news_releases_2013-2017/2015FLNR0152-000994.htm',
            'the first byline reading “BC Wildfire Service”'),
          source('e-know.ca, “BC Wildfire Service logo” (June 2021)', 'https://www.e-know.ca/regions/east-kootenay/wildfire-reported-southwest-of-canal-flats/attachment/bc-wildfire-service-logo/')
        ]
      },
      {
        id: 'bcws-bc-mark',
        status: 'held',
        marks: ['bc-wildfire-service', 'bc-wildfire-service-one-line'],
        years: 'by 2023–present',
        label: 'Beside the BC mark',
        note: 'The flat-sun BC mark with a gold divider and the name in Garamond, “BC” in gold, on two lines ' +
          'or on one. Both are on the wildfire situation site, and on the service’s reports and guides ' +
          'since.',
        applicability: {
          kind: 'first_observation',
          years: 'by 2023–present',
          note: 'The two-line file is first captured in May 2023 and the one-line in August 2024; it may be older.'
        },
        seenAt: [
          'https://wildfiresituation.nrs.gov.bc.ca/assets/images/logo/bcwfservice-logo.png',
          'https://wildfiresituation.nrs.gov.bc.ca/assets/images/logo/bc-wildfire-service-logo-transparent.png'
        ],
        sources: [
          source('Wildfire situation site, logo files', 'https://wildfiresituation.nrs.gov.bc.ca/assets/images/logo/bcwfservice-logo.png',
            'first captured 1 May 2023'),
          source('Cultural and Prescribed Fire annual summary report, 2025', 'https://www2.gov.bc.ca/assets/gov/public-safety-and-emergency-services/wildfire-status/prescribed-burning/annual_summary_report_crx_fire_2025.pdf', 'cover')
        ]
      }
    ]
  },

  'environmental-lab-bc': {
    label: 'Environmental Lab BC',
    eras: [
      {
        id: 'envlab-analytical',
        status: 'none',
        years: 'to 2024',
        label: 'The Analytical Laboratory',
        note: 'The Province’s environmental laboratory, in operation for over thirty years, went by ' +
          '“Analytical Laboratory” and used its ministry’s mark, with none of its own.',
        applicability: {
          kind: 'first_observation',
          years: 'to 2024',
          note: 'Seen under that name from 2017 to 2023; “Environmental Laboratory” by July 2024.'
        },
        sources: [
          source('Analytical Laboratory, gov.bc.ca, 6 Feb 2017 (Wayback Machine)', wayback('20170206232212', 'http://www2.gov.bc.ca/gov/content/environment/research-monitoring-reporting/research/analytical-lab')),
          source('Analytical Laboratory, gov.bc.ca, 24 Jul 2024 (Wayback Machine)', wayback('20240724065058', 'https://www2.gov.bc.ca/gov/content/environment/research-monitoring-reporting/research/analytical-lab'))
        ]
      },
      {
        id: 'envlab-mark',
        status: 'held',
        marks: ['environmental-lab-bc'],
        years: 'by 2025–present',
        label: 'Environmental Lab BC',
        note: 'Renamed B.C. Environmental Laboratory, with a mark of its own: the flat-sun BC mark, a gold ' +
          'divider, and “Environmental Lab BC” in Garamond. The file the gallery has is the same export as ' +
          'the one on the lab’s page.',
        applicability: {
          kind: 'first_observation',
          years: 'by 2025–present',
          note: 'The mark’s file is first captured on 17 April 2025.'
        },
        seenAt: ['https://www2.gov.bc.ca/assets/gov/environment/research-monitoring-and-reporting/research/analytical-labratory/images/bc-env-lab-logo.svg'],
        sources: [
          source('B.C. Environmental Laboratory, gov.bc.ca', 'https://www2.gov.bc.ca/gov/content/environment/research-monitoring-reporting/research/bc-environmental-lab',
            '“has been in operation for over 30 years”')
        ]
      }
    ]
  }
}

/** Which timeline each one-off sits on: its own, or its body's where two marks share one. */
const TIMELINE_OF = {
  'best-place-on-earth': 'bc-mark',
  'work-bc': 'work-bc',
  'welcome-bc': 'welcome-bc',
  'bc-stats': 'bc-stats',
  'environmental-reporting-bc': 'environmental-reporting-bc',
  'public-service': 'public-service',
  'pacific-gateway': 'pacific-gateway',
  'stronger-bc': 'stronger-bc',
  'bc-wildfire-service': 'bc-wildfire-service',
  'bc-wildfire-service-one-line': 'bc-wildfire-service',
  'environmental-lab-bc': 'environmental-lab-bc'
}

export const timelineKeyOf = (entryId) => TIMELINE_OF[entryId]

// ── Eras for the bodies with collections of their own ───────────────────────────────────────────

// ICBC's and BCLC's sources, from the research packages in research/identity/icbc and
// research/identity/bclc (27 September 2026), whose source ids are kept in each title.

const cipo = (number) => `https://ised-isde.canada.ca/cipo/trademark-search/${number}`
const cipoImage = (number) => `https://ised-isde.canada.ca/cipo/trademark-search/media/${number}.png`

const ICBC_SOURCES = {
  S1: source('ICBC Service Plan 2014–2016 [S1]', 'https://www.bcbudget.gov.bc.ca/2014/sp/pdf/agency/icbc.pdf',
    'printed page 3: the corporation was established in 1973'),
  S2: source('CIPO official mark 0903609 [S2]', cipo('903609'), 'filed 12 January 1989, advertised 17 May 1989'),
  S3: source('CIPO 1326195, ICBC & Design [S3]', cipo('1326195'),
    'square-corner sans badge; filed 29 November 2006; insurance use claimed since at least March 1992'),
  S4: source('CIPO 1379948, ICBC & Design (rounded corners) [S4]', cipo('1379948'),
    '“three rounded corners”; filed 21 January 2008'),
  S5: source('CIPO 1561227, ICBC & Design (colour) [S5]', cipo('1561227'),
    'white lettering and road on blue; filed 2012, use claimed since at least January 2008'),
  S6: source('ICBC Annual Service Plan Report 2025/26 [S6]', 'https://www.icbc.com/assets/en/5zp5LxLIznBZi8nODF4yQt/ar-26.pdf',
    'cover, dated August 2026'),
  S9: source('icbc.com [S9]', 'https://icbc.com/', 'header, observed 27 September 2026'),
  S10: source('CIPO 0374886, ICBC & Design [S10]', cipo('374886'),
    'use claimed from 1 March 1974; filed 6 May 1974; registration cancelled 20 June 2023'),
  S11: source('ICBC 1992 annual report, scanned by McGill University [S11]', 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/634113.pdf',
    'back cover, PDF page 28; print code “PI 151 (2 93)”'),
  S12: source('ICBC 2007–2009 Service Plan [S12]', 'https://www.bcbudget.gov.bc.ca/2007/sp/pdf/agency/icbc.pdf', 'cover, January 2007'),
  S13: source('ICBC 2008–2010 Service Plan [S13]', 'https://www.bcbudget.gov.bc.ca/2008/sp/pdf/agency/icbc.pdf', 'cover, January 2008'),
  S14: source('ICBC 2009–2011 Service Plan [S14]', 'https://www.bcbudget.gov.bc.ca/2009/sp/pdf/agency/icbc.pdf', 'cover, January 2009')
}

const BCLC_SOURCES = {
  S1: source('BCLC 2006/07 Annual Report [1]', 'https://corporate.bclc.com/content/dam/bclccorporate/reports/annual-reports/2007/bclc-annual-report-0607.pdf', 'cover'),
  S2: source('BCLC Service Plan 2008/09–2010/11 [2]', 'https://www.bcbudget.gov.bc.ca/2008/sp/pdf/agency/bclc.pdf', 'cover, early 2008'),
  S3: source('Canadian Press, “B.C. Lottery rebrands as BCLC”, Marketing, 13 Aug 2008 [3]', 'https://marketingmag.ca/brands/b-c-lottery-rebrands-as-bclc-17155/',
    'the lowercase acronym, dots inside the b and both c’s, and the tagline “playing it right”'),
  S4: source('BCLC Service Plan 2009/10–2011/12 [4]', 'https://www.bcbudget.gov.bc.ca/2009/sp/pdf/agency/bclc.pdf', 'cover'),
  S6: source('BCLC Environmental, Social and Governance Report 2022 [6]', 'https://corporate.bclc.com/content/dam/bclccorporate/reports/corporate-citizenship/2022/environmental-social-and-governance-report-2022.pdf', 'cover'),
  S7: source('BCLC Design System: Colour [7]', 'https://corporate.bclc.com/documentation/design-system/styles/colour.html',
    'grey #414B56, red #9B1831, orange #E86A10, green #7DBC13; undated'),
  S8: source('BCLC 2025/26 Prince George Community Impact Report [8]', 'https://corporate.bclc.com/content/dam/bclccorporate/reports/community-impact-reports/2026/community-impact-report-2025-26-prince-george.pdf', 'page 1'),
  S9: source('BCLC 2008 Carbon Neutral Action Report [9]', 'https://www2.gov.bc.ca/assets/gov/environment/climate-change/cnar/2008/cc/bc_lottery_corporation.pdf',
    'page 4, 30 June 2009: new supplies replaced the old only as stock ran out'),
  S10: source('BCLC Service Plan Update 2009/10–2011/12 [10]', 'https://www.bcbudget.gov.bc.ca/2009_Sept_Update/sp/pdf/agency/bclc.pdf',
    'September 2009 update: PDF pages 1 and 38 retain original white and full-colour vector artwork'),
  S11: source('BCLC Annual Service Plan Report 2010/11 [11]', 'https://corporate.bclc.com/content/dam/bclccorporate/reports/annual-reports/2011/bclc-annual-report-1011.pdf',
    'cover: original white lettering, coloured dots and tagline; PDF created July 2011')
}

// BC Ferries' sources, from the research package in research/identity/bc-ferries (27 September 2026).

const BCF_SOURCES = {
  S1: source('B.C. news release, “New BC Ferry Company to Improve Services”, 2 Apr 2003 [S1]',
    'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2003tran0017-000313.htm',
    'the dogwood retired after 43 years; the outgoing logo unchanged for 25; the wave introduced, and phased in over the following year'),
  S2: source('British Columbia Toll Authority Ferry System, 1963 season brochure, via ExploreNorth [S2]',
    'https://explorenorth.com/bc/bc_ferries-1963.html', 'cover: a black-outlined dogwood on a green flag'),
  S3: source('BC Ferries, Investor Overview, September 2026 [S3]', 'https://www.bcferries.com/web_image/h7f/h2d/9106869944350.pdf', 'cover'),
  // The two below are the government atlas's own sources for the ferry system's first name.
  S4: source('BC Ferry Commission, “1960–2003: Gov’t Ops”, web capture of 2005, Legislative Library of BC [S4]',
    'https://www.llbc.leg.bc.ca/public/PubDocs/bcdocs/375876/bc_ferries.pdf',
    'paragraph 1: the government service begins in summer 1960 as the BC Toll Authority Ferry System'),
  S5: source('British Columbia Ferry Authority Act, S.B.C. 1964, c. 57 [S5]',
    'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/490475398',
    'ss. 1–5: the Toll Highways and Bridges Authority renamed the British Columbia Ferry Authority, from 1 April 1964')
}

/** The company's own release of the day it took over, which announces the wave in place of the old logo. */
export const BC_FERRIES_WAVE_ADOPTION = {
  kind: 'documented_adoption',
  date: '2003-04-02',
  years: '2 April 2003',
  note: 'BC Ferries announced the wave on this day. It is on the cover of its investor overview of September 2026.',
  source: BCF_SOURCES.S1
}

// WorkSafeBC's sources, from the research package in research/identity/worksafebc (27 September 2026).

const WCB_SOURCES = {
  S1: source('WorkSafeBC, “Our story: 1917–1941” [S1]', 'https://www.worksafebc.com/en/about-us/who-we-are/our-story/1917-1941',
    'founded on 1 January 1917 as the Workmen’s Compensation Board'),
  S2: source('WorkSafeBC, “Our story: 1967–1991” [S2]', 'https://www.worksafebc.com/en/about-us/who-we-are/our-story/1967-1991',
    'a worker-protection logo in 1968; provincial imagery added in 1983; “Workmen’s” became “Workers’” in 1974'),
  S3: source('WorkSafeBC, “Our story: 1992–2016” [S3]', 'https://www.worksafebc.com/en/about-us/who-we-are/our-story/1992-2016',
    'WorkSafeBC adopted as the operating name in 2005; the legal name is kept'),
  S4: source('WorkSafeBC clearance service, logo image [S4]', 'https://asmtclr.online.worksafebc.com/Mobile/css/images/WorkSafeBC-logo.png',
    'observed 27 September 2026'),
  S5: source('Freebie Supply, Worker’s Compensation Board logo [S5]', 'https://freebiesupply.com/logos/workers-compensation-board-logo/',
    'an undated specimen'),
  S6: source('Seeklogo, Worker’s Compensation Board logo no. 153800 [S6]', 'https://seeklogo.com/vector-logo/153800/workers-compensation-board',
    'an undated specimen'),
  S7: source('Workers’ Compensation Board, 2003 Annual Report and 2004–2006 Service Plan [S7]',
    'https://www.worksafebc.com/~/media/335158F1D70F4FE68BE299D5CFEDA0B7.ashx',
    'PDF page 1: distressed WorkSafe wordmark and board name; reporting year 2003, PDF created April 2004'),
  S8: source('WorkSafeBC, 2004 Annual Report and 2005–2007 Service Plan [S8]',
    'https://www.worksafebc.com/~/media/D01B2DADAA624A8A83680C1947803D07.ashx',
    'PDF page 94: black-and-orange wordmark with “Working to make a difference”; reporting year 2004, PDF created September 2005'),
  S9: source('WorkSafeBC, 2024 Annual Report and 2025–2027 Service Plan [S9]',
    'https://www.worksafebc.com/~/media/8FBA76F2A2F54B9C92F416B87E4B26AA.ashx',
    'PDF page 1: black-and-orange wordmark without tagline; reporting year 2024, PDF created May 2025'),
  // The Legislative Library's copies of the board's reports (research/identity/archive-logos-2026-12-27).
  S10: source('WorkSafeBC, 2017 Annual Report and 2018–2020 Service Plan [S10]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275375',
    'PDF page 52: the coat of arms, the hands of 1968, the province of 1983, the name WorkSafe in 1998 and WorkSafeBC in 2005'),
  S11: source('WorkSafeBC, Statistics 2017 [S11]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/280576',
    'PDF page 81: a photograph with a January 1969 calendar'),
  S12: source('Workers’ Compensation Board, 1997 Annual Report [S12]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275380', 'PDF page 2: the logo in white'),
  S13: source('Workers’ Compensation Board, 1998 Annual Report [S13]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275387', 'PDF page 2: the stacked logo in white'),
  S14: source('Workers’ Compensation Board, 1999 Annual Report [S14]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275402', 'PDF page 2: the logo in colour'),
  S15: source('Criminal Injury Compensation Program report, 2001 [S15]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/284902', 'PDF page 2: the stacked logo in black'),
  S16: source('Workers’ Compensation Board, 1996 Annual Report [S16]', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275395', 'PDF page 2: the WorkSafe wordmark above the 1983 logo')
}

// BC Transit's sources, from the research package in research/identity/bc-transit (27 September 2026).

const BCT_SOURCES = {
  S1: source('BC Transit, “Our history” [S1]', 'https://www.bctransit.com/about/history/',
    'the Urban Transit Authority formed in 1979, renamed BC Transit in 1982'),
  S2: source('BC Transit Service Plan 2007/08–2009/10 [S2]', 'https://www.bcbudget.gov.bc.ca/2007/sp/pdf/agency/bctransit.pdf',
    'cover: an angled provincial flag above the name'),
  S3: source('BC Transit Service Plan 2008/09–2010/11 [S3]', 'https://www.bcbudget.gov.bc.ca/2008/sp/pdf/agency/bctransit.pdf',
    'cover; tabled 19 February 2008'),
  S4: source('BC Transit Service Plan 2009/10–2011/12 [S4]', 'https://www.bcbudget.gov.bc.ca/2009/sp/pdf/agency/bctransit.pdf',
    'cover: the loop and its tagline; tabled 17 February 2009'),
  S5: source('BC Transit, “New Livery — Exterior Bus Design Update” [S5]', 'https://www.bctransit.com/news-and-media/bus-designs/',
    'the previous exterior design dates from 2007; the logo is unchanged'),
  S6: source('BC Transit, “BC Transit buses are getting a new look”, 19 Sep 2024 [S6]', 'https://www.bctransit.com/bc-transit-buses-are-getting-a-new-look-2024-09-19/'),
  S7: source('The Daily Colonist, 16 Sep 1979, p. 10 [S7]', 'https://archive.org/details/dailycolonist19790916/page/n9/mode/1up',
    'an Urban Transit Authority recruitment advertisement, signed with its lettering'),
  S8: source('The Daily Colonist, 1 Jul 1980, p. 12 [S8]', 'https://archive.org/details/dailycolonist19800701/page/n11/mode/1up',
    'a Capital Region transit advertisement signed by the Capital Regional District and the Urban Transit Authority'),
  S9: source('Henri Robideau, “Gallery In Transit Vancouver” [S9]', 'https://henrirobideau.com/gallery-in-transit-vancouver.html',
    'the exhibition of 8–27 June 1985, whose poster was “printed on card stock as a pop-out fold-up model BC Transit bus”; the bus’s roof carries the red double arrow and blue “BC Transit”'),
  S10: source('Urban Transit Authority, Graphic Standards Manual (TRID record 165550) [S10]', 'https://trid.trb.org/View/165550',
    'a catalogue record of the authority’s standards for its mark, colours, type and vehicles; no copy seen, and its publication date is not given'),
  S11: source('TransLink, The Buzzer, “75 facts about Vancouver’s trolleybus system”, 16 Aug 2023 [S11]', 'https://buzzer.translink.ca/2023/08/75-facts-about-trolleybus/',
    'fact 8: trolleybuses painted in the UTA’s orange and white on 2 April 1982; “in August” the Province renamed the UTA BC Transit, and a red, white and blue scheme followed'),
  S12: source('Museum of Vancouver, H2015.37.361a-c, “Pamphlet, BC Transit, handyDART, c. 1980s” [S12]', 'https://openmovportal.ca/argus/final/Portal/Main.aspx?component=AAFG&record=b565fe34-98af-435c-85de-9195188cbb78',
    'dated 1982–1985, estimated from the adoption of the name BC Transit (1982) and from the object predating BC Transit’s change of logo to the BC flag (1985); red, white, blue and black; the record does not describe the arrow')
}

/**
 * BC Parks' eras around its flag-era badge, BC Timber Sales' around its two marks, and ICBC's,
 * BCLC's, BC Ferries', WorkSafeBC's and BC Transit's. These are collections, not one-offs, so collections.js puts their marks into the held
 * eras itself; what is here is everything else an era says.
 */
export const COLLECTION_ERAS = {
  // The Fish and Wildlife Branch's own marks, shared with the Department of Recreation and
  // Conservation's collection: its square in the department's set, then its own oval and lockup.
  'fish-wildlife-branch': [
    {
      id: 'fwb-square',
      status: 'held',
      years: '1971–1973',
      label: 'The branch’s square',
      note: 'A deer’s head and a fish, interlocked in a rounded square: the Fish and Wildlife Branch’s symbol in ' +
        'the Department of Recreation and Conservation’s family of five, which has its own collection. The 1973 ' +
        'report still prints it on its back cover after the branch’s own emblem appears.',
      applicability: { kind: 'dated_specimen', years: '1971–1973', note: DRC_SQUARES },
      sources: [
        DRC_REPORT(1971, DRC_1971, 16, 'Fish and Wildlife Branch divider'),
        DRC_REPORT(1973, DRC_1973, 162, 'Back cover with the deer and fish square')
      ]
    },
    {
      id: 'fwb-emblem',
      status: 'held',
      years: '1972–73 to 1976–77 synopses, and the 1973 report',
      label: 'The F&W oval, and the emblem with the branch’s name',
      note: 'The hunting regulations synopses print the framed oval above F&W on every cover from 1972–73 to ' +
        '1976–77. The 1973–74 cover sets it beside the words Fish and Wildlife Branch, Victoria. The 1972 annual ' +
        'report records a new insignia used to identify vehicles, offices and field installations, without showing or ' +
        'naming its designer. In the 1973 report the branch’s dividers set the emblem beside a panel reading British ' +
        'Columbia Fish & Wildlife Branch. From 1977–78 the covers carry the Province’s shield and the ministry’s name ' +
        'instead, and no later branch mark has been found.',
      applicability: {
        kind: 'dated_specimen',
        years: '1972–73 to 1976–77 synopses, and the 1973 report',
        note: 'The synopsis covers date the oval from 1972–73 to 1976–77, and the 1973 annual report the emblem beside ' +
          'the name. None of them dates its introduction or its end.'
      },
      sources: [
        source('British Columbia Hunting Regulations, Synopsis 1972–1973, cover', HUNTING_1972_73),
        source('British Columbia Hunting Regulations, Synopsis 1973–1974, cover', HUNTING_1973_74,
          'the oval above F&W, beside “Fish and Wildlife Branch, Victoria”'),
        source('British Columbia Hunting Regulations, Synopsis 1974–1975, cover', HUNTING_1974_75,
          'the oval above F&W, beside “Fish & Wildlife Branch”'),
        source('British Columbia Hunting Regulations Synopsis 1975/1976, cover', HUNTING_1975_76,
          'the oval above F&W; “Department of Recreation & Conservation, Hon. Jack Radford, Minister”'),
        source('British Columbia Hunting Regulations Synopsis 1976–1977, cover', HUNTING_1976_77,
          'the oval above F&W beside the title; “Department of Recreation and Travel Industry”'),
        source('British Columbia Hunting Regulations Synopsis 1977–1978, cover', HUNTING_1977_78,
          'no branch mark: the Province’s shield and “Ministry of Recreation and Conservation, Hon. Sam Bawlf, Minister”'),
        DRC_REPORT(1972, DRC_1972_MINISTRY, 57, 'Fish and Wildlife Branch promotional activities, printed Z56'),
        DRC_REPORT(1973, DRC_1973, 22, 'Fish and Wildlife Branch divider')
      ]
    }
  ],
  'royal-bc-museum': [
    {
      id: 'rbcm-bcpm-square',
      status: 'held',
      years: '1971–1973',
      label: 'The Provincial Museum’s square',
      note: 'BC over PM, the letters sharing their strokes, in a rounded square: the British Columbia Provincial ' +
        'Museum’s symbol in the Department of Recreation and Conservation’s family of five, which has its own ' +
        'collection. The museum was part of that department, and its handbook series set the same symbol beside ' +
        'the museum’s name.',
      applicability: { kind: 'dated_specimen', years: '1971–1973', note: DRC_SQUARES },
      sources: [
        DRC_REPORT(1971, DRC_1971, 98, 'British Columbia Provincial Museum divider'),
        DRC_REPORT(1973, DRC_1973, 112, 'British Columbia Provincial Museum divider')
      ]
    },
    {
      id: 'rbcm-between',
      status: 'held',
      years: '2000/01–2002/03',
      label: 'The red and yellow square',
      note: 'The Royal British Columbia Museum’s name on four lines in tall yellow capitals, in a red square. ' +
        'It is on the covers of the 2000/01 and 2002/03 annual reports. What the museum used between the ' +
        'department’s square and this one is still sought.',
      applicability: {
        kind: 'sighting',
        years: '2000/01–2002/03',
        note: 'These are the years of two reports that show it. It may be older. The 2002/03 report has it on the ' +
          'cover and the new logo inside.'
      },
      sources: [
        source('Royal BC Museum, 2000/2001 annual report, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275185'),
        source('Royal BC Museum, 2002/2003 annual report, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275184')
      ]
    },
    {
      id: 'rbcm-current',
      status: 'held',
      years: 'by 2002/03',
      label: 'Today’s logo',
      note: 'Two figures holding a leaf, with the museum’s name. The 2002/03 annual report prints it on one line ' +
        'with “Where the past lives.” The stacked version is from the header of rbcm.ca, kept as the site serves it.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2002/03',
        note: 'The 2002/03 annual report says the museum introduced the new logo that year. It gives no day, so ' +
          'this is not dated as an adoption. The website’s copy was taken on 22 October 2026.'
      },
      sources: [
        source('Royal BC Museum, 2002/2003 annual report, PDF page 6, “Brand New Look”', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275184'),
        source('Royal BC Museum', 'https://rbcm.ca/')
      ]
    }
  ],
  'recreation-conservation': [
    {
      id: 'drc-dogwood-oval',
      status: 'held',
      years: '1970',
      label: 'The dogwood oval',
      note: 'An engraved dogwood flower in a dark oval, with BRITISH COLUMBIA arched over it and the ' +
        'department’s name beneath: the badge of the department’s 1970 annual report, before the square symbols.',
      applicability: {
        kind: 'dated_specimen',
        years: '1970',
        note: 'Printed in the annual report for 1970. When the badge was introduced, and how widely it was ' +
          'used beyond the report, have not been found.'
      },
      sources: [DRC_REPORT(1970, DRC_1970, 10)]
    },
    {
      id: 'drc-five-squares',
      status: 'held',
      years: '1971–1973',
      label: 'Five square symbols',
      note: 'One symbol for the department and one for each of four of its parts, all in the same rounded ' +
        'square: four lobes around a ring for the department, a deer and fish for Fish and Wildlife, two ' +
        'spirals on stems for Provincial Parks, BC over PM for the Provincial Museum, and three fish on a ' +
        'grid for Commercial Fisheries (the Marine Resources Branch by 1973). Each section of the reports ' +
        'opens on a divider with the five in a column, its own in full ink and the rest pale.',
      applicability: { kind: 'dated_specimen', years: '1971–1973', note: DRC_SQUARES },
      sources: [
        DRC_REPORT(1971, DRC_1971, 10, 'General Administration divider'),
        DRC_REPORT(1971, DRC_1971, 16, 'Fish and Wildlife Branch divider'),
        DRC_REPORT(1971, DRC_1971, 64, 'Provincial Parks Branch divider'),
        DRC_REPORT(1971, DRC_1971, 98, 'Provincial Museum divider'),
        DRC_REPORT(1971, DRC_1971, 126, 'Commercial Fisheries Branch divider'),
        source('Department of Recreation and Conservation, Annual Report 1972 (colour copy, Royal BC Museum)', DRC_1972),
        DRC_REPORT(1973, DRC_1973, 22, 'Department symbol beside the Fish and Wildlife Branch divider'),
        DRC_REPORT(1973, DRC_1973, 78, 'Provincial Parks Branch divider'),
        DRC_REPORT(1973, DRC_1973, 112, 'Provincial Museum divider'),
        DRC_REPORT(1973, DRC_1973, 144, 'Marine Resources (Commercial Fisheries) divider'),
        DRC_REPORT(1973, DRC_1973, 162, 'Back cover with the earlier deer and fish square')
      ]
    },
    {
      id: 'drc-1973-emblems',
      status: 'held',
      years: '1972–73 synopsis and 1973 report',
      label: 'Fish and Wildlife’s oval, and the Parks shield',
      note: 'The 1972–73 hunting regulations cover shows the oval above F&W. The 1972 annual report records a new ' +
        'insignia used to identify vehicles, offices and field installations. This suggests a connection with the oval. ' +
        'The paragraph leaves the design and designer unidentified. In the 1973 report, Fish and Wildlife’s dividers use a narrow ' +
        'dark emblem over “F&W”, beside a panel naming the branch; the Parks Branch’s organization chart ' +
        'carries a shield with a dogwood over the province, PARKS above and BRITISH COLUMBIA below. Neither ' +
        'replaced the squares outright: the same report keeps the old Fish and Wildlife square on its back ' +
        'cover, and the spirals on the Parks divider.',
      applicability: {
        kind: 'dated_specimen',
        years: '1972–73 synopsis and 1973 report',
        note: 'The synopsis cover dates the oval. The 1973 annual report dates both the paired panels and the shield. ' +
          'The report also mentions a logo proposal for the Parks ' +
          'Branch (PDF page 106) without showing it, so the shield is not assumed to be that proposal.'
      },
      sources: [
        source('British Columbia Hunting Regulations, Synopsis 1972–1973, cover', HUNTING_1972_73),
        source('British Columbia Hunting Regulations, Synopses 1973–74 to 1975–76, covers', HUNTING_1975_76,
          'the oval stays on the covers through the department’s last synopsis; see the Fish and Wildlife Branch collection'),
        DRC_REPORT(1972, DRC_1972_MINISTRY, 57, 'Fish and Wildlife Branch promotional activities, printed Z56'),
        DRC_REPORT(1973, DRC_1973, 22, 'Fish and Wildlife Branch divider'),
        DRC_REPORT(1973, DRC_1973, 80, 'Parks Branch organization chart')
      ]
    }
  ],
  'bc-lands': [
    {
      id: 'lands-badge',
      status: 'held',
      years: '1986–88 ministry form and 1994 fax',
      label: 'The flag badge',
      note: 'The flag symbol in a rounded frame, with “BC” and “Lands” set alike: BC Parks’ arrangement, ' +
        'in regular letters and a thinner frame. Seen in the corner of a photocopied form whose text names ' +
        'the Ministry of Forests and Lands. A Lands Operations Division fax dated February 14, 1994 shows the badge ' +
        'beside a band of repeated provincial silhouettes.',
      applicability: {
        kind: 'first_observation',
        years: 'by 1986–88',
        note: 'The form names the Ministry of Forests and Lands, which held that name from 14 August 1986 to ' +
          '6 July 1988; a form can outlast a ministry’s name, so that dates the form’s wording, not the ' +
          'badge. When BC Lands took up the badge, and when it dropped it, have not been found.'
      },
      sources: [
        {
          title: 'A photocopied Ministry of Forests and Lands form on an assignment, with a checklist of items ' +
            'required, supplied as a screenshot; its title, number and date are not in the picture',
          print: true
        },
        source('Ministry of Environment, Lands and Parks, Lands Operations Division fax, February 14, 1994, PDF page 17', LANDS_FAX_1994)
      ]
    }
  ],
  'bc-environment': [
    {
      id: 'environment-flag',
      status: 'held',
      years: 'undated',
      label: 'The flag symbol beside “BC”',
      note: '“BC” in bold sans serif beside the flag symbol, “Environment” tightly set below, printed in ' +
        'cream on a green band running diagonally across a cover photograph: the flag years’ way of naming ' +
        'a ministry, as BC Parks’ and BC Lands’ badges name theirs.',
      applicability: {
        kind: 'unknown',
        years: 'undated',
        note: 'Known from one scan of an undated cover, whose title is not in the picture. The Ministry of ' +
          'Environment of 1988–1991 is the ministry of that name in the flag years, so it is placed there; ' +
          'whether the name and mark carried on under Environment, Lands and Parks from 1991 is not established.'
      },
      sources: [{ title: 'An undated printed cover with the BC Environment band, supplied as a scan; its title and date are not in the picture', print: true }]
    }
  ],
  'tourism-recreation-culture': [
    {
      id: 'trc-flag-stripes',
      status: 'held',
      years: '1986–1988',
      label: 'The flag with long stripes, Hon. Bill Reid, Minister',
      note: 'The flag symbol with its stripes drawn out to the left as three long bands, “Tourism” above ' +
        'them and “Recreation and Culture” below in italic serif, and the minister’s name, in one ' +
        'blue-violet ink. The flag’s stripes are the Super, Natural sign’s.',
      applicability: {
        kind: 'dated_specimen',
        years: '1986–1988',
        note: 'It names its minister: Bill Reid was Minister of Tourism, Recreation and Culture from ' +
          '6 November 1986 to 6 July 1988, the whole life of the ministry of that name.'
      },
      sources: [{ title: 'The ministry’s logo with “HON. BILL REID, MINISTER”, supplied as a screenshot; the document it was taken from is not recorded', print: true }]
    }
  ],
  superhost: [
    {
      id: 'superhost-expect-the-most',
      status: 'held',
      years: '1986',
      label: '“Expect the most”: the star spray over the flag',
      note: 'A spray of stars bursting up out of the flag symbol, “Expect the most” in brush script across ' +
        'the foot of the flag, and “SUPERHOST” below in a serif with an enlarged S and H. The flag is the ' +
        'one on the Super, Natural sign.',
      applicability: {
        kind: 'dated_specimen',
        years: '1986',
        note: 'The advertisement is credited to Claude Richmond as “Minister of Tourism/Expo 86”. He held the ' +
          'office from August 1982 to August 1986. The package cites a printing in the Squamish Times of ' +
          '29 April 1986. When the program and its mark began is not established.'
      },
      sources: [
        { title: 'A SuperHost newspaper advertisement credited to Claude Richmond, Minister of Tourism/Expo 86, supplied as a screenshot; cited as the Squamish Times, 29 April 1986, page 19', print: true },
        { title: 'CIPO record 0904301, SuperHost & Design', url: 'https://ised-isde.canada.ca/cipo/trademark-search/0904301?lang=eng' }
      ]
    }
  ],
  'bc-parks': [
    {
      id: 'parks-spirals',
      status: 'held',
      years: '1971–1973',
      label: 'The Parks Branch’s spirals',
      note: 'Two spirals on stems in a rounded square: the Provincial Parks Branch’s symbol in the Department ' +
        'of Recreation and Conservation’s family of five, which has its own collection.',
      applicability: { kind: 'dated_specimen', years: '1971–1973', note: DRC_SQUARES },
      sources: [
        DRC_REPORT(1971, DRC_1971, 64, 'Provincial Parks Branch divider'),
        DRC_REPORT(1973, DRC_1973, 78, 'Parks Branch divider')
      ]
    },
    {
      id: 'parks-shield',
      status: 'held',
      years: '1973',
      label: 'The dogwood shield',
      note: 'A dogwood over the province in a shield, PARKS above and BRITISH COLUMBIA below, on the Parks ' +
        'Branch’s organization chart, while the spirals stayed on the branch’s divider in the same report.',
      applicability: {
        kind: 'dated_specimen',
        years: '1973',
        note: 'Printed in the annual report for 1973. The report also mentions a logo proposal for the branch ' +
          '(PDF page 106) without showing it, so the shield is not assumed to be that proposal. What the ' +
          'branch used between 1973 and the flag badge has not been found.'
      },
      sources: [DRC_REPORT(1973, DRC_1973, 80, 'Parks Branch organization chart')]
    },
    {
      id: 'parks-badge',
      status: 'held',
      years: 'by 2002',
      label: 'The flag badge',
      note: 'The flag symbol in a rounded frame, with “BC” and “Parks” set alike, on the Province’s park ' +
        'brochures beside the park’s name, with the arms and the ministry at the foot. Its sites of the ' +
        'time used plain type rather than the badge.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2002',
        note: 'Seen on brochures printed in 2002. Its start in the flag years of the 1980s is inferred from ' +
          'the identity it belongs to, not found; BC Archives’ BC Parks master files, which hold its ' +
          'logos and badges, are where to date it.'
      },
      sources: [
        source('Alice Lake Provincial Park brochure (03/2002)', wayback('20030625043855', 'http://wlapwww.gov.bc.ca:80/bcparks/explore/parkpgs/alice_lk/alicelk_brochure.pdf'), 'cover'),
        source('BC Archives, GR-3888, BC Parks in-house materials master files', 'https://search-bcarchives.royalbcmuseum.bc.ca/bc-parks-in-house-materials-master-files',
          '“logos, badges, stickers”, 1937–2008')
      ]
    },
    {
      id: 'parks-shaded-banner',
      status: 'held',
      years: '2005–2007',
      label: '“BCParks” beside the shaded sun',
      note: 'The shaded sun and mountains, then “BCParks” set solid in white serif, on the ministry’s web ' +
        'banner, without the Best Place on Earth line.',
      applicability: { kind: 'first_observation', years: '2005–2007', note: 'Seen on its site from November 2005 to February 2007.' },
      seenAt: [wayback('20070208041812im_', 'http://www.env.gov.bc.ca/bcparks/images/images_ban/bn_enviro_esd_2005.jpg')],
      sources: [source('BC Parks, 10 Nov 2005 (Wayback Machine)', wayback('20051110020339', 'http://wlapwww.gov.bc.ca/bcparks/index.htm'))]
    },
    {
      id: 'parks-best-place',
      status: 'held',
      years: '2010–2016',
      label: 'Beside the Best Place on Earth mark',
      note: 'The shaded-sun BC mark with its tagline, a thin gold rule, and “BCParks” in dark blue serif: ' +
        'the arrangement of WorkBC’s and WelcomeBC’s marks.',
      applicability: {
        kind: 'first_observation',
        years: '2010–2016',
        note: 'Seen on its site from January 2010 to 22 November 2016, a mark that outlived the tagline’s ' +
          'retirement from government use in 2011.'
      },
      seenAt: [wayback('20100108165242im_', 'http://www.env.gov.bc.ca/bcparks/_bcparks_templates/images/logo-bcparks.gif')],
      sources: [source('BC Parks, 8 Jan 2010 (Wayback Machine)', wayback('20100108165242', 'http://www.env.gov.bc.ca/bcparks/'))]
    },
    {
      id: 'parks-flat-text',
      status: 'none',
      years: '2016–2023',
      label: 'The flat BC mark, and its name in type',
      note: 'The Province’s flat-sun mark reversed in white, with “BC Parks” as a separate line of type ' +
        'beside it rather than a lockup of its own.',
      applicability: {
        kind: 'first_observation',
        years: '2016–2023',
        note: 'Its site changed between 22 November and 2 December 2016, and again at the start of 2023.'
      },
      sources: [source('BC Parks, 2 Dec 2016 (Wayback Machine)', wayback('20161202140303', 'http://www.env.gov.bc.ca/bcparks/'))]
    },
    {
      id: 'parks-current',
      status: 'held',
      years: '2023–present',
      label: 'The BC Parks logo',
      note: 'One lockup: the flat sun and mountains with “British Columbia”, a gold upright bar, and “BC ' +
        'Parks” in serif, with a stacked version beside it. Its colours have shifted between versions of ' +
        'the file.',
      applicability: { kind: 'first_observation', years: '2023–present', note: 'On bcparks.ca from 2 February 2023; not there on 28 January.' },
      seenAt: [
        'https://bcparks.ca/static/BCParks_Primary_Reversed-cropped-0080416cb5f347c8e7c33f32739f17ca.svg',
        'https://bcparks.ca/static/BCParks_Primary_Reversed_Vertical-9873b7442479cf33ebc73121675114fa.svg'
      ],
      sources: [
        source('bcparks.ca, 2 Feb 2023 (Wayback Machine)', wayback('20230202082950', 'https://bcparks.ca/')),
        source('bcparks.ca', 'https://bcparks.ca/')
      ]
    }
  ],

  bcts: [
    {
      id: 'bcts-banner',
      status: 'held',
      years: '2003–2004',
      label: 'From program to identity',
      note: 'BC Timber Sales grew out of the Small Business Forest Enterprises Program and became fully operational on 1 April 2003. ' +
        'Its May website carried white lettering on a green photographic banner. A March 2004 Invermere report paired the Forest Service oval with the name on three lines. ' +
        'Both covers of the 2004 BCTS brochure paired the oval with large green BCTS initials and a dark serif subtitle. The provincial coat-of-arms wordmark appeared separately.',
      applicability: {
        kind: 'dated_specimen',
        years: 'by 2004',
        note: 'The library dates the brochure to 2004. The original vector artwork was recovered from 75 painted paths on its back cover. The designer and introduction date are unrecorded.'
      },
      sources: [
        BCTS_BROCHURE,
        INVERMERE_2004,
        source('BC Timber Sales website, 11 May 2003', wayback('20030511171328', 'http://www.for.gov.bc.ca/bcts/')),
        source('Forests Statutes Amendment Act, 2003, c. 32', 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/901290379'),
        source('B.C. Regulations Bulletin No. 21', 'https://www.bclaws.gov.bc.ca/civix/document/id/regulationbulletin/regulationbulletin/2003bull21', 'June 2003 commencement orders, including B.C. Reg. 242/2003'),
        source('B.C. Reg. 243/2003', 'https://www.bclaws.gov.bc.ca/civix/document/id/lc/bcgaz2/v46n13_243-2003', '20 June 2003, establishment of the timber sales business areas'),
        source('Arrow Timber Supply Area, 2003/04 data package', 'https://data.nrs.gov.bc.ca/TSR_Historical/TSA/Arrow_01/TSR_2005/Data_Package/Arrow_TSA_20032004_Data_Pack_v3.4.pdf', 'BCTS participated in collaborative timber supply review. The chief forester retained the allowable-cut decision.'),
        source('Forests Statutes Amendment Act (No. 2), Bill 44', 'https://www.bclaws.gov.bc.ca/civix/document/id/lc/billsprevious/4th37th%3Agov44-3', 'The proposed joint analysis duties were separate from the June legislation establishing business areas.'),
        source('Ministry of Forests annual report, 2004/05', 'https://www.bcbudget.gov.bc.ca/annual_reports/2004_2005/for/Ministry_Role_and_Services.htm', 'The ministry retained forest health responsibilities and deferred mandatory timber supply analysis.'),
        source('Forest Act, Table of Legislative Changes', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/e4tlc96157', 'The table through 17 November 2026 lists sections 10.1–10.5 under changes not in force.')
      ]
    },
    {
      id: 'bcts-earlier',
      status: 'held',
      years: '2005–2017',
      label: 'The wordmark on its own',
      note: '“BCTS” in green over “BC Timber Sales” in a slab serif, with no BC mark beside it. On its site ' +
        'it was paired with a round Forest Service tree badge.',
      applicability: {
        kind: 'first_observation',
        years: '2005–2017',
        note: 'On its site from May 2005 until the site moved into gov.bc.ca after November 2017.'
      },
      seenAt: [wayback('20070105182942im_', 'http://www.for.gov.bc.ca/bcts/images/bctslogo_right.gif')],
      sources: [
        source('BC Timber Sales, 12 May 2005 (Wayback Machine)', wayback('20050512075023', 'http://www.for.gov.bc.ca/bcts/')),
        source('BC Timber Sales, 23 Nov 2017 (Wayback Machine)', wayback('20171123201642', 'https://www.for.gov.bc.ca/bcts/'))
      ]
    },
    {
      id: 'bcts-oval-crest',
      status: 'sought',
      years: '2017–2022',
      label: 'Beside the oval crest',
      note: `${OVAL_CREST_NOTE}, then “BCTS” in a heavy green sans over “BC Timber Sales”: a sans redrawing ` +
        'of the wordmark, on the covers of its business plans.',
      applicability: {
        kind: 'first_observation',
        years: '2017–2022',
        note: 'On its plans for 2017/18 to 2021/22; the plan of 2016/17 carries only the Province’s mark.'
      },
      seenAt: ['https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bp-201718-201920.pdf'],
      sources: [
        source('BC Timber Sales business plan 2017/18–2019/20', 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bp-201718-201920.pdf', 'cover'),
        source('BC Timber Sales business plan 2021/22–2023/24', 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bcts-business-plan_2021-22-to-2023-24.pdf', 'cover')
      ]
    },
    {
      id: 'bcts-current',
      status: 'held',
      years: 'by 2023–present',
      label: 'Beside the BC mark',
      note: 'The initials over the name in a sans, beside the BC mark with a grey divider.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2023–present',
        note: 'On its business plan of August 2023 and its reports since.'
      },
      sources: [
        source('BC Timber Sales business plan 2023/24–2025/26', 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bcts_business_plan_2023-2024_to_2025-2026_final.pdf', 'cover')
      ]
    }
  ],

  // ICBC's eras are the package's evidence groups, and like it they do not claim to be exclusive:
  // a filing, a use claimed in one and a dated cover answer different questions, and the early
  // arrangements may have overlapped. No adoption or retirement date is known for any of them.
  icbc: [
    {
      id: 'icbc-1974',
      status: 'held',
      years: '1974',
      label: 'The registry emblem',
      note: 'An early vertical emblem: a half-disc facing left in a tall frame, under a separate upper ' +
        'component of paired curved shapes. Known from the drawing in its trademark record, which is ' +
        'hatched for colour without saying which colours; it is drawn here as outlines for that reason.',
      applicability: {
        kind: 'first_observation',
        years: 'from 1974',
        note: 'Its trademark record claims use from 1 March 1974, and was filed on 6 May. The corporation ' +
          'was established in 1973, but no example from that year has been found. The record was cancelled ' +
          'in 2023, which says nothing about when the emblem stopped being used.'
      },
      seenAt: [cipoImage('374886')],
      sources: [ICBC_SOURCES.S10, ICBC_SOURCES.S1]
    },
    {
      id: 'icbc-half-disc',
      status: 'held',
      years: 'by 1989',
      label: 'The half-disc and the name',
      note: 'A solid half-disc beside “ICBC”, and beside the full name on three lines. The half-disc ' +
        'arrangement is in an official-mark record; the full name is known only from a picture supplied ' +
        'to the research, filed under 1989. How either relates to the 1974 emblem is not known.',
      applicability: {
        kind: 'first_observation',
        years: 'by 1989',
        note: 'The half-disc arrangement was filed as an official mark on 12 January 1989 and advertised on ' +
          '17 May. A filing is not a launch, and the full-name version is not dated by it.'
      },
      seenAt: [cipoImage('903609')],
      sources: [ICBC_SOURCES.S2]
    },
    {
      id: 'icbc-serif-road',
      status: 'held',
      years: 'about 1992',
      label: 'The road badge, in a serif',
      note: 'The square badge with a road curving through it, and “ICBC” reversed out in a narrow serif: ' +
        'the start of the road family every later mark belongs to.',
      applicability: {
        kind: 'first_observation',
        years: 'about 1992',
        note: 'On the back cover of the 1992 annual report, printed in February 1993 by its print code; a ' +
          'later record of the road badge claims use from March 1992. Together they date the road family, ' +
          'not this serif drawing.'
      },
      sources: [ICBC_SOURCES.S11, ICBC_SOURCES.S3]
    },
    {
      id: 'icbc-square-sans',
      status: 'held',
      years: 'by 1998',
      label: 'The square badge, in a heavier sans',
      note: 'The same square-cornered badge, with “ICBC” in a heavy sans. The 1999 annual report prints it as ' +
        'vector artwork. The serif-to-sans change has not been dated, nor shown to have happened everywhere at once.',
      applicability: {
        kind: 'first_observation',
        years: 'by 1998',
        note: 'On ICBC’s Traffic Collision Statistics for 1998, beside the word RoadSense, and on the back cover ' +
          'of the 1999 annual report. These are the reports’ years, not the design’s first use. It is also ' +
          'on the covers of the service plans of January 2007 and January 2008, and in a trademark ' +
          'filed in November 2006. The supplied file was filed under 2005, which nothing independent confirms.'
      },
      seenAt: [cipoImage('1326195')],
      sources: [
        source('ICBC, Traffic Collision Statistics 1998, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/271875'),
        source('ICBC, 1999 annual report, PDF page 51', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/275213'),
        ICBC_SOURCES.S12, ICBC_SOURCES.S13, ICBC_SOURCES.S3
      ]
    },
    {
      id: 'icbc-rounded',
      status: 'held',
      years: '2008–present',
      label: 'The rounded badge',
      note: 'Three corners rounded, and the badge in blue with the lettering and road reversed out in ' +
        'white. The same drawing is on icbc.com today in orange, a colour variant rather than a new ' +
        'mark: why, and for how long, is not known.',
      applicability: {
        kind: 'estimated_era',
        years: '2008–present',
        note: 'A rollout in 2008 is inferred: the rounded drawing was filed on 21 January 2008, the blue ' +
          'version claims use from that month, and the service plan of January 2008 still has the square ' +
          'badge where January 2009’s has this one. It is on the report of August 2026.'
      },
      seenAt: [cipoImage('1379948'), cipoImage('1561227')],
      sources: [ICBC_SOURCES.S4, ICBC_SOURCES.S5, ICBC_SOURCES.S13, ICBC_SOURCES.S14, ICBC_SOURCES.S6, ICBC_SOURCES.S9]
    }
  ],

  bclc: [
    {
      id: 'bclc-legacy',
      status: 'held',
      years: 'by 2007–2008',
      label: 'The sun and waves',
      note: 'A sun rising over waves, beside “British Columbia Lottery Corporation” in a heavy italic. ' +
        'The financial statements for March 2008 print it in yellow, red and navy.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2007–2008',
        note: 'On the 2006/07 annual report, the service plan of early 2008 and the financial statements for ' +
          '31 March 2008. BCLC has operated since 1985, but that does not date this mark.'
      },
      sources: [BCLC_SOURCES.S1, BCLC_SOURCES.S2,
        source('BCLC, financial statements for the year ended March 31, 2008, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/274866')]
    },
    {
      id: 'bclc-2008',
      status: 'held',
      years: '2008–by 2022',
      label: 'Lowercase, in red, orange and green',
      note: 'The corporation’s initials in lowercase, with a dot of colour inside the b and each c, launched ' +
        'with the tagline “playing it right”. New stationery replaced the old only as stock ran out. ' +
        'Original colour and white vectors from the 2009 service plan update and 2010/11 annual report ' +
        'show the older palette, with and without the tagline.',
      applicability: {
        kind: 'sighting',
        years: '2008–by 2022',
        note: 'The new identity was reported on 13 August 2008, and is on the next year’s service plan. ' +
          'The older palette is still on a report of 2022, which is not an end date.'
      },
      sources: [BCLC_SOURCES.S3, BCLC_SOURCES.S4, BCLC_SOURCES.S9, BCLC_SOURCES.S6, BCLC_SOURCES.S7, BCLC_SOURCES.S10, BCLC_SOURCES.S11]
    },
    {
      id: 'bclc-contemporary',
      status: 'held',
      years: 'by 2025/26–present',
      label: 'Purple, coral and yellow',
      note: 'The same lowercase letters, darker, with the dots in purple, coral and yellow. When the colours ' +
        'changed has not been found; it is a new palette, not a new drawing.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2025/26',
        note: 'On page 1 of a community impact report for 2025/26. The report’s year is not a launch date.'
      },
      sources: [BCLC_SOURCES.S8]
    }
  ],

  // Two symbol families — the dogwood, then the wave — with the dogwood split where the package
  // splits it: a dated 1963 example, and the drawing the 2003 announcement retired.
  'bc-ferries': [
    {
      id: 'bcf-toll-authority',
      status: 'held',
      years: '1960–1964',
      label: 'The Toll Authority wordmark',
      note: 'The ferry system’s first name, “British Columbia Toll Authority Ferry System”, set in capitals: ' +
        'across one line with “Toll Authority” stacked small in the middle, or in three lines. The service ' +
        'was run by the Toll Highways and Bridges Authority, a Crown corporation, which gave it the name.',
      applicability: {
        kind: 'estimated_era',
        years: '1960–1964',
        note: 'The name is the ferry system’s from its start in summer 1960, and its 1963 brochure carries it. ' +
          'On 1 April 1964 the authority became the British Columbia Ferry Authority. The wordmarks themselves ' +
          'are not dated, and when each went out of use is not recorded.'
      },
      sources: [BCF_SOURCES.S4, BCF_SOURCES.S2, BCF_SOURCES.S5]
    },
    {
      id: 'bcf-early-dogwood',
      status: 'held',
      years: '1960s',
      label: 'The early dogwood',
      note: 'A white dogwood with a yellow centre, its petals outlined in black, on a green waving flag, ' +
        'as the ferry system’s 1963 brochure draws it. One illustration does not say what every drawing of ' +
        'the time looked like.',
      applicability: {
        kind: 'first_observation',
        years: 'by 1963',
        note: 'On the cover of the 1963 season brochure. The dogwood itself goes back to 1960: the 2003 ' +
          'announcement retires it after 43 years.'
      },
      seenAt: ['https://explorenorth.com/bc/images/bc_ferries-1963a.jpg'],
      sources: [BCF_SOURCES.S2, BCF_SOURCES.S1]
    },
    {
      id: 'bcf-geometric-dogwood',
      status: 'held',
      years: 'about 1978–2003',
      label: 'The geometric dogwood',
      note: 'The flower redrawn in flat geometric petals, white on a green flag, beside “BC FERRIES” in a ' +
        'heavy squared capital. Retired with the dogwood on 2 April 2003.',
      applicability: {
        kind: 'estimated_era',
        years: 'about 1978–2003',
        note: 'The 2003 announcement says the outgoing logo had not changed in 25 years, which points to ' +
          'about 1978; no record of its introduction has been found, nor whether the flower and the lettering ' +
          'changed together. Its retirement is documented.'
      },
      sources: [BCF_SOURCES.S1]
    },
    {
      id: 'bcf-wave',
      status: 'held',
      years: '2003–present',
      label: 'The wave',
      note: 'A stylised wave running into “BCFerries” in a slanted sans, in blue, introduced with BC Ferry ' +
        'Services Inc., the company that took over from the Crown corporation, and phased onto the fleet ' +
        'over the following year.',
      applicability: BC_FERRIES_WAVE_ADOPTION,
      sources: [BCF_SOURCES.S1, BCF_SOURCES.S3]
    }
  ],

  // The board's own history dates two redesigns, 1968 and 1983; a name change (1974) and an
  // operating name (2005) are kept apart from them. Its 2017 annual report says it used the coat of
  // arms before 1968. No picture from those years has been found, so no era stands for it.
  worksafebc: [
    {
      id: 'wcb-1968',
      status: 'held',
      years: '1968–1983',
      label: 'The protective hands',
      note: 'Two hands closed round a worker, with the Workmen’s Compensation Board’s name. Only small ' +
        'pictures of it have been found, in two WorkSafeBC reports of 2017, so it is not redrawn. Better artwork is still wanted.',
      applicability: {
        kind: 'reported',
        years: '1968–1983',
        note: 'The board’s own history dates the design to 1968 and the next one to 1983; when this one ' +
          'actually went out of use, or whether the two overlapped, is not recorded. A photograph shows it on ' +
          'a calendar for January 1969.'
      },
      sources: [WCB_SOURCES.S2, WCB_SOURCES.S10, WCB_SOURCES.S11]
    },
    {
      id: 'wcb-1983',
      status: 'held',
      years: 'from 1983',
      label: 'The province and the worker',
      note: 'The outline of British Columbia with the coast’s islands, shaped into a hand sheltering a ' +
        'worker’s head, beside the Workers’ Compensation Board’s name. The board, renamed from ' +
        '“Workmen’s” in 1974, added the province to its mark in 1983.',
      applicability: {
        kind: 'reported',
        years: 'from 1983',
        note: 'The board’s history dates the redesign to 1983. The vectors here are from its annual reports of ' +
          '1997, 1998 and 1999 and a program report of 2001. When it was retired is not known, ' +
          'and 2005 is not taken as its end. The redraw came from undated specimens, before these were found.'
      },
      seenAt: ['https://seeklogo.com/vector-logo/153800/workers-compensation-board'],
      sources: [WCB_SOURCES.S2, WCB_SOURCES.S12, WCB_SOURCES.S13, WCB_SOURCES.S14, WCB_SOURCES.S15, WCB_SOURCES.S5, WCB_SOURCES.S6]
    },
    {
      id: 'worksafe-2003',
      status: 'held',
      years: 'by 1996',
      label: 'The distressed WorkSafe wordmark',
      note: 'A distressed italic serif “WorkSafe” in white on a dark block, above the board’s full name. ' +
        'The original outlined artwork comes from the 2003 annual report. The 1996 report’s cover has the ' +
        'wordmark above the 1983 logo, so the two were used together.',
      applicability: {
        kind: 'first_observation',
        years: 'by 1996',
        note: 'The sources disagree on when it began. It is on the cover of the 1996 annual report, but the ' +
          'board’s 2017 annual report says it started using the name WorkSafe in 1998. Neither gives a day. ' +
          'The 2003 report’s PDF was created in April 2004.'
      },
      seenAt: ['https://www.worksafebc.com/~/media/335158F1D70F4FE68BE299D5CFEDA0B7.ashx'],
      sources: [WCB_SOURCES.S16, WCB_SOURCES.S10, WCB_SOURCES.S7]
    },
    {
      id: 'worksafebc-orange',
      status: 'held',
      years: '2004 and 2024 annual reports',
      label: 'WorkSafeBC, in black and orange',
      note: '“Work” in white on black, with “Safe” in black and “BC” in white on orange. The 2004 annual ' +
        'report carries “Working to make a difference”; the 2024 report has no tagline. Both are the ' +
        'reports’ original vectors. The board took WorkSafeBC as its everyday ' +
        'name in 2005 and kept its legal name; the wordmark is also seen on its official service in 2026.',
      applicability: {
        kind: 'dated_specimen',
        years: '2004 and 2024 annual reports',
        note: 'These are reporting years: the PDFs were created in September 2005 and May 2025 respectively. ' +
          'They establish dated specimens, not adoption or first use. The operating name’s 2005 date is ' +
          'recorded separately from the artwork.'
      },
      seenAt: [
        'https://www.worksafebc.com/~/media/D01B2DADAA624A8A83680C1947803D07.ashx',
        'https://www.worksafebc.com/~/media/8FBA76F2A2F54B9C92F416B87E4B26AA.ashx',
        'https://asmtclr.online.worksafebc.com/Mobile/css/images/WorkSafeBC-logo.png'
      ],
      sources: [WCB_SOURCES.S8, WCB_SOURCES.S9, WCB_SOURCES.S4, WCB_SOURCES.S3]
    }
  ],

  // The arrow, two drawings of the flag, and the loop. The later flag was seen in two arrangements whose
  // order is not known, so they share one era rather than being given a sequence the evidence does not have;
  // and neither livery change (2007, 2024) is a logo era, since BC Transit says the 2024 one kept it.
  'bc-transit': [
    {
      id: 'bct-urban-transit-authority',
      status: 'held',
      years: '1979–1982',
      label: 'The Urban Transit Authority',
      note: 'BC Transit before it took that name: the Urban Transit Authority of British Columbia, whose ' +
        'italic UTA lettering and double-arrow device appear in newspaper advertisements of 1979 and 1980. ' +
        'These are the specimens collected as found, and a later drawing of the same identity.',
      applicability: {
        kind: 'dated_specimen',
        years: '1979–1980',
        note: 'The advertisements are dated 16 September 1979 and 1 July 1980; that is when the marks were seen, ' +
          'not when they were introduced. The authority was renamed BC Transit in 1982.'
      },
      sources: [BCT_SOURCES.S7, BCT_SOURCES.S8, BCT_SOURCES.S1]
    },
    {
      id: 'bct-double-arrow',
      status: 'held',
      years: '1982–by 1985',
      label: 'The double arrow beside “BC Transit”',
      note: 'The Urban Transit Authority’s double-arrow device, now red, beside “BC Transit” in a heavy blue ' +
        'sans: the authority’s mark carried over to its new name. Seen on the roof of the red-and-white bus ' +
        'that was the poster for Gallery In Transit in Vancouver, June 1985; held as the paper model’s own ' +
        'drawing of it.',
      applicability: {
        kind: 'dated_specimen',
        years: 'June 1985',
        note: 'The poster dates a use of it, June 1985. The authority was renamed BC Transit in August 1982, ' +
          'and a red, white and blue paint scheme followed, so this arrangement is no older than that; when it ' +
          'came in is not known. The Museum of Vancouver dates handyDART pamphlets in BC Transit’s name to ' +
          '1982–1985, reasoning that BC Transit changed its logo to the flag in 1985; its record does not ' +
          'describe the mark, and its range is an estimate, not a retirement date. The authority’s graphic ' +
          'standards manual is the lead for its construction.'
      },
      sources: [BCT_SOURCES.S9, BCT_SOURCES.S1, BCT_SOURCES.S11, BCT_SOURCES.S12, BCT_SOURCES.S10]
    },
    {
      id: 'bct-striped-flag',
      status: 'held',
      years: '1991–1999/2000',
      label: 'The striped flag',
      note: 'The provincial flag, waving, drawn as black stripes beside “BC Transit” in a tight, heavy sans. ' +
        'The 1999/2000 annual report has it as vector artwork.',
      applicability: {
        kind: 'sighting',
        years: '1991–1999/2000',
        note: 'On The Buzzer of 18 January 1991, a SkyTrain report of 24 February 1992, a transit study of March ' +
          '1995 and the 1999/2000 annual report. It may be older; no source gives its introduction.'
      },
      sources: [
        source('The Buzzer, 18 January 1991, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/86517'),
        source('SkyTrain Project Report no. 217, 24 February 1992, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/212706'),
        source('Summary of Intermediate Capacity Transit System Studies, March 1995, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/291443'),
        source('BC Transit, 1999/2000 annual report, PDF page 2', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/272794')
      ]
    },
    {
      id: 'bct-flag',
      status: 'held',
      years: 'by 2001',
      label: 'The flag in colour',
      note: 'The provincial flag, waving, with the name: beside it in blue on the cover of the 2001–2004 ' +
        'performance plan, and above it in white on the covers of the 2007 and 2008 service plans. A supplied ' +
        'picture that nothing dates shows it beside the name in white on red. Both arrangements are held as ' +
        'the publications’ own vectors; whether they were in use at once is not known.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2001',
        note: 'On the Performance Plan 2001–2004 (Legislative Library), then the service plans of 2007 and ' +
          'February 2008. BC Transit took its name in 1982, which does not date the flag; the supplied picture ' +
          'was filed under “pre 2000”, which is not evidence either.'
      },
      seenAt: ['https://digitalcollections.llbc.leg.bc.ca/handle/123456789/286254', 'https://www.bcbudget.gov.bc.ca/2007/sp/pdf/agency/bctransit.pdf'],
      sources: [BCT_SOURCES.S2, BCT_SOURCES.S3, BCT_SOURCES.S1]
    },
    {
      id: 'bct-loop',
      status: 'held',
      years: 'by 2009–present',
      label: 'The loop',
      note: 'A blue-and-green loop like a road looping back on itself, beside “BCTransit” in a heavy italic, ' +
        'first with the tagline “Linking Communities, Businesses & Lifestyles”. The green bus livery of 2024 ' +
        'kept it.',
      applicability: {
        kind: 'first_observation',
        years: 'by 2009',
        note: 'On the cover of the service plan tabled on 17 February 2009; it may be older. The new bus ' +
          'exterior of 2007 does not date it, and BC Transit says the 2024 livery left the logo unchanged.'
      },
      sources: [BCT_SOURCES.S4, BCT_SOURCES.S5, BCT_SOURCES.S6]
    }
  ]
}
