// A route describes a permitted connection under its stated conditions.
// Institution-level adjacency is not permission to chain routes together.
const checkedAt = '2026-12-11';
const source = (id, title, url, publisher) => ({ id, title, url, publisher, checkedAt });

export const CORE_SOURCES = {
  'core-pc-appeals': source(
    'core-pc-appeals', 'Appeals and judicial reviews',
    'https://provincialcourt.bc.ca/navigating-court-case/information-all-types-cases/appeals-and-complaints/appeals-and-judicial-reviews',
    'Provincial Court of British Columbia',
  ),
  'core-pc-overview': source(
    'core-pc-overview', 'Provincial Court and the Canadian court system',
    'https://provincialcourt.bc.ca/about-court/court-independence-judicial-education/provincial-court-and-canadian-court-system',
    'Provincial Court of British Columbia',
  ),
  'core-bcsc-overview': source(
    'core-bcsc-overview', 'About the Supreme Court of British Columbia',
    'https://www.bccourts.ca/supreme_court/about_the_supreme_court/',
    'Courts of British Columbia',
  ),
  'core-bcca-overview': source(
    'core-bcca-overview', 'About the Court of Appeal',
    'https://www.bccourts.ca/court_of_appeal/about_the_court_of_appeal/',
    'Courts of British Columbia',
  ),
  'core-independence': source(
    'core-independence', 'Judicial independence',
    'https://provincialcourt.bc.ca/about-court/court-independence-judicial-education/judicial-independence',
    'Provincial Court of British Columbia',
  ),
  'core-small-claims-act': source(
    'core-small-claims-act', 'Small Claims Act, sections 5, 12 and 13',
    'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96430_01',
    "BC Laws — King's Printer",
  ),
  'core-family-law-act': source(
    'core-family-law-act', 'Family Law Act, sections 192–193 and 233',
    'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/11025_10',
    "BC Laws — King's Printer",
  ),
  'core-child-protection-act': source(
    'core-child-protection-act', 'Child, Family and Community Service Act, sections 81–82',
    'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96046_01',
    "BC Laws — King's Printer",
  ),
  'core-criminal-indictable': source(
    'core-criminal-indictable', 'Criminal Code, section 675 — indictable appeals',
    'https://laws-lois.justice.gc.ca/eng/acts/c-46/section-675.html',
    'Justice Laws Website — Government of Canada',
  ),
  'core-criminal-summary': source(
    'core-criminal-summary', 'Criminal Code, section 839 — further summary-conviction appeals',
    'https://laws-lois.justice.gc.ca/eng/acts/C-46/section-839.html',
    'Justice Laws Website — Government of Canada',
  ),
  'core-offence-act': source(
    'core-offence-act', 'Offence Act, sections 101–102 and 109',
    'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96338_01',
    "BC Laws — King's Printer",
  ),
  'core-appeal-act': source(
    'core-appeal-act', 'Court of Appeal Act, section 13 — appellate jurisdiction',
    'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/21006',
    "BC Laws — King's Printer",
  ),
  'core-appeal-rules': source(
    'core-appeal-rules', 'Court of Appeal Rules, rules 11–12 — limited appeal orders and leave',
    'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/120_2022a',
    "BC Laws — King's Printer",
  ),
  'core-scc-work': source(
    'core-scc-work', 'Judicial work — how cases come to the Supreme Court of Canada',
    'https://scc-csc.gc.ca/about-apropos/work-travail/judicial-judiciaire/',
    'Supreme Court of Canada',
  ),
  'core-scc-act': source(
    'core-scc-act', 'Supreme Court Act, section 40 — appeals with leave',
    'https://laws-lois.justice.gc.ca/eng/acts/S-26/section-40.html',
    'Justice Laws Website — Government of Canada',
  ),
  'core-criminal-scc': source(
    'core-criminal-scc', 'Criminal Code, section 691 — appeals to the Supreme Court of Canada',
    'https://laws-lois.justice.gc.ca/eng/acts/C-46/section-691.html',
    'Justice Laws Website — Government of Canada',
  ),
  'core-youth-appeals': source(
    'core-youth-appeals', 'Youth Criminal Justice Act, section 37 — appeals',
    'https://laws-lois.justice.gc.ca/eng/acts/Y-1.5/section-37.html',
    'Justice Laws Website — Government of Canada',
  ),
};

