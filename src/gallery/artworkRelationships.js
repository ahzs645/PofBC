import { UNSETTLED_LOGOS } from './logoFamilies.js'
import { movedGalleryPlace } from './movedGalleryPlaces.js'

// A family describes a particular drawing or comparison. It never merges
// entries, publication dates or file attributions across owners.
const group = (part, logos, labels, sources = []) => ({
  part, sources, members: Object.entries(labels).map(([mark, value]) => {
    const [title, collection = logos] = Array.isArray(value) ? value : [value]
    return { title, to: { view: 'gallery', logos: collection, mark } }
  }),
})

export const artworkFamilies = [
  group('Geological Survey map and bands', 'collected-sub-british-columbia-geological-survey', {
    'bcgs-survey-seal': 'Rock picks · compare the 1999 and 2017 seals',
    'bcgs-centennial-1995': '100 years · black impression and hatched map',
    'bcgs-anniversary-2020': '125 years · poster',
    'bcgs-founding-year-seal': 'Dease Lake map · original provincial outline',
  }),
  group('Peace River landscape and visitor lettering', 'collected-municipality-taylor', {
    'source-recovered-municipal-taylor-website-logo': 'District website · outlined landscape',
    'taylor-visitor-landscape-and-script-2015': 'Travel guide · painted landscape and white offset',
    'taylor-district-script-2015': 'Travel guide · original script outlines',
  }),
  group('Forest, water and sun', 'collected-bc-womens-institute', {
    'bcwi-wi-mark': 'Standalone “wi” · tan outline',
    'bcwi-website-header': 'Website header · green outline',
  }),
  group('Crowned winged staff · compare the ribbons', null, {
    'hocbc-crowned-emblem-2017': ['Health Officers Council · Senate letterhead', 'collected-health-officers-council-bc'],
    'bc-public-health-service-green-badge': ['Public Health Service · Monica Green’s badge', 'collected-bc-public-health-service'],
  }),
  group('Royal arms', null, {
    'source-recovered-followup-supreme-court-forms-of-address-2020': ['Supreme Court · green heading', 'collected-supreme-court'],
    'source-recovered-followup-court-of-appeal-frequently-cited-authorities-2018': ['Court of Appeal · red heading', 'collected-court-of-appeal'],
  }, [{
    relation: 'Detail of the royal arms',
    label: 'Supreme Court of British Columbia · Practice Direction 55, page 1',
    url: 'https://www.bccourts.ca/supreme_court/practice_and_procedure/practice_directions/civil/PD-55_CBA_Protocol_on_Class_Action_Proceedings.pdf#page=1',
  }]),
  group('Thunderbird', 'collected-bc-electric-historical-identity', {
    'bce-thunderbird-script-report-1952': 'B.C. Electric script',
    'bce-thunderbird-initials-guide-1957': 'BCE · facing left',
    'bce-thunderbird-right-initials-report-1959': 'BCE · facing right',
  }),
  group('Sternwheeler', 'collected-ss-moyie', {
    'ss-moyie-sternwheeler-emblem': 'Kootenay Lake Historical Society emblem',
    'ss-moyie-125th-anniversary-2023': 'S.S. Moyie 125th anniversary',
  }),
  group('Bird and waves', 'collected-airport-cybl', {
    'airport-cybl-colour': 'Campbell River Airport · colour',
    'airport-cybl-ybl-stacked-2024': 'Campbell River Airport · black',
  }),
  group('Conservation landscape', 'collected-habitat-conservation-trust-foundation', {
    'hctf-foundation-horizontal': 'HCTF · horizontal',
    'hctf-foundation-stacked': 'HCTF · stacked',
  }),
  group('CNC monogram', 'collected-college-of-new-caledonia', {
    'cnc-broad-monogram': 'Broad lettering',
    'cnc-orange-monogram': 'Orange lettering',
  }),
  group('Mounted rider', 'collected-nicola-valley-institute-of-technology', {
    'recovered-nvit-rider-circle-1989': 'NVIT · circular frame',
    'recovered-nvit-rider-initials-1999': 'NVIT · initials',
  }),
  group('Eagle', 'collected-nicola-valley-institute-of-technology', {
    'recovered-nvit-eagle-fullname-colour': 'NVIT · admissions form',
    'recovered-nvit-eagle-monochrome-2006': 'NVIT · newspaper advertisement',
    'recovered-nvit-eagle-colour-2012-report': 'NVIT · carbon neutral action report',
  }),
  group('BC and E•TEAM lettering', 'specimens-environment-youth-team', {
    'bc-e-team-pin-photograph': 'Enamel pin and flat reconstruction',
    'bc-e-team-period-print-2001': 'Landmark newsletter',
  }),
  group('Evergreen variants', 'collected-sub-bc-forest-service', {
    'bcfs-evergreen-emblem-1973': 'Three islands · careers publication',
    'bcfs-evergreen-emblem-government-lockup': 'Two islands · government heading',
  }),
  group('Whale and village name', 'collected-municipality-alert-bay', {
    'source-recovered-municipal-alert-bay-website-logo': 'Website header',
    'municipal-alert-bay-active-transportation-plan-2024-logo': 'Active transportation plan · 42 original outlines',
  }),
  group('Chase website components', 'collected-municipality-chase', {
    'source-recovered-municipal-chase-website-logo': 'Full website header',
    'municipal-chase-annual-report-2024-civic-seal': 'Civic seal · annual report cover',
    'municipal-chase-annual-report-2024-white-wordmark': 'Lettering · annual report, page 66',
  }),
  group('Crown, shield and scroll', 'collected-municipality-coldstream', {
    'source-recovered-municipal-coldstream-website-logo': 'District website',
    'municipal-coldstream-neighbourhood-plan-2011-stacked': 'Neighbourhood plan · original stacked drawing',
  }, [{
    relation: 'Motto and mountain detail', label: 'District of Coldstream · 2024 annual report, cover',
    url: 'https://www.coldstream.ca/sites/default/files/2025-06/2024%20Annual%20Report.pdf#page=1',
  }]),
  group('Salmon and lettering', 'collected-municipality-gibsons', {
    'source-recovered-municipal-gibsons-website-logo': 'Town website · teal and black',
    'municipal-gibsons-annual-report-salmon-seal': 'Annual report · one ink',
  }),
  group('Regional district seal', 'collected-regional-district-bulkley-nechako', {
    'rd-bulkley-nechako-website': 'District website and annual report',
    'bulkley-nechako-seal-2015': 'Travel guide · colour seal',
  }),
  group('Rising sun · nine bands of colour', null, {
    'emergency-management-bc': ['Emergency Management BC', 'bc-mark'],
    'bc-vital-statistics-agency-signature': ['Vital Statistics Agency', 'collected-sub-bc-vital-statistics-agency'],
    'actnow-bc-government-lockup': ['ActNow BC', 'collected-sub-actnow-bc'],
  }),
  group('Square diamond', 'collected-bc-railway-company', {
    'pge-square-diamond-unshaded-c1934-rebuilt': 'PGE · unshaded',
    'cariboo-pge-square-diamond-shaded-1935': 'PGE · shaded impression',
  }),
  group('Dogwood disc', 'collected-bc-railway-company', {
    'bcr-dogwood-white': 'Railway signature · white disc',
    'cariboo-bcr-dogwood-stacked-wordmark-masthead-1991': 'Stacked masthead · 1991',
  }),
  group('Torch, flag and BC Games lettering', 'collected-bc-games-society', {
    'bcgames-2005-tagline-colour': '2005/06 · The Spirit Lives On',
    'bcgames-2010-wordmark-colour': '2010/11 · folded flag',
    'source-bc-games-society-bc-games-svg': 'Society website',
  }),
  group('Trees and water', 'collected-columbia-power', {
    'cpc-2000-corporation-colour': 'Columbia Power Corporation · 2000/01',
    'cpc-2014-positive-energy-colour': 'Columbia Power · Positive Energy',
  }),
  group('Globe and initials', 'collected-bc-investment-management-corporation', {
    'bcimc-2002-boxed-initials-symbol': 'Two boxes · 2002/03',
    'bcimc-2003-boxed-initials': 'Two boxes · 2003/04',
    'bcimc-2015-globe': 'Globe · 2014/15',
    'bcimc-2015-tagline': 'Investing Responsibly for Results',
  }),
  group('Innovate BC lettering', 'collected-innovate-bc', {
    'innovate-bc-2024-colour': 'Impact report · full colour',
    'source-innovate-bc-innovate-bc-wordmark-png': 'Website · horizontal lettering',
  }),
  group('Two overlapping curves', 'collected-labour-relations-board', {
    'lrb-symbol-site-2023': 'Board symbol',
    'lrb-lockup-2024': 'LRB and full name',
  }),
  group('Islands Trust Fund', 'collected-islands-trust-conservancy', {
    'islands-trust-fund-2006': 'Landscape and name',
    'islands-fund-tagline-2006': 'Creating a legacy of special places',
  }),
  group('RCCbc landscape', 'collected-rural-coordination-centre-bc', {
    'rccbc-original-stacked': 'Stacked name',
    'rccbc-original-education-tagline': 'Education tagline',
    'rccbc-original-horizontal': 'Forum · two taglines',
  }),
  group('Mountain peaks and winding river', 'collected-rural-health-services-research-network-bc', {
    'rhsrnbc-mountains-river-emblem': 'Blue emblem · serif letters',
    'rhsrnbc-mountains-river-emblem-reverse': 'White emblem · sans serif letters',
    'rhsrnbc-mountains-river': 'Blue badge · full name',
    'rhsrnbc-mountains-river-reverse': 'White badge · full name',
  }),
  group('ASI square and initials', 'collected-advanced-systems-institute-of-bc', {
    'asi-exchange-square': 'Exchange · original paths',
    'asi-stepped-name': 'Institute name in three steps',
    'asi-letterhead': 'Letterhead · widely spaced initials',
    'asi-press-square': 'Press masthead · horizontal',
  }),
  group('Three figures and blue initials', 'collected-advanced-systems-institute-of-bc', {
    'asi-nextphase': 'Linx · ASI',
    'asi-full-name-2004': 'Web version · with full name',
  }),
  group('ASI anniversary', 'collected-advanced-systems-institute-of-bc', {
    'asi-anniversary-web': 'Pink triangles · website',
    'asi-fifteen-years': 'Fifteen years · University of Victoria proposal',
  }),
  group('Aurora and tent', 'collected-bc-parks-foundation', {
    'bcpf-study-glass-panel': 'Glass panel',
    'bcpf-study-aurora-landscape': 'Landscape photograph',
  }),
  group('BC Parks Foundation signature', 'collected-bc-parks-foundation', {
    'bcpf-full-logo-charcoal': 'Charcoal signature',
    'bcpf-study-signature-pairings': 'Signature pairings',
    'bcpf-study-poster-protect': 'Protect Now poster',
    'bcpf-study-poster-parks': 'Parks poster',
    'bcpf-study-card-contact': 'Contact card',
    'bcpf-study-card-inlet': 'Inlet and valley cards',
  }),
  group('Bear portrait and percentages', 'collected-bc-parks-foundation', {
    'bcpf-study-wildlife-graphic': 'Wildlife graphic',
    'bcpf-study-wildlife-overlay': 'Photographic overlay',
  }),
  group('Northern BC map panels', 'collected-northern-bc-tourism', {
    'nbcta-northeast-guide-2012': 'Northeast',
    'nbcta-northwest-guide-2012': 'Northwest',
    'nbcta-haida-gwaii-guide-2012': 'Haida Gwaii',
  }),
  group('Moose and skyline', 'collected-tourism-prince-george', {
    'tourism-prince-george-moose-guide-2012': 'Colour · 2012',
    'pg-moose-geographic-2013': 'Script tagline · 2013',
    'pg-moose-white-2015': 'White silhouette · 2015',
    'pg-moose-winter-games-partner-2015': 'Canada Winter Games partnership',
  }),
  group('Riverboat Days paddle wheeler', 'collected-terrace-riverboat-days', {
    'riverboat-days-2012': '2012 badge',
    'riverboat-days-2013': '2013 badge',
    'riverboat-days-2015': '2015 badge',
  }),
  group('Kootenay Boundary sunburst', 'collected-regional-district-kootenay-boundary', {
    'rd-kootenay-boundary-sunburst-earlier': 'Name at the upper right',
    'rd-kootenay-boundary-sunburst': 'Name below the sun',
  }),
  group('BC Liquor Stores · TASTE symbols', 'collected-bc-vqa', {
    'bc-vqa-retail-2007': 'Grape cluster · spring 2007',
    'bc-vqa-retail-green-2008': 'Green disc · fall 2008',
  }),
  group('Mountains, river and serif letters', 'collected-kootenay-rockies-tourism', {
    'krt-horizontal': 'Horizontal · published outlines',
    'krt-stacked': 'Stacked · three lines',
  }),
  group('Travel Northern British Columbia tree', 'collected-northern-bc-tourism', {
    'nbcta-travel-tree-2012': 'Guide signature',
    'nbcta-northern-bc-app': 'Northern BC app',
  }),
  group('Northern BC tree and water', 'collected-northern-bc-tourism', {
    'nbcta-horizontal': 'Horizontal signature',
    'nbcta-stacked': 'Stacked signature',
    'nbcta-symbol': 'Round seal',
  }),
  group('Thompson Okanagan initials', 'collected-thompson-okanagan-tourism', {
    'tota-initials': 'TOTA · original outlines',
    'tota-stacked-current': 'Stacked name',
    'tota-horizontal': 'Horizontal name',
    'tota-multicolour-2017': '2017 cutaway version',
  }),
  group('Stewart–Cassiar lettering', 'collected-stewart-cassiar-highway', {
    'stewart-cassiar-black-2012': '2012 · black lettering',
    'stewart-cassiar-red-2015': '2015 · red outline',
  }),
  group('Tourism Vancouver Island', 'collected-tourism-vancouver-island', {
    'tvi-wave-2017': 'Wave',
    'tourism-vancouver-island-signature': 'Striped initials',
  }),
  group('Vancouver compass', 'collected-destination-vancouver', {
    'tourism-vancouver-compass': 'Square signature',
    'destination-vancouver-wordmark': 'Destination Vancouver',
  }),
  group('Lodge roof and mountain', 'collected-backcountry-lodges-of-bc', {
    'backcountry-lodges-of-bc-red-2015': 'Red and black',
    'backcountry-lodges-of-bc-blbca-site': 'BLBCA initials',
    'backcountry-lodges-of-bc-appendix-2024': 'Orange and blue',
  }),
  group('BC Ale Trail lettering', 'collected-bc-ale-trail', {
    'bc-ale-trail-appendix-2024': 'Stacked lettering',
    'bc-ale-trail-horizontal-stacked': 'Two lines',
    'bc-ale-trail-pint-2018': 'Pint glass',
    'bc-ale-trail-header-horizontal': 'Horizontal',
  }),
  group('BC Bird Trail lettering', 'collected-bc-bird-trail', {
    'bc-bird-trail-appendix-2024': 'Bird on blue',
    'bc-bird-trail-stacked-olive': 'Olive wordmark',
    'bc-bird-trail-look-up-stay-grounded': 'Look up, stay grounded',
  }),
  group('Gardens BC lettering', 'collected-gardens-bc', {
    'gardens-bc-appendix-2024': 'Orange and white',
    'gardens-bc-black-website-vector': 'Black',
  }),
  group('Wildlife First', 'collected-guide-outfitters-association-bc', {
    'guide-outfitters-association-bc-wildlife-first-reverse': 'Reverse signature',
    'guide-outfitters-association-bc-appendix-2024': 'Blue signature',
  }),
  group('Paddle BC lettering', 'collected-paddle-bc', {
    'paddle-bc-appendix-2024': 'Tagline',
    'paddle-bc-round-patch-2024': 'Round patch',
    'paddle-bc-wordmark': 'Wordmark',
  }),
  group('Wine route signs', 'collected-bc-wine-route', {
    'bc-wine-route-wr001': 'WR-001',
    'bc-wine-route-wr002': 'WR-002',
    'bc-wine-route-burgundy-winery-2016': 'Burgundy Winery',
    'bc-wine-route-blue-i174-2000': 'Blue I-174',
  }),
  group('Visitor information panel', 'collected-visitor-centre', {
    'queen-charlotte-visitor-centre-ad-2012': 'Queen Charlotte · 2012',
    'visitor-centre-super-natural-oval-pdf': 'Panel and oval',
    'visitor-centre-colour-panel-pdf': 'Colour panel',
    'visitor-centre-vertical-2016': 'Vertical panel',
  }),
  group('Visit Terrace', 'collected-visit-terrace', {
    'visit-terrace-2015': 'Bold city name',
    'visit-terrace-community-signature-2015': 'Stacked signature',
    'visit-terrace-bear-script-2013': 'British Columbia lettering',
    'visit-terrace-green-bear-2012': 'Green bear',
  }),
  group('Alaska Highway gateway', 'collected-alaska-highway', {
    'alaska-highway-gateway-sign-photo-2013': 'Dawson Creek arch',
    'world-famous-alaska-highway-2015': 'The World Famous Alaska Highway',
  }),
  group('Alaska Highway House', 'collected-alaska-highway-house', {
    'alaska-highway-house-medallion-2013': 'Early museum panel',
    'alaska-highway-house-blue-2015': 'Blue signature',
    'alaska-highway-house-journey-2015': 'Journey Here',
  }),
  group('Dawson Creek Art Gallery', 'collected-dawson-creek-art-gallery', {
    'dawson-creek-art-gallery-title-2015': 'Script name',
    'dawson-creek-the-granary-2015': 'The Granary',
  }),
  group('CYCW and the mountain silhouette', 'collected-airport-cycw', {
    'airport-cycw-earlier-signature': 'Aerospace guide',
    'airport-cycw-signature': 'Airport header',
  }),
  group('Kelowna International Airport lettering', 'collected-airport-cylw', {
    'airport-cylw-signature': 'Financial statements',
    'airport-cylw-guide-horizontal-colour': 'Horizontal colour',
    'airport-cylw-guide-vertical-colour': 'Vertical colour',
    'airport-cylw-guide-horizontal-wordmark': 'Horizontal lettering',
    'airport-cylw-guide-stacked-wordmark': 'Stacked lettering',
    'airport-cylw-guide-ylw-wordmark': 'Initials',
  }),
  group('Nanaimo flight path', 'collected-airport-cycd', {
    'airport-cycd-flight-path': 'Early placement',
    'airport-cycd-flight-path-2014-alternate-tagline': 'Ready for YOU!',
    'airport-cycd-flight-path-2015-alternate-tagline': 'Land here, grow here',
    'airport-cycd-flight-path-alternate': 'History panel',
  }),
  group('Terrace–Kitimat symbol', 'collected-airport-cyxt', {
    'yxt-airport-heavy-2012': 'Condensed lettering',
    'yxt-airport-light-2013': 'Light lettering',
    'airport-cyxt-advertising-signature-2024': 'Advertising rate card',
    'airport-cyxt-signature': 'Website with white outline',
  }),
  group('YPR and the aircraft', 'collected-airport-cypr', {
    'airport-cypr-monogram': 'Header',
    'airport-cypr-round-mark': 'Circular mark',
  }),
  group('Smithers peaks and lettering', 'collected-airport-cyyd', {
    'airport-cyyd-signature': 'Proposal cover',
    'airport-cyyd-terminal-banner': 'Terminal banner',
  }),
  group('West Kootenay airport lettering', 'collected-airport-cycg', {
    'airport-cycg-stacked': 'Stacked footer',
    'airport-cycg-horizontal': 'Two-line header',
  }),
  group('BC Liquor Stores bottle', 'collected-sub-bcliquor', {
    'liquor-bcl-bottle-2019': 'Official-mark notice',
    'source-expanded-sub-bcliquor-website-logo': 'Website header',
  }),
  group('Nechako-Kitamaat sunrise and lettering', 'collected-nechako-kitamaat-development-fund', {
    'nechako-kitamaat-website-rebuilt': 'Website signature',
    'nkdf-1999-stacked-colour': 'Annual report',
  }),
  group('Central Okanagan landscape', 'collected-regional-district-central-okanagan', {
    'rd-central-okanagan-earlier-landscape': 'Brush strokes',
    'rd-central-okanagan-website': 'Horizontal mountain',
    'rd-central-okanagan-stacked': 'Stacked mountain',
  }),
  group('Fraser–Fort George mountain', 'collected-regional-district-fraser-fort-george', {
    'rd-fraser-fort-george-website': 'Horizontal lettering',
    'rd-fraser-fort-george-mountain-stacked': 'Stacked lettering',
    'rdffg-colour-sponsor-2012': 'Sponsor treatment',
  }),
  group('North Coast landscape', 'collected-regional-district-north-coast', {
    'rd-north-coast-website': 'Website signature',
    'rd-north-coast-stacked': 'Stacked signature',
  }),
  group('North Okanagan symbols', 'collected-regional-district-north-okanagan', {
    'rd-north-okanagan-website': 'Four panels',
    'rd-north-okanagan-round-crest': 'Round crest',
  }),
  group('Setting sun and regional district lettering', 'collected-regional-district-qathet', {
    'rd-qathet-powell-river-2017': 'Powell River',
    'rd-qathet-website': 'qathet',
  }),
  group('Squamish–Lillooet mountains and skyline', 'collected-regional-district-squamish-lillooet', {
    'rd-squamish-lillooet-script-2013': 'Script',
    'rd-squamish-lillooet-stacked': 'Stacked',
    'rd-squamish-lillooet-website': 'Horizontal',
  }),
  group('Thompson–Nicola valley and oval', 'collected-regional-district-thompson-nicola', {
    'rd-thompson-nicola-oval-colour-2014-report': '2014 colour oval',
    'rd-thompson-nicola-horizontal': 'Horizontal',
    'rd-thompson-nicola-oval-tagline-2018': 'Italic slogan',
    'rd-thompson-nicola-horizontal-tagline': 'Horizontal with slogan',
    'rd-thompson-nicola-anniversary-2017': '50th anniversary',
    'rd-thompson-nicola-horizontal-reverse-2021-report': 'White horizontal lettering',
    'rd-thompson-nicola-vertical-reverse-tagline-2021-report': 'White stacked slogan',
    'rd-thompson-nicola-vertical-reverse-2024-report': 'White stacked lettering',
  }),
  group('Three arcs and converging roads', 'collected-municipality-fort-st-john', {
    'municipal-fort-st-john-ocp-2025-stacked': 'Community plan · stacked',
    'fort-st-john-energetic-black-2012': 'Travel guide · black on white',
    'source-municipal-fort-st-john-website-logo': 'Website · horizontal',
  }),
  group('Prince George flower and paired stems', 'collected-municipality-prince-george', {
    'municipal-prince-george-annual-report-2025-horizontal': 'Report · horizontal outlines',
    'source-municipal-prince-george-website-logo': 'Website · three lines',
    'municipal-prince-george-previous-stacked-colour': 'Earlier stacked version',
    'municipal-prince-george-capital-plan-single-line-white': 'Single line in white',
    'prince-george-city-logo-2015': 'Guide · civic signature',
  }),
  group('Smithers landscape and fish', 'collected-municipality-smithers', {
    'municipal-smithers-new-residents-guide-2026': 'New residents’ guide',
    'source-municipal-smithers-website-logo': 'A Town For All Seasons',
  }),
  group('Fort St. James sun, hill and water', 'collected-municipality-fort-st-james', {
    'source-recovered-municipal-fort-st-james-website-logo': 'Horizontal name',
    'source-recovered-municipal-fort-st-james-website-symbol': 'Landscape on its own',
    'fort-st-james-stacked-2012': 'Name below the landscape',
    'fort-st-james-district-reverse-2015': 'Guide · reversed lettering',
  }),
  group('Houston angler and fishing line', 'collected-municipality-houston', {
    'houston-naturally-amazing-2015': 'Guide · Naturally Amazing',
    'source-recovered-municipal-houston-website-logo': 'Website · white letters and loop above the rod',
  }),
  group('Playground of the Peace', 'collected-municipality-hudson-s-hope', {
    'source-recovered-municipal-hudson-s-hope-website-logo': 'District landscape',
    'hudsons-hope-landscape-colour-2015': 'Travel guide · script',
    'hudsons-hope-peace-outline-2013': 'Outlined title and small capitals',
  }),
  group('Compare the ships of Comox', 'collected-municipality-comox', {
    'municipal-comox-annual-report-2021-ship-navy': 'Two masts and fine rigging',
    'source-recovered-municipal-comox-website-logo': 'One mast and curling waves',
  }),
  group('Anmore letter A and village name', 'collected-municipality-anmore', {
    'source-recovered-municipal-anmore-website-logo': 'Horizontal name',
    'municipal-anmore-handbook-2025-stacked-white': 'Stacked in white',
    'municipal-anmore-handbook-2025-social-stacked-tagline': 'At Home in Nature',
    'municipal-anmore-handbook-2025-social-short-colour': 'Short name in colour',
  }),
  group('Nakusp painted N', 'collected-municipality-nakusp', {
    'recovered-nakusp-stacked-colour-2023': 'Stacked in colour',
    'source-recovered-municipal-nakusp-website-logo': 'Website · horizontal in colour',
    'recovered-nakusp-horizontal-black-2023': 'Horizontal in black',
  }),
  group('Radium Hot Springs village lettering', 'collected-municipality-radium-hot-springs', {
    'source-recovered-municipal-radium-hot-springs-website-logo': 'Reversed letters',
    'recovered-radium-community-colour-2012': 'Village name in colour',
  }),
  group('Clearwater mountain, water and slogan', 'collected-municipality-clearwater', {
    'source-recovered-municipal-clearwater-website-logo': 'Adventure starts here',
    'clearwater-district-of-annual-report-2015': 'District name below the peak',
  }),
  group('Port Alberni leaf circle', 'collected-municipality-port-alberni', {
    'source-recovered-municipal-port-alberni-publication-logo': 'Two lines of sans serif type',
    'municipal-port-alberni-bear-smart-serif': 'Bear Smart · serif letters',
  }),
  group('Keremeos mountain, river and oversized K', 'collected-municipality-keremeos', {
    'source-recovered-followup-municipality-keremeos-council-highlights-2024': 'Council highlights · light mountain faces',
    'keremeos-development-guide-2011': 'Development guide · dark edges',
  }),
  group('Port Coquitlam leaf and open O', 'collected-municipality-port-coquitlam', {
    'port-coquitlam-annual-report-serif-colour': 'Annual report · serif letters',
    'source-recovered-municipal-port-coquitlam-website-logo': 'Website · sans serif letters',
  }),
  group('Port Hardy tree, bear and salmon', 'collected-municipality-port-hardy', {
    'source-recovered-municipal-port-hardy-website-monochrome-logo': 'District signature in one colour',
    'municipal-port-hardy-live-the-adventure-2016': 'Live the Adventure',
    'municipal-port-hardy-60th-anniversary-2026': 'Diamond anniversary',
  }),
  group('Compare the Qualicum Beach lettering', 'collected-municipality-qualicum-beach', {
    'source-recovered-municipal-qualicum-beach-website-logo': 'Three strokes below the name',
    'qualicum-beach-earlier-two-line': 'Earlier blue lettering',
  }),
  group('Tumbler Ridge district signatures', 'collected-municipality-tumbler-ridge', {
    'source-recovered-municipal-tumbler-ridge-website-logo': 'District website',
    'tumbler-ridge-waterfall-colour-2013': 'Lasting Impressions',
  }, [{
    relation: 'District artwork', label: 'District of Tumbler Ridge · Coat of Arms and District Logo',
    url: 'https://www.districtoftumblerridge.ca/p/-coat-of-arms-district-logo',
  }]),
  group('Kitimat snowflake and lettering', 'collected-municipality-kitimat', {
    'source-recovered-municipal-kitimat-website-logo': 'District’s original paths',
    'kitimat-white-flower-2012': 'White stacked emblem',
  }),
  group('Prince George school district rings and fields', 'collected-school-district-57', {
    'school-district-57-logo-current': 'District colours',
    'sd57-primary-black': 'Black outlines',
    'sd57-primary-reverse': 'Reversed outlines',
  }),
  group('Compare the protective hands and worker', 'worksafebc', {
    'wcb-1968-hands': 'Hands enclosing the worker',
    'wcb-1983': 'Provincial outline with name',
    'wcb-1983-symbol': 'Symbol alone',
    'wcb-1999-colour': 'Name beside the province',
    'wcb-2001-stacked-black': 'Name above the province',
  }),
  group('Compare the wildlife emblems', 'collected-fish-wildlife-compensation-program', {
    'fwcp-columbia-ten-years': 'Anniversary · fish and bear track',
    'fwcp-columbia-seal-2014': 'Circular inscription',
    'fwcp-columbia-2006': 'Ram and fish',
    'fwcp-peace-2015': 'Wildlife beside the initials',
  }),
  group('BC Cannabis Wholesale lettering', 'collected-bc-cannabis-wholesale', {
    'source-expanded-bc-cannabis-wholesale-shipping-2026-black': 'Guide and quarterly report',
    'source-expanded-bc-cannabis-wholesale-website-logo': 'Website and green report lettering',
  }),
  group('Community Carved by Success', 'collected-municipality-chetwynd', {
    'chetwynd-community-script-2012': 'Script',
    'chetwynd-community-caps-2013': 'Capitals',
    'municipal-chetwynd-tour-map-carved-by-success': 'Map · white slogan',
  }),
  group('Compare the Municipal Finance Authority signatures', 'collected-municipal-finance-authority', {
    'mfabc-2010-script-vector': 'Earlier script initials',
    'mfabc-current-ribbon-raster': 'Ribbon and two lines of lettering',
  }, [{
    relation: 'Lettering', label: 'Municipal Finance Authority · 2025 annual report, cover',
    url: 'https://mfa.bc.ca/wp-content/uploads/2026/11/2025_mfa_annual_report.pdf#page=1',
  }, {
    relation: 'Ribbon', label: 'Municipal Finance Authority · mobile website graphic',
    url: 'https://mfa.bc.ca/wp-content/themes/modular-wp-mfabc/img/mfabc-logo-mobile-2.svg',
  }]),
  group('Toll Authority lettering', 'bc-ferries', {
    'bcf-toll-condensed': 'One line · condensed',
    'bcf-toll-regular': 'One line · regular',
    'bcf-toll-stacked': 'Three lines',
  }),
  group('Dogwood flag', 'bc-ferries', {
    'bcf-1963-flag': 'Outlined flag · 1963',
    'source-bc-ferry-authority-bc-ferry-authority-1964-dogwood-flag-png': 'Advertisement · 1964',
    'source-bc-toll-highways-and-bridges-authority-bc-toll-authority-ferry-system-1960-png': 'Ferry system · 1960',
  }),
  group('Pacific Great Eastern caribou', 'collected-bc-railway-company', {
    'pge-caribou-corporate-light-1946-rebuilt': 'Light ring lettering',
    'pge-caribou-corporate-bold-1948-rebuilt': 'Heavy ring lettering',
  }),
  group('Vancouver Coastal Health mountain', 'collected-vancouver-coastal-health', {
    'vch-2003-lowercase-colour': 'Lowercase name',
    'vch-2003-tagline-colour': 'Capitals and bold Coastal',
  }),
  group('South Cariboo trees', 'collected-south-cariboo-community-health-council', {
    'south-cariboo-chc-rebuilt': 'Printed trees',
    'historical-south-cariboo-2000-web-emblem': 'Website silhouettes',
  }),
  group('Ground water emblems', 'collected-bc-ground-water-association', {
    'bcgwa-website': 'Website colours',
    'bcgwa-pumphandle-2005': 'Pumphandle · line drawing',
  }),
  group('Expo 86 lettering', 'collected-expo-86-corporation', {
    'expo86-1986-wordmark-rebuilt': 'Horizontal wordmark',
    'expo86-cipo-1982-rebuilt': 'Stacked official mark',
  }),
  group('Cranbrook airport eagle', 'collected-airport-cyxc', {
    'airport-cyxc-four-panel': 'YXC panels',
    'airport-cyxc-bird-wordmark': 'Airport name',
  }),
  group('CYCZ wing, script and aircraft', 'collected-airport-cycz', {
    'airport-cycz-signature': 'Fairmont Hot Springs Airport',
    'airport-cycz-cycz-wing-script-2023': 'Columbia Valley Airport',
  }),
  group('Forest Practices Board landscape', 'collected-forest-practices-board', {
    'source-recovered-forest-practices-board-2023-source-vector': 'Annual report · native outlines',
    'source-recovered-forest-practices-board-30th': '30th anniversary',
  }),
  group('Kootenay Columbia sun and book', 'collected-school-district-20', {
    'school-district-20-logo-current': 'District signature',
    'sd20-values-2020': 'Values poster',
  }),
  group('Haida Gwaii eagle', 'collected-school-district-50', {
    'school-district-50-logo-current': 'District website',
    'sd50-primary-2022': '2022 lettering',
    'sd50-primary-2023-banner': 'White banner',
    'sd50-primary-2024': 'Haida Gwaii School District',
    'sd50-primary-large': 'Large source image',
  }),
  group('Gold Trail horses and mountains', 'collected-school-district-74', {
    'school-district-74-logo-current': 'Light serif lettering',
    'school-district-74-strategic-plan-gold-trail': 'Strategic plan · bold capitals',
  }),
  group('Vancouver Island North oval', 'collected-school-district-85', {
    'sd85-flat-oval-2022': 'Flat colours',
    'sd85-dimensional-oval-current': 'Shaded scene',
  }),
  group('New Westminster Police artwork', 'collected-new-westminster-police', {
    'new-westminster-police-official-crest-vector': 'Official badge',
    'new-westminster-police-official-white-wordmark': 'White lettering',
  }),
]

