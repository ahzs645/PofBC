# Courts and tribunals

The Courts & Tribunals view opens at `?view=courts`, alongside the Government graph. It describes
institutions and **specific routes for challenging decisions**. Each arrow carries the type of
process, its limits, and primary sources. The catalogue was checked on **11 December 2026**.

## Coverage

| Component | Initial coverage |
| --- | --- |
| BC courts and national final court | Provincial Court, BC Supreme Court, BC Court of Appeal, Supreme Court of Canada |
| BC tribunals and decision/review bodies | 18 bodies, including separate WorkSafeBC and assessment stages |
| Federal and military context | 8 bodies, including federal courts, Tax Court, selected federal tribunals and the military branch |
| Routes | 53 conditional relationships |
| Examples | 28 explicitly authored scenarios |
| Evidence | 56 official court, tribunal, government or legislation sources |
| Existing PofBC connections | 20 court/tribunal identities linked to their Government records in both directions |

The BC bodies are CRT, BCHRT, RTB, WorkSafeBC, its Review Division, WCAT, the Director of Employment
Standards, EST, LRB, EAB, FAC, BC Assessment, PARP, PAAB, BCFIRB, MHRB, BC Securities Commission and
the criminal-law BC Review Board. The federal context includes Federal Court, Federal Court of
Appeal, Tax Court, CHRT, CIRB, the IRB, courts martial and the Court Martial Appeal Court.

This is a selected current catalogue, not a complete list of every tribunal, legal remedy, filing
deadline, former institution or specialized jurisdiction. The IRB is a qualified umbrella record;
its divisions and their different internal appeals have not been expanded into separate nodes.
Specialized Provincial Court programs remain within the Provincial Court institution. Court
locations, sittings, historical route changes, court-enforcement routes and Indigenous legal
orders are outside this first catalogue. An absent arrow is not a legal conclusion that no remedy
exists.

## Reading and using the view

The opening overview shows the four BC/national court institutions. A pathway selector focuses on
a named type of matter, such as small claims, adult summary convictions, family orders, a CRT
decision, workers’ compensation or property assessment. The directory searches names, acronyms
and subjects. An ambiguous abbreviation such as BCSC retains both the Supreme Court and Securities
Commission, with their full names visible.

Select a body to inspect its role, topics, source evidence and connections. Select an arrow or
route-list card to inspect the route's conditions and official guidance. Colours, line styles and
text identify six processes:

| Type | Meaning in this catalogue |
| --- | --- |
| Appeal | A court appeal with the eligibility and permission rules stated on that edge |
| Statutory appeal | A specifically identified statutory tribunal or court appeal |
| Judicial review | Court review under the applicable legal standard; distinct from a fresh hearing or ordinary appeal |
| Internal review / reconsideration | Limited reconsideration or review within the institution; self-loops remain part of that body |
| Independent administrative review | The assessment complaint to an independent Property Assessment Review Panel |
| Stated case | The PAAB route asking the court to decide a question of law |

Graph buttons are keyboard controls; the route list offers the same substantive connections in
reading order. Pan, scroll and zoom inspect the diagram. Share links retain the pathway, selected
body/route, scope, search and graph/list mode. JSON export carries the displayed institutions,
routes, qualifications and referenced evidence. Search edits replace the current history entry;
selections make a new entry for Back/Forward navigation.

## Legal distinctions the model preserves

### Institutions are different from case paths

