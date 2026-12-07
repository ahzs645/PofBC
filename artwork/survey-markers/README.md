# British Columbia survey markers

![Survey markers collection in the PofBC application](collection-preview.png)

Nine specimen/base-face reconstructions, presented as seven face configurations at
`?view=survey-markers`. Two pairs share a manufactured face and differ in their specimen stamps:
Chuwhels/Grand Forks and the supplied 2000 cap/Blue River. Each full face has a bronze interpretation
and a monochrome SVG. Three modern lettering-and-crown masters and three individual crown drawings
bring the downloadable bundle to **24 SVGs**.

These are photographic reconstructions, not recovered factory vectors. All lettering is outlined;
crowns are manually constructed for their references. The SVGs contain native geometry and embedded
provenance, with no raster image, live text, external font or external artwork dependency.

## Collection and organization connections

| Collection record | Evidence retained | Organization connection |
| --- | --- | --- |
| `branch-1948` | Flora Peak Survey Branch cap; rounded crown, 1948, 543 and 272 | Survey Branch / Department of Lands and Forests, opened at 1948 |
| `legal-1951` | Supplied elaborate-crown cap; 1951 and 2301; unreadable lower number omitted | Surveyor General / Department of Lands and Forests, opened at 1951; later LTSA administration |
| `legal-1963` | Chuwhels angular-crown cap; 1963, 1 and 407 | Surveys and Mapping Branch / Department of Lands, Forests and Water Resources, opened at 1963; later LTSA |
| `legal-1971` | Grand Forks specimen of the angular face; its own stamps and strokes | The same department, opened at 1971; later LTSA |
| `legal-2000-srw` | Supplied open-centre legal cap; 2000, SRW and the faint number read as 586 | Office of the Surveyor General / Crown Land Registry Services / Ministry of Environment, Lands and Parks, opened at 2000; later LTSA |
| `legal-2016-blue-river` | Blue River specimen of the open-centre face; 2016 and its field stamps | Surveyor General / LTSA |
| `legal-modern-solid` | Undated product reference; incomplete factory prefix 20 | Functional connection to the present Surveyor General / LTSA administration |
| `control-round-2001` | Round tablet with 92H0888 and a separate 2001 stamp | GeoBC as present control-network records custodian; original issuer and installation date unresolved |
| `control-square` | Undated rounded-square base face, without invented station stamps | Functional connection to GeoBC’s control-network records |

The historical ministries and LTSA show reverse **Survey markers** cards on their existing pages.
The GeoBC connection is external because the repository has no separate GeoBC organization record.
Professional association ABCLS and product-reference supplier Harrington are sources, not presumed
issuers of every marker. Organization links do not identify a particular installer or manufacturer.

The normal `yyHxxxx` control-tablet convention would make the `92` prefix point to 1992. Its relation
to the extra `2001` stamp needs the station record. The stable record ID and filename containing
`2001` identify the photographed inscriptions; neither assigns an installation date.

## Sources and reconstruction limits

Full photographic attributions and specimen notes are in [historic-notes.md](historic-notes.md),
[modern-notes.md](modern-notes.md), and the two JSON manifests. The user-supplied photographs are not
republished; their photographer and locations are unrecorded. Reference-photo crops and comparison
sheets used during inspection are not part of the public bundle.

The crowns, spacing and letterforms interpret worn, sometimes oblique photographs. Liberation Sans
is a disclosed substitute, not an identification of the casting or stamping typeface. Bronze colours
are illustrative. Normalized circles, square corners and export sizes are not measured dimensions.
The year stamped on a specimen is not an adoption date for the crown, lettering or cap design.

The aluminium-cap family and ancillary witness/locator plates remain explicit reference leads in
the collection. The illustrated historical sources also document wood, stone, iron-bar, lead-plug,
rock, concrete and reinforcing-steel constructions. A different anchor does not by itself establish
a new cap face. No unreadable aluminium face or unverified numbered square specimen is invented.

Primary organizational and technical evidence is attached to individual records in
[`organizations.js`](../../src/survey-markers/organizations.js) and
[`catalogue.js`](../../src/survey-markers/catalogue.js), including:

- [LTSA, History of the Surveyor General](https://ltsa.ca/professionals/surveyor-general/history-of-the-surveyor-general/).
- [Surveyor General Circular Letter 253, 1975](https://ltsa.ca/wp-content/uploads/2020/10/CL-253_INACT.pdf), contemporary branch/department and post-supply evidence.
- [Circular Letter 405, 1999](https://ltsa.ca/wp-content/uploads/2020/10/CL-405_Signed.pdf) and [407, 2001](https://ltsa.ca/wp-content/uploads/2020/10/CL-407_INACT.pdf), the reporting chain around the 2000 specimen.
- [Circular Letter 423, 2005](https://ltsa.ca/wp-content/uploads/2020/10/CL-423_Signed.pdf), LTSA operations from 20 January 2005.
- [Integrated Survey Area Program](https://ltsa.ca/professionals/surveyor-general/integrated-survey-area-program/), the GeoBC/GeoNetBC records connection.
- [MASCOT field descriptions](https://a100.gov.bc.ca/pub/mascotw/public/desc_form.html), fields 3 and 15, tablet identifiers and installation-date limitations.

## Files and rebuilding

- `public/survey-markers/`: the 24 standalone downloadable SVGs.
- `artwork/survey-markers/*-manifest.json`: source evidence, limitations, fonts and selectable SVG groups.
- `artwork/survey-markers/source/`: deterministic Python generators and the unchanged OFL font inputs.
- `src/survey-markers/`: catalogue, parts, organization mapping and object-view integration.

From the repository root, with Python 3.10+:

```sh
python3 -m pip install -r artwork/survey-markers/source/requirements.txt
node scripts/build-survey-markers.mjs
node scripts/build-survey-markers.mjs --check
node --test src/survey-markers/surveyMarkers.test.js
```

The first command prepares fontTools 4.61.1. The build uses bundled Liberation Sans 2.1.5 Regular and
Bold from `source/source-fonts/`; their complete copyright and SIL Open Font License notice are
included. It performs no network calls and needs no reference images. `--check` regenerates into a
temporary directory and compares all SVG and manifest bytes without changing the checkout. `PYTHON`
can select a different Python executable. The public SVGs need no Python or fonts to render.

The browser regression check uses the real application under `/PofBC/`, with Playwright available:

```sh
CHROMIUM_EXECUTABLE_PATH=/path/to/chromium node scripts/check-survey-markers-render.mjs
```

It checks every detail, all 18 full-face downloads, viewer SVG export, the specimen selector,
historical and LTSA navigation in both directions, light/dark collection rendering, mobile sizing,
and browser Back/Forward. Screenshots and its report go to ignored `tmp/survey-marker-checks/`.

To add a specimen, extend the matching generator and its source record, rebuild, then register the
record and series membership in the catalogue. Use `variantOf` only when it is another specimen of
an existing face. Add dated historical authority or clearly labelled present-custodian links in
`organizations.js`; reverse organization cards are derived from that same mapping. The unit check
resolves historical links against the actual government snapshot for their stated year.
