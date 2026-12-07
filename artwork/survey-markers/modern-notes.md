# British Columbia survey-marker vector reconstructions

This package contains **five full-face examples in three lettering/crown design families**, each with a material-colour interpretation and a black-and-white counterpart. There are also three transparent identity-only masters and three individual crowns. All 16 SVGs are genuine vector artwork: lettering is outlined into paths; no raster image or external font is embedded.

These are **labelled reconstructions**, not original government artwork, verified factory drawings, or exact typographic facsimiles. The photographs establish observed faces and stamps. They do not establish the dates on which the face designs were adopted. Material colours, perspective normalization, small crown contours, letterforms, and dimensions remain approximate.

## Full-face files

Each filename below has a matching `-monochrome.svg` counterpart, inserted immediately before `.svg`.

| Catalogue ID | Material-colour SVG | What it preserves |
|---|---|---|
| `legal-2000-srw` | `bc-legal-survey-modern-2000-srw-reconstruction.svg` | User's open-centre legal cap, `2000`, `SRW`, `586`, two boundary-direction marks. |
| `legal-modern-solid` | `bc-legal-survey-modern-solid-reconstruction.svg` | Solid circular legal-cap master, with the observed incomplete factory year prefix `20`; no complete date is invented. |
| `control-round-2001` | `bc-control-survey-round-2001-92h0888-reconstruction.svg` | Round control cap, separate `2001` and `92H0888` markings, distinct angular crown. |
| `control-square` | `bc-control-survey-square-reconstruction.svg` | Rounded-square control tablet, a distinct linear crown, point and `BC CONTROL / SURVEY` legend; no specimen identifier is added. |
| `legal-2016-blue-river` | `bc-legal-survey-modern-2016-blue-river-reconstruction.svg` | Blue River open-centre cap: `2016`, `1`, `BLK B`, `3279`, `R`, `878`, crossed direction marks. This is a stamp variant of the modern circular legal family. |

The 2000 specimen's faint final number is transcribed as **586** after rotating the supplied photograph upright. That reading should be checked against a survey plan before assigning a surveyor's identity. The cap mounting shafts are not visible; a face reconstruction cannot establish a physical post type.

## Transparent reusable artwork

- `bc-survey-modern-circular-legal-identity-reconstruction.svg`
- `bc-survey-circular-provincial-control-identity-reconstruction.svg`
- `bc-survey-rounded-square-provincial-control-identity-reconstruction.svg`
- `bc-survey-modern-legal-loop-crown-reconstruction.svg`
- `bc-survey-round-control-angular-crown-reconstruction.svg`
- `bc-survey-square-control-linear-crown-reconstruction.svg`

The identity masters omit material bodies, mounting centres, dates and specimen stamps. Their crowns and lettering are the reconstructed marks on objects, not a claim that they were standalone agency logos. The three crown geometries are drawn separately from observed reference features; no generic heraldic crown was substituted.

## Sources and credit

### Modern legal, 2000 / SRW / 586

The user-supplied photograph `486150976_10233260182959826_6737217627393475211_n.jpg`, inspected upright. Its original photographer and photograph date were not provided. `2000` is a visible specimen stamp, not the photo date or adoption date.

### Solid circular legal and rounded-square control master