const forest = (title, logo, variant) => ({
  title, to: { view: 'internal', internal: 'forests', 'internal-logo': logo, ...(variant && { 'internal-variant': variant }) }
})
const elsewhere = {
  'bcfs-tree-oval-2002': [
    forest('Forest Service oval', 'forest-service'),
    { title: 'Forest closure sign', to: { view: 'signs', sign: 'forest-closure' } },
    { title: 'Three billionth tree pin', to: { view: 'pins', pin: 'three-billionth-tree-1993' } },
    { title: 'Oval patch', to: { view: 'patches', patch: 'FO-forest-service' } },
  ],
  'bcfs-evergreen-emblem-government-lockup': [forest('One-ink evergreen study', 'forest-service-emblem', 'archival-one-ink')],
  'bcfs-evergreen-emblem-1973': [forest('Colour evergreen drawing', 'forest-service-emblem')],
  'bc-e-team-pin-photograph': [{ title: 'BC E-Team pin construction', to: { view: 'pins', pin: 'bc-e-team' } }],
  'be-bear-aware-paw-lockup': [{
    title: 'Bear Aware campaign', to: { view: 'initiatives', initiative: 'bear-aware-1997', section: 'marks', record: 'be-bear-aware-paw-lockup' }
  }],
}

const byMember = new Map()
for (const family of artworkFamilies) {
  for (const { to: { mark } } of family.members) {
    if (!byMember.has(mark)) byMember.set(mark, [])
    byMember.get(mark).push(family)
  }
}
const familiesFor = id => byMember.get(id) ?? []
export const artworkReview = id => UNSETTLED_LOGOS.find(group => group.entries.includes(id))?.comparison
export const relatedArtwork = id => [
  ...familiesFor(id).map(({ part, members }) => ({
    part, links: members.filter(({ to }) => to.mark !== id)
      .map(({ title, to }) => ({ title, to: movedGalleryPlace(to) ?? to })),
  })),
  ...(elsewhere[id] ? [{ part: 'Related artwork', links: elsewhere[id] }] : []),
]
export const additionalSources = id => familiesFor(id).flatMap(({ sources }) => sources)