export const CORE_BODIES = [
  {
    id: 'bc-provincial', label: 'Provincial Court of British Columbia', shortLabel: 'BC Provincial Court',
    kind: 'court', jurisdiction: 'bc', tier: 'provincial',
    summary: 'A trial court whose jurisdiction is assigned by legislation. It hears most adult and youth criminal cases, specified family and child-protection matters, small claims, and traffic or bylaw prosecutions. Court levels describe jurisdiction and review roles, rather than a simple scale of seriousness.',
    topics: ['criminal', 'youth', 'family', 'child protection', 'small claims', 'traffic', 'bylaws'],
    website: 'https://provincialcourt.bc.ca/',
    sourceIds: ['core-pc-overview', 'core-pc-appeals', 'core-family-law-act'],
  },
  {
    id: 'bc-supreme', label: 'Supreme Court of British Columbia', shortLabel: 'BC Supreme Court',
    kind: 'court', jurisdiction: 'bc', tier: 'superior',
    summary: 'BC’s superior trial court, with general and inherent jurisdiction. It also hears specified appeals and judicial-review proceedings. Family jurisdiction includes divorce and property division; Provincial Court shares some family matters and can decide companion-animal ownership or possession.',
    topics: ['civil', 'criminal', 'family', 'appeals', 'judicial review'],
    website: 'https://www.bccourts.ca/supreme_court/',
    sourceIds: ['core-bcsc-overview', 'core-family-law-act', 'core-pc-appeals'],
  },
  {
    id: 'bc-appeal', label: 'Court of Appeal for British Columbia', shortLabel: 'BC Court of Appeal',
    kind: 'court', jurisdiction: 'bc', tier: 'appeal',
    summary: 'The highest court in BC. It hears eligible appeals from BC Supreme Court, some criminal appeals directly from Provincial Court, and specified matters from boards and tribunals. A route and any permission to appeal depend on the governing law.',
    topics: ['appeals', 'civil', 'criminal', 'family', 'tribunals'],
    website: 'https://www.bccourts.ca/court_of_appeal/',
    sourceIds: ['core-bcca-overview', 'core-appeal-act'],
  },
  {
    id: 'supreme-canada', label: 'Supreme Court of Canada', shortLabel: 'Supreme Court of Canada',
    kind: 'court', jurisdiction: 'canada', tier: 'national',
    summary: 'Canada’s final appellate court. Most cases require leave, meaning permission to appeal. Defined criminal appeals and certain reference matters have separate entry rules; an unsuccessful appeal does not automatically proceed here.',
    topics: ['appeals', 'constitutional', 'civil', 'criminal', 'references'],
    website: 'https://www.scc-csc.ca/',
    sourceIds: ['core-scc-work', 'core-scc-act', 'core-criminal-scc'],
  },
];