[Harrington Industries survey products](https://harringtonindustries.com/survey.php), [product photograph](https://harringtonindustries.com/images/brasscaps2.jpg), undated; consulted 6 December 2026. The product photograph is small and partly occludes the solid circular cap. The modern loop crown and unobstructed parts of that family are supplemented by the user's clearer photograph. Exact equivalence of the solid-cap crown die is unverified. Square corner radius, crown strokes and letter proportions are approximate.

### Round control, 2001 / 92H0888

[British Columbia Control Survey marker](https://commons.wikimedia.org/wiki/File:British_Columbia_Control_Survey_marker.jpg), photograph by **waferboard**, 1 September 2011, licensed [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Original image](https://live.staticflickr.com/6177/6179647348_4048b8f73b_o.jpg). The reconstruction changes colour, perspective, contours and typography while retaining the observed arrangement and stamps. The identifier `92H0888` and separate stamp `2001` are both preserved. The normal MASCOT identifier pattern would indicate 1992, but its relationship to the `2001` stamp is unresolved. **No installation date is assigned without the station record.** The stable filename containing `2001` identifies the visible artwork, not an asserted installation date.

### Blue River, 2016 / 878

[British Columbia Legal Survey Marker 878, Blue River, BC](https://www.waymarking.com/waymarks/wm12K6A_British_Columbia_Legal_Survey_Marker_878_Blue_River_BC), contribution by **ScroogieII**, posted 8 June 2020. [Reference photograph](https://s3.amazonaws.com/gs-waymarking-images/004d8e51-e483-4a80-830d-4241c110a932_d.jpg). `2016` is the specimen stamp, distinct from the posting date.

Original photographs are inspection references, not embedded in the artwork. Do not publish the `references/` or photo-comparison working files as source artwork. No licensing claim is made for the source photographs beyond the licence explicitly given above.

### Variants deliberately not drawn

The Piccolo `97H2176` and Coquitlam `94H1603` tablets have leads in the research, but a legible photograph was not available to this reconstruction step. Textual transcription alone was not used to invent a specimen's layout or crown. These remain documentation gaps, not additional completed drawings.

## Fonts and deterministic generator

All letterforms are **approximations using Liberation Sans 2.1.5 Regular and Bold**, manually fitted in width, spacing and arc position. This is not an identification of the original die or hand-stamp font. The SVGs require no installed fonts to display or export.

The unchanged source fonts are bundled under `source/source-fonts/`, with their full copyright/licence notice in `source/source-fonts/LICENSE.txt`. Font software is licensed under the **SIL Open Font License 1.1**. Font source: [Liberation Fonts](https://github.com/liberationfonts/liberation-fonts). The manifest and each full SVG record the font-file SHA-256 hashes and versions.

The generator uses Python 3.10 or newer and **fontTools 4.61.1**. To rebuild from the repository root:

```sh
python3 -m pip install -r artwork/survey-markers/source/requirements.txt
node scripts/build-survey-markers.mjs
node scripts/build-survey-markers.mjs --check
```

Its default font path is `source-fonts/` beside the generator. `--font-dir`, `--output` and `--manifest` are available overrides. The build date is a fixed metadata value, not the wall clock, and there are no network calls or random choices. The repository build writes artwork to `public/survey-markers/` and source/provenance and part selection data to `artwork/survey-markers/modern-manifest.json`.

## UI interface

Full faces and identity masters have `viewBox="0 0 1000 1000"`. Individual crowns use `viewBox="0 0 240 180"`. The manifest gives padded `[x, y, width, height]` selection bounds and exact SVG IDs for each part. Main groups include `body`, `outer-name`, `crown`, `date`, `center`, `separators`, `boundary-lines`, and each visible stamp where applicable.

For example, the material 2000 cap has `legal-2000-srw-crown`; its monochrome counterpart has `legal-2000-srw-monochrome-crown`. The date group has separately outlined `date-prefix` and `date-suffix` child groups when a full year is visible. These retain the two-digit prefix/suffix distinction without claiming a particular manufacture process.

## Visual and structural review

The first rendered pass had ring lettering too close to the rim. The second pass reduced and inset the lettering; shifted the modern `SURVEY` arc and crown toward their observed positions; increased the square tablet's letter height to match the source proportions; and moved Blue River `3279` clear of the collar. The generator preserves each stamp group separately.

The working contact sheets and QA report were used for structural checks, duplicate-ID checks, part presence/bounds, font independence, legend clearance, and a deterministic rebuild comparison. Reference-photo working files are not published. The repository’s unit checks, build comparison and browser regression script preserve the integration checks. The geometries were visually compared with the photographs, but this is not a dimensional survey or a pixel-exact restoration. Small uncertain details are retained as approximations rather than asserted as official artwork.