The [BC courts' overview](https://www.bccourts.ca/about_the_courts/) describes three levels in BC
and separate federal courts with jurisdiction in the province. Provincial Court and BC Supreme
Court both conduct trials, while the Court of Appeal reviews eligible decisions. Court level is
not a general ranking of how serious every case is. Tribunals have statutory responsibilities;
they are not an extra court level beneath Provincial Court.

The graph therefore never calculates a shortest path or treats institutional reachability as
proof of appeal rights. Every scenario lists its exact route IDs. Clicking an institution while
inspecting a case example preserves that example's route set, including in the details panel.
Exploring all routes for the institution is a separate, explicit action.

### Small claims and different criminal/family routes

Under [Small Claims Act sections 5, 12 and 13](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96430_01),
the depicted appeal applies to an order allowing or dismissing a claim after a Provincial Court
judge's trial. The BC Supreme Court decision under section 13 cannot continue to BCCA through the
ordinary civil-appeal edge. The example stops there. This does not purport to rule out every
exceptional remedy or Supreme Court of Canada jurisdiction in a particular case.

The [Provincial Court's appeal guidance](https://provincialcourt.bc.ca/navigating-court-case/information-all-types-cases/appeals-and-complaints/appeals-and-judicial-reviews)
distinguishes direct indictable appeals to BCCA from the ordinary summary-conviction route through
BC Supreme Court. A second summary-conviction appeal has its own law-alone and leave conditions
under [Criminal Code section 839](https://laws-lois.justice.gc.ca/eng/acts/C-46/section-839.html).
Youth examples have separate statutory qualifications and a distinct SCC leave edge.

[Family Law Act section 233](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/11025_10)
excludes interim Provincial Court orders. Child-protection cases use their own statute and
further-appeal conditions. The small-claims, ordinary family and child-protection rules are not
interchangeable. The traffic/bylaw example shows the first eligible court appeal and expressly
excludes municipal administrative adjudication.

### Current tribunal routes and specialized exceptions

The [CRT's current guidance](https://civilresolutionbc.ca/help/what-is-a-judicial-review/) directs
court challenges to judicial review in BC Supreme Court. Its former small-claims objection route
to Provincial Court is not a current appeal connection. The [CRT annual report for 2022–2023](https://civilresolutionbc.ca/wp-content/uploads/CRT-Annual-Report-2022-2023.pdf)
records the July 1, 2022 change. Enforcement of an order is a different process.

WorkSafeBC, its Review Division and WCAT remain separate stages, with exclusions and a direct
route for specified WorkSafeBC decisions. WCAT reconsideration and judicial review are distinct;
the model does not impose one universal internal-review sequence on every tribunal.

FAC statutory appeals use the current [Forest and Range Practices Act section 140.7](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02069_01#section140.7),
not the repealed Forest Act section 150. FAC, PAAB stated cases and BCFIRB farm-practices cases
each have their own qualified onward BCCA edge. The [PAAB explanation](https://www.assessmentappeal.bc.ca/other-guides-resources/information-sheets/stated-cases/)
also distinguishes stated cases from judicial review of other kinds of decision.

The criminal-law [BC Review Board](https://www.bcrb.ca/appeals/) routes eligible dispositions to
BCCA, while the civil Mental Health Review Board has a different jurisdiction and review route.
The [Securities Commission](https://www.bcsc.bc.ca/hearings/hearing-resources/representing-yourself)
also has a direct BCCA route, subject to leave and statutory exclusions.

Federal review does not always start in Federal Court. CIRB demonstrates the direct FCA route in
[Federal Courts Act section 28](https://laws-lois.justice.gc.ca/eng/acts/F-7/section-28.html).
The immigration example uses the certified-question rule for an ordinary further appeal, rather
than silently using the generic Federal Court appeal edge. Tax Court appeals and military appeals
have separate branches. National appeals carry the [SCC's leave requirements and exceptions](https://scc-csc.gc.ca/about-apropos/work-travail/judicial-judiciaire/).

## Implementation and maintenance

| File | Responsibility |
| --- | --- |
| `src/courts/courtCoreData.js` | Court institutions, core routes, court scenarios and official sources |
| `src/courts/tribunalData.js` | BC tribunals, federal/military context, conditional routes and sources |
| `src/courts/courtsData.js` | Combined catalogue, abbreviations and review date |
| `src/courts/courtsModel.js` | Scope/search, one-hop focus, explicit scenarios, URL state and evidence-bearing export |
| `src/courts/courtBodyLinks.js` | Small two-way identity index used by the Government view without loading court data |
| `src/courts/courtsPlaceKeys.js` | Lightweight query-key list so the site clears court state when changing views |
| `src/courts/CourtsView.jsx` | Controls, directory, details, sources and state synchronization |
| `src/courts/CourtsGraph.jsx` | Diagram placement and accessible node/route controls |

The site loads this view lazily through `viewLoaders.js`. No new application dependency or backend
is required. Existing Government and related-body panels link to the current route view. A link
back uses the Government view's own record resolution rather than forcing every institution into
its related-bodies catalogue.

To extend the catalogue, verify the current official guidance and governing legislation first.
Add a source record with publisher, URL and checked date; add a body only if it is a distinct
institution or clearly named stage. Add separate routes when the statutory basis or eligibility
changes. A common endpoint does not make two processes equivalent. Write a scenario using explicit
route IDs and include an endpoint note when only part of a possible route is represented. Add a
regression test for a legally material restriction. Use current `complete/statreg` BC Laws URLs
and distinguish repealed or point-in-time provisions from current rules.

## Validation

Run `npm run check:courts`. The checks cover record/source integrity, special route restrictions,
scope and acronym search, case-filtered deep links, history, evidence-bearing exports and the
existing Government record mappings. A Vite render check loads the actual lazy view and renders
every body link, route link and scenario, checking that source URLs and route conditions are
present. It also verifies that inspecting BC Supreme Court within small claims does not reveal
an unrelated onward appeal.

This focused check does not run the site's entire asset/deployment pipeline. That pipeline also
builds unrelated vendor applications and font/artwork assets; production deployment continues
to use the repository's existing workflow.

Useful example query strings:

```text
?view=courts
?view=courts&courtScenario=small-claims
?view=courts&courtScenario=workers-compensation
?view=courts&court=forest-appeals
?view=courts&courtRoute=securities-bcca-appeal
?view=courts&courtScenario=federal-labour-review&courtMode=list
```
