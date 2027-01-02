// Printed numbers and scan identifiers diverge twice in the BrandKit manual.
const roads = 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/'
const source = (label, href) => ({ label, href })
const guide = (page, label) => source('Sign Manual · ' + label, '?view=guides&guide=sign&page=' + page)
const form = (label, path) => source(label + ' · order form with artwork (Word)', roads + path + '.docx')
export const sources = {
  vernon: source('BC Gazette · Vernon Forest District, p. 132, telephone and area', 'https://www.bclaws.gov.bc.ca/civix/document/id/bcgaz1/hbcgaz1/1544308807#page=22'),
  glen: source('Glen Lake · comparison photograph on p. 25', 'https://www.bctwa.org/May%2014%2C%202018%20Peachland%20Backgrounder.pdf#page=25'),
  districtRule: source('Okanagan Shuswap district · Gorge seasonal restriction', 'https://www2.gov.bc.ca/gov/content/industry/natural-resource-use/resource-roads/local-road-safety-information/okanagan-shuswap-road-safety-information'),
  engineering: source('Engineering Manual · chapter 1, pp. 1-22 to 1-24, third-party copy', 'https://www.scribd.com/document/217327090/Forest-Eng-Manual-Bc-2013'),
  successor: source('BC Laws · B.C. Reg. 70/2004', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/70_2004'),
  rangeStart: source('BC Gazette · Order in Council 450, s. 32', 'https://www.bclaws.gov.bc.ca/civix/document/id/bcgaz1/bcgaz1/1239275869'),
  rangeEnd: source('BC Gazette · Order in Council 652, s. 31', 'https://www.bclaws.gov.bc.ca/civix/document/id/bcgaz1/bcgaz1/1335172506'),
  harrisonPhoto: source('Francis Bailey · Shovel approach at Harrison East, Backroad Status', 'https://backroadstatus.com/road/ften-1169736#bulletin-b9de2492-d1af-471a-8f5f-e005a693f6e6'),
  harrisonDetail: source('Harrison East · photograph at 70 km', 'https://static.backroadstatus.com/prod/images/735cc45903171be0c663fd122df04adb4b4eac4a.jpg'),
  sop: source('Ministry of Forests · SOP-07, sign installation and maintenance', roads + 'engineering-manual/sop-07_-_sign_installation_and_maintenance.pdf'),
  field: source('BC Emergency Health Services · field guide, p. 25', 'https://umbraco.bcas.ca/media/1929/high-risk-hazards-field-support-guide.pdf#page=28'),
  tenure: source('BC Data Catalogue · forest road sections (GeoJSON)', 'https://openmaps.gov.bc.ca/geo/pub/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=pub:WHSE_FOREST_TENURE.FTEN_ROAD_SECTION_LINES_SVW&outputFormat=application/json&propertyName=MAP_LABEL,ROAD_SECTION_NAME,LOCATION,OBJECTID&CQL_FILTER=OBJECTID%20IN%20(760295,1194965,1169736,1421411,1200133,1176321)'),
  warning: guide('S06', 'p. 4, horizontal warning, fig. 6'),
  grid: guide('S07', 'p. 5, proportional grid'),
  type: guide('S08', 'pp. 6–7, Helvetica'),
  ranger: guide('S12', 'p. 10, primary identification'),
  rangerChart: guide('S13', 'p. 11, Ranger Station'),
  bull: guide('S16', 'p. 14, information signs'),
  bullChart: guide('S18', 'p. 15, Bull River'),
  control: guide('S24', 'p. 21, control signs'),
  build: guide('S25', 'p. 22, panel construction'),
  mount: guide('S26', 'p. 23, installation'),
  paint: guide('S27', 'p. 24, paint specifications'),
  policy: source('Provincial policy memo · gradual transition', '?view=guides&guide=policy-1982&page=D82-01'),
  law: source('BC Laws · archived Forest Service Road Use Regulation, B.C. Reg. 173/95', 'https://www.bclaws.gov.bc.ca/civix/document/id/defunctreg/defunctreg/173_95'),
  districts: source('Forest region and district boundaries · Appendix 3', 'https://www2.gov.bc.ca/assets/gov/environment/natural-resource-policy-legislation/accounts-measures-for-managing-identified-wildlife/accounts_and_measures_southern_interior_forest_region.pdf#page=531'),
  ministries: source('Royal BC Museum · ministry history diagram', 'https://www.royalbcmuseum.bc.ca/assets/bc_government_ministry_history_diagram.pdf'),
  study: source('Evans and Bradley · FPInnovations radio study, pp. 1, 11–13', roads + 'fpi_radio_comm_protocol_final_report_8may_version.pdf'),
  sea: source('Province · Sea to Sky conversion', 'https://archive.news.gov.bc.ca/releases/news_releases_2013-2017/2014FLNR0161-001148.htm'),
  ok: source('Province · Okanagan Shuswap conversion', 'https://news.gov.bc.ca/releases/2015FLNR0053-000497'),
  chilliwack: source('Province · Chilliwack conversion', 'https://news.gov.bc.ca/releases/2015FLNR0318-001819'),
  seaMap: source('Sea to Sky · radio protocols map', roads + 'local-road-safety-information/sea-to-sky/seatosky_radio_communication_protocols_for_fsrs.pdf'),
  okMap: source('Okanagan Shuswap · radio zone map and road list', roads + 'channel-maps/ok_resource_road_channest_no_freq.pdf'),
  chilliwackMap: source('Chilliwack · channel map, Harrison East Mainline', roads + 'channel-maps/dck_resource_roads_radio_channels_map_-_january2018.pdf'),
  managedPhoto: source('Xaxli’p Community Forest · history and photograph', 'https://www.xaxlipcommunityforest.ca/history'),
  putnamPhoto: source('onX Offroad · Wilson Creek gallery, Putnam Creek sign', 'https://www.onxmaps.com/offroad/trails/ca/british-columbia/wilson-creek'),
  oldHarrison: source('iHikeBC · Harrison East, photograph 9', 'https://www.ihikebc.com/trips/2011/trip049-01HarrisonEastFSR.htm'),
  gorgePhoto: source('Gorge Ski Touring Association · entrance photograph', 'https://www.gorgeskitouringassoc.ca/tour.html'),
  gorgeRule: source('Gorge Ski Touring Association · archived radio notice', 'https://www.gorgeskitouringassoc.ca/latest-news/archives/10-2023'),
  forms: source('Province · Sign standards and order forms', 'https://www2.gov.bc.ca/gov/content/industry/natural-resource-use/resource-roads/engineering-standards-guidelines/forest-service-road-signs'),
  catalog: source('Province · Catalogue of Forest Service Road Signs, pp. 40–46', roads + 'engineering-manual/catalog_of_forest_service_road_signs.pdf#page=41'),
  aluminum: form('Fi-008-1', 'aluminum-fi-008-1'),
  plywood: form('Fi-008-2', 'plywood-fi-008-2'),
  entry: form('Fi-008-3', 'rdentrytype1-fi-008-3aa'),
  procedure: form('Fi-008-4', 'rdentrytype2-fi-008-4bb'),
  small: form('Fi-008-13', 'fsr-signs/radiochantabtype2-fi-008-13'),
  long: form('Fi-008-13b', 'radiochantype2-fi-008-13ba'),
  tab: form('Fi-008-13c', 'radiochantype2-fi-008-13c'),
  km: form('Fi-008-9', 'fsr-signs/kmbdtype1-fi-008-9'),
  maintenance: form('Fw-055', 'fsr-signs/fsr-user-warning-fw-055')
}

export const families = {
  vip: 'Provincial Visual Identity Program',
  local: 'Legacy forestry roads',
  range: 'Forests and Range',
  radio: 'Standardized resource roads',
  district: 'District notices and changes'
}

// Compare by purpose. Matching widths or similar names do not imply interchangeable designs.
export const standards = [
  ['aluminum', 'Road name', 'Fi-008-1', '1200 × 600 · aluminum', 'F-001-1', '1200 × 600'],
  ['plywood', 'Road name', 'Fi-008-2', '1200 × 600 · plywood', 'F-001-2', '1200 × 600'],
  ['entry', 'Combined entry', 'Fi-008-3', '1200 × 1200 · aluminum', 'F-002', '1200 × 1200'],
  ['procedure', 'Radio procedures', 'Fi-008-4', '1200 × 600 · aluminum', 'F-006', '1200 × 600'],
  ['small', 'Channel plate', 'Fi-008-13', '450 × 300 · aluminum', 'F-005-3', '450 × 300'],
  ['long', 'Channel overlay', 'Fi-008-13b', '1130 × 238 · aluminum', 'No exact match', 'Borderless overlay'],
  ['tab', 'Long channel tab', 'Fi-008-13c', '1200 × 300 · aluminum¹', 'F-005-1 / 2', '1200 × 300 · aluminum / plywood'],
  ['maintenance', 'Road maintenance', 'Fw-055-1 / 2', '1220 × 610 to 2440 × 1220', 'F-020-1 / 2', '1200 × 600']
]

export const history = [
  ['1977-09', 'The Sign Manual sets lettering and dividers on a common grid.', 'bullChart', 'managed-forest'],
  ['1982-09-27', 'A gradual transition allows earlier crests to stay in use.', 'policy', 'putnam-creek'],
  ['1995', 'The road use regulation covers posted frequencies and traffic controls.', 'law', 'putnam-creek'],
  ['1996', 'A district notice gives the number on the Putnam sign, 558-1700.', 'vernon', 'putnam-creek'],
  ['2003-04-01', 'A map places Vernon in Okanagan Shuswap Forest District.', 'districts', 'putnam-creek'],
  ['2004', 'A new Forest Service Road Use Regulation succeeds B.C. Reg. 173/95.', 'successor'],
  ['2005-06-16', 'The ministry takes the name Forests and Range.', 'rangeStart', 'soo-river'],
  ['2006', 'A provincial working group begins developing common radio procedures.', 'study'],
  ['2008', 'Field trials begin in the Strait of Georgia and southern Peace.', 'study'],
  ['2009-12', 'The Province adopts calling procedures with room for local variations.', 'study'],
  ['2010-07', 'The new sign standard applies as boards are installed or replaced.', 'study', 'soo-river'],
  ['2010-10-25', 'The ministry becomes Forests, Mines and Lands.', 'rangeEnd'],
  ['2011-07-19', 'At kilometre zero, Harrison East still has a company radio sign.', 'oldHarrison', 'harrison-zero'],
  ['2013', 'The Engineering Manual illustrates the separate and combined Fi-008 road entry options.', 'engineering', 'mabel-lake'],
  ['2013-03', 'FPInnovations reviews the pilots, the timing of the two standards and the risks of changing systems.', 'study'],
  ['2014-08-23', 'Sea to Sky begins switching to the resource road channels.', 'sea', 'soo-river'],
  ['2015-05-04', 'The Okanagan Shuswap conversion begins.', 'ok', 'mabel-lake'],
  ['2015-11-16', 'Chilliwack begins conversion.', 'chilliwack', 'harrison-east'],
  ['2018-01-15', 'The 70 km notice gives this start date for RR-18 at Harrison East.', 'harrisonPhoto', 'harrison-east'],
  ['2023-10-31', 'The Gorge association records a seasonal two-way radio requirement, from 31 October to 1 May.', 'gorgeRule', 'gorge'],
  ['2026-01-07', 'The earlier catalogue lists Fi-008 variants, including a plywood 13c.', 'forms'],
  ['2026-01-08', 'SOP-07 covers siting, hardware, inspection and photographic records for forest road signs.', 'sop'],
  ['2026-01-22', 'F numbers appear in the revised forest road catalogue.', 'catalog']
]