export const CORE_ROUTES = [
  {
    id: 'pc-bcsc-small-claims', from: 'bc-provincial', to: 'bc-supreme', type: 'appeal',
    label: 'Small-claims trial appeal',
    summary: 'An eligible small-claims trial decision may be appealed to BC Supreme Court under the Small Claims Act.',
    conditions: [
      'Section 5 applies to an order allowing or dismissing a claim made by a Provincial Court judge after a trial; it does not create an appeal from every small-claims order.',
      'Section 12 allows review on questions of fact and law. The appeal is not a new trial unless BC Supreme Court orders one.',
      'Section 13 bars an onward appeal to BC Court of Appeal from the BC Supreme Court decision made under that section.',
    ],
    sourceIds: ['core-small-claims-act'],
  },
  {
    id: 'pc-bcsc-family', from: 'bc-provincial', to: 'bc-supreme', type: 'appeal',
    label: 'Final Family Law Act order',
    summary: 'A party may appeal an eligible Provincial Court family order to BC Supreme Court under Family Law Act section 233.',
    conditions: [
      'The order must be made under the Family Law Act. Section 233 excludes interim Provincial Court orders.',
      'Changing an order because circumstances have changed is a different process from appealing the original decision.',
      'Child-protection orders follow the separate Child, Family and Community Service Act route.',
    ],
    sourceIds: ['core-family-law-act', 'core-child-protection-act'],
  },
  {
    id: 'pc-bcsc-summary', from: 'bc-provincial', to: 'bc-supreme', type: 'appeal',
    label: 'Summary-conviction appeal',
    summary: 'The ordinary appeal route for a Criminal Code summary-conviction proceeding in Provincial Court leads to BC Supreme Court.',
    conditions: [
      'The route depends on how the offence was prosecuted, not simply the name or perceived seriousness of the charge.',
      'Special consolidation rules can permit summary counts tried with indictable counts to be appealed with the indictable matter directly to BC Court of Appeal.',
      'Youth cases have additional rules under the Youth Criminal Justice Act and are shown separately.',
    ],
    sourceIds: ['core-pc-appeals', 'core-criminal-indictable', 'core-youth-appeals'],
  },
  {
    id: 'pc-bcca-indictable', from: 'bc-provincial', to: 'bc-appeal', type: 'appeal',
    label: 'Indictable criminal appeal',
    summary: 'An indictable criminal appeal from Provincial Court proceeds directly to BC Court of Appeal.',
    conditions: [
      'For a convicted person, a conviction appeal on law alone is distinguished from factual or mixed grounds, which generally require leave or a trial-judge certificate.',
      'Sentence appeals generally require leave. Crown appeal rights have their own statutory limits.',
      'Youth matters have additional rules and a separate scenario; this edge is used for the adult indictable example.',
    ],
    sourceIds: ['core-pc-appeals', 'core-criminal-indictable', 'core-youth-appeals'],
  },
  {
    id: 'pc-bcsc-offence', from: 'bc-provincial', to: 'bc-supreme', type: 'appeal',
    label: 'Traffic / bylaw prosecution appeal',
    summary: 'Eligible Offence Act appeals from Provincial Court or a judicial justice go to BC Supreme Court.',
    conditions: [
      'The Offence Act and any applicable special enactment determine which conviction, sentence or order can be appealed.',
      'This route concerns prosecutions in court. A municipal bylaw administrative adjudication is a different proceeding.',
      'Further appeal has separate statutory conditions and is not inferred from the general civil-appeal edge.',
    ],
    sourceIds: ['core-pc-appeals', 'core-offence-act'],
  },
  {
    id: 'bcsc-bcca-civil', from: 'bc-supreme', to: 'bc-appeal', type: 'appeal',
    label: 'Eligible civil / family appeal',
    summary: 'Eligible BC Supreme Court civil and family decisions may be appealed to BC Court of Appeal, subject to leave requirements and statutory limits.',
    conditions: [
      'Limited appeal orders require leave under the Court of Appeal Act and Rules; other enactments may also require leave or prohibit an appeal.',
      'This route excludes BC Supreme Court small-claims appeal decisions under Small Claims Act section 13.',
      'An order of a BC Supreme Court associate judge does not appeal directly to BC Court of Appeal.',
      'Summary-conviction and child-protection second appeals have their own routes and conditions.',
    ],
    sourceIds: ['core-appeal-act', 'core-appeal-rules', 'core-small-claims-act'],
  },
  {
    id: 'bcsc-bcca-criminal', from: 'bc-supreme', to: 'bc-appeal', type: 'appeal',
    label: 'Indictable trial appeal',
    summary: 'An eligible indictable criminal decision made at trial in BC Supreme Court may be appealed to BC Court of Appeal.',
    conditions: [
      'Conviction and sentence appeals have different grounds and leave requirements under the Criminal Code.',
      'This is a trial-decision route. A BC Supreme Court decision on a summary-conviction appeal uses the separate law-only, leave-required route.',
      'Crown appeals have their own statutory limits; this overview does not assess whether a particular party has an appeal right.',
    ],
    sourceIds: ['core-criminal-indictable', 'core-criminal-summary', 'core-bcca-overview'],
  },
  {
    id: 'bcsc-bcca-summary', from: 'bc-supreme', to: 'bc-appeal', type: 'appeal',
    label: 'Summary appeal: leave + law alone',
    summary: 'A further appeal from a BC Supreme Court summary-conviction appeal decision is restricted by Criminal Code section 839.',
    conditions: [
      'Leave of BC Court of Appeal or a judge of that court is required.',
      'The ground must involve a question of law alone.',
      'The Youth Criminal Justice Act applies the summary appeal provisions with necessary modifications for eligible youth matters.',
    ],
    sourceIds: ['core-criminal-summary', 'core-youth-appeals'],
  },
  {
    id: 'bcca-scc', from: 'bc-appeal', to: 'supreme-canada', type: 'appeal',
    label: 'Usually requires leave',
    summary: 'Most appeals from BC Court of Appeal require permission from the Supreme Court of Canada. Defined criminal and reference exceptions have different entry rules.',
    conditions: [
      'Leave is normally required; the Supreme Court of Canada decides whether the statutory criteria are met.',
      'Certain adult indictable appeals have a right of appeal on defined questions of law under the Criminal Code. That is not a right to relitigate every issue.',
      'Youth findings of guilt or dismissals covered by Youth Criminal Justice Act section 37(10) require Supreme Court of Canada leave and use the separate youth edge.',
    ],
    sourceIds: ['core-scc-work', 'core-scc-act', 'core-criminal-scc', 'core-youth-appeals'],
  },
  {
    id: 'pc-bcsc-child-protection', from: 'bc-provincial', to: 'bc-supreme', type: 'appeal',
    label: 'Child-protection order appeal',
    summary: 'A party may appeal a Provincial Court order under the Child, Family and Community Service Act to BC Supreme Court.',
    conditions: [
      'This route is governed by section 81 of the Child, Family and Community Service Act.',
      'The Family Law Act rule excluding interim orders must not be applied automatically to this separate statutory route.',
    ],
    sourceIds: ['core-child-protection-act', 'core-family-law-act'],
  },
  {
    id: 'bcsc-bcca-child-protection', from: 'bc-supreme', to: 'bc-appeal', type: 'appeal',
    label: 'Child protection: leave + law',
    summary: 'A further appeal from BC Supreme Court’s child-protection appeal decision requires leave and must concern a question of law.',
    conditions: [
      'Section 82 applies to an order made by BC Supreme Court on an appeal under the Child, Family and Community Service Act.',
      'Leave of BC Court of Appeal is required; this is not the unrestricted reuse of an ordinary civil-appeal route.',
    ],
    sourceIds: ['core-child-protection-act'],
  },
  {
    id: 'pc-bcca-youth-indictable', from: 'bc-provincial', to: 'bc-appeal', type: 'appeal',
    label: 'Youth indictable appeal',
    summary: 'An eligible youth indictable appeal follows the Criminal Code indictable-appeal provisions as modified by Youth Criminal Justice Act section 37.',
    conditions: [
      'The example concerns a finding of guilt in Provincial Court youth proceedings prosecuted by indictment.',
      'The Criminal Code’s grounds and leave rules apply with the modifications required by the Youth Criminal Justice Act.',
      'Joint proceedings, sentence-review decisions and special orders require their own statutory analysis.',
    ],
    sourceIds: ['core-youth-appeals', 'core-criminal-indictable'],
  },
  {
    id: 'pc-bcsc-youth-summary', from: 'bc-provincial', to: 'bc-supreme', type: 'appeal',
    label: 'Youth summary-conviction appeal',
    summary: 'An eligible youth summary-conviction appeal from Provincial Court follows the summary-conviction appeal provisions as modified by the Youth Criminal Justice Act.',
    conditions: [
      'The example concerns an ordinary finding-of-guilt appeal from Provincial Court, rather than a superior court acting as a youth justice court.',
      'Jointly tried offences, jointly imposed youth sentences and superior youth court proceedings have separate rules in section 37.',
      'The route is not a general right to appeal a youth sentence-review decision.',
    ],
    sourceIds: ['core-youth-appeals', 'core-pc-appeals'],
  },
  {
    id: 'bcca-scc-youth', from: 'bc-appeal', to: 'supreme-canada', type: 'appeal',
    label: 'Youth case: SCC leave required',
    summary: 'The youth finding-of-guilt examples require leave before an appeal can proceed to the Supreme Court of Canada.',
    conditions: [
      'For the indictable finding-of-guilt or dismissal decisions covered by Youth Criminal Justice Act section 37(10), Supreme Court of Canada leave is required.',
      'The ordinary summary-conviction example also requires leave under the Supreme Court Act; this is not the adult indictable as-of-right route.',
      'This edge describes the finding-of-guilt examples and does not resolve the appealability of every youth sentence or special order.',
    ],
    sourceIds: ['core-youth-appeals', 'core-scc-act'],
  },
];

export const CORE_SCENARIOS = [
  {
    id: 'overview', label: 'BC courts overview',
    summary: 'BC has two trial courts and a Court of Appeal, with eligible further appeals to the Supreme Court of Canada. These connections describe different legal routes, not automatic steps through every court or a scale of case seriousness.',
    nodeIds: ['bc-provincial', 'bc-supreme', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcsc-family', 'pc-bcsc-summary', 'pc-bcca-indictable', 'bcsc-bcca-civil', 'bcsc-bcca-summary', 'bcca-scc'],
  },
  {
    id: 'small-claims', label: 'Small claims',
    summary: 'An eligible Provincial Court small-claims trial decision may be appealed to BC Supreme Court. Its resulting section 13 decision has no onward appeal to BC Court of Appeal.',
    nodeIds: ['bc-provincial', 'bc-supreme'],
    routeIds: ['pc-bcsc-small-claims'],
    stopNote: 'This statutory appeal route stops here: Small Claims Act section 13 bars an onward BCCA appeal. Exceptional Supreme Court of Canada jurisdiction and distinct judicial-review proceedings are outside this example.',
  },
  {
    id: 'summary-criminal', label: 'Adult summary criminal',
    summary: 'An ordinary adult summary-conviction appeal goes first to BC Supreme Court. A further BCCA appeal needs leave and a question of law alone; a further SCC appeal requires leave.',
    nodeIds: ['bc-provincial', 'bc-supreme', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcsc-summary', 'bcsc-bcca-summary', 'bcca-scc'],
    stopNote: 'Each further stage has its own statutory conditions. The adult indictable as-of-right SCC exception does not apply to this summary-conviction example.',
  },
  {
    id: 'indictable-criminal', label: 'Adult indictable criminal',
    summary: 'An adult indictable appeal from Provincial Court goes directly to BC Court of Appeal. The grounds and whether conviction or sentence is challenged determine leave requirements.',
    nodeIds: ['bc-provincial', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcca-indictable', 'bcca-scc'],
  },
  {
    id: 'family', label: 'Family Law Act final order',
    summary: 'An eligible final Family Law Act order from Provincial Court can be appealed to BC Supreme Court. Further appeals depend on the ordinary civil/family appeal rules and applicable statutory limits.',
    nodeIds: ['bc-provincial', 'bc-supreme', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcsc-family', 'bcsc-bcca-civil', 'bcca-scc'],
    stopNote: 'Provincial Court interim Family Law Act orders are excluded from section 233. Applications to vary an order and child-protection proceedings use different rules.',
  },
  {
    id: 'child-protection', label: 'Child protection',
    summary: 'A CFCSA order may be appealed from Provincial Court to BC Supreme Court. A further appeal to BCCA requires leave and a question of law under section 82.',
    nodeIds: ['bc-provincial', 'bc-supreme', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcsc-child-protection', 'bcsc-bcca-child-protection', 'bcca-scc'],
  },
  {
    id: 'youth-indictable', label: 'Youth indictable finding of guilt',
    summary: 'The example follows an eligible youth indictable finding of guilt from Provincial Court. Youth-specific modifications apply, including the SCC leave requirement.',
    nodeIds: ['bc-provincial', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcca-youth-indictable', 'bcca-scc-youth'],
    stopNote: 'Joint proceedings, superior youth court cases and youth sentence reviews need separate analysis under Youth Criminal Justice Act section 37.',
  },
  {
    id: 'youth-summary', label: 'Youth summary finding of guilt',
    summary: 'The example follows an ordinary youth summary finding of guilt in Provincial Court. Any further BCCA appeal requires leave and law alone; an SCC appeal requires leave.',
    nodeIds: ['bc-provincial', 'bc-supreme', 'bc-appeal', 'supreme-canada'],
    routeIds: ['pc-bcsc-youth-summary', 'bcsc-bcca-summary', 'bcca-scc-youth'],
    stopNote: 'Jointly tried offences, jointly imposed youth sentences and superior youth court cases have separate statutory routes.',
  },
  {
    id: 'traffic-bylaw', label: 'Traffic / bylaw prosecution',
    summary: 'An eligible Offence Act appeal from Provincial Court or a judicial justice goes to BC Supreme Court. This example shows the first appeal only.',
    nodeIds: ['bc-provincial', 'bc-supreme'],
    routeIds: ['pc-bcsc-offence'],
    stopNote: 'Municipal administrative bylaw adjudication is a different process. Any further Offence Act appeal has separate conditions and is outside this first-appeal example.',
  },
];
