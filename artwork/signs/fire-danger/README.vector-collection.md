# B.C. Fire Danger — Interactive Vector Collection

Prepared 1 December 2026. This collection contains **15 documented visual variants**: fourteen rating designs and one single-condition fire-day notice. It extends the earlier research set with six additional documented designs.

## Open and explore

Open `BC_Fire_Danger_Vector_Atlas.html` in a modern browser. It is self-contained and works offline. Source links are the only features that require an internet connection.

- Select a design on the evidence timeline or in the gallery. Previous/Next, the timeline slider, and Play timeline offer alternative ways to move through the collection.
- Select a danger label or click its part of the vector artwork. Cycle ratings runs once through that design's own labels.
- Switch between Vector, Source picture, Side by side, and Overlay. The overlay opacity slider compares the reconstruction with a manually perspective-aligned photograph. Match source pointer restores the photographed indicator setting.
- Independent controls expose the ranger-station and district boards, campfire/closure panels, the 1938 notice, and Lantzville's separate water stage. Changing the fire-danger rating does not automatically change these separate messages.
- Download SVG exports the current design, rating and panel options with embedded font subsets and provenance metadata.

The overlay matches each default composition. When a context panel is hidden or added, it is disabled until the original composition is restored. Source pictures retain the setting photographed; the movable reconstruction can show other labels.

## What is included

| Folder or file | Contents |
| --- | --- |
| `BC_Fire_Danger_Vector_Atlas.html` | Complete interactive collection, source images and overlays |
| `BC_Fire_Danger_All_Variants.svg` | All 15 designs on one vector comparison sheet; lettering outlined |
| `BC_Fire_Danger_Vector_Overview.png` | Raster preview of that comparison sheet |
| `svg/` | 15 default SVGs; text remains editable where the renderer uses text, with font subsets embedded |
| `svg-outlined/` | The same 15 default SVGs with lettering converted to paths |
| `svg-states/` | 61 individual danger settings plus the displayed 1938 notice: 62 SVG files |
| `reference/` | The 15 reference photographs, document illustrations or production proofs |
| `registered/` | Perspective-aligned versions used for the overlays |
| `catalogue.json`, `source-manifest.json` | Source URLs, evidence dates, limitations and registration details |
| `source/` | Readable application code, three SVG renderers, bundled assets and build scripts |
| `research-notes/` | Additional research and native-vector extraction notes |
| `original-community-artwork/` | Original Migration Design package, including its production and sharing notes |
| `font-licenses/` | Notices for the embedded Nimbus/URW and Liberation font subsets |
| `validation/` | Browser interaction checks and SVG integrity checks |

The two default SVG folders duplicate the same 15 designs in two editing formats. The state folder contains alternative indicator positions, not 62 historically different signs. Optional context-panel combinations can be exported from the atlas.

## Evidence timeline

| Evidence date | Variant | Distinguishing feature |
| --- | --- | --- |
| July 1938 | Forest Service fire-day notice | Single extreme-danger notice; no movable scale |
| 1960s, exact year unresolved | Deer Lake ranger station | **Low / Moderate / Average / High / Extreme** |
| September 1962 | Surrey Hall 13 / Smokey display | Five compartments; fifth label unreadable in the available image |
| April 2008 | Queen Charlotte Forest District | Four-box topper over a wooden district board |
| November 2010 | Lantzville | Fire rating, fire-ban message and water-stage panel on one noticeboard |
| July 2016 | Lower Seymour Conservation Reserve / Metro Vancouver | Five columns over a continuous colour gradient, with local instructions above |
| Published February 2017 | Forest Service flame header, McKinley Landing | Reporting header and separate four-box scale |
| Published 2017; capture date unresolved | Forest Service Smokey header | Smokey mascot alongside the reporting message |
| 24 September 2019 | Lake Cowichan | Five-box production proof beginning with Very Low |
| © 2021; files exported March 2022 | Port Renfrew / Migration Design | Original vector artwork and original pointer geometry |
| 2022 | FireSmart BC | Four-sector educational campaign dial |
| 6 July 2023 publication | Kamloops | Reporting header with four rectangular danger boxes |
| 12 July 2024 photograph | Golden Ears | Four-box board; optional separate closure / no-campfires panel |
| 5 June 2025 photograph | Vernon | Installed roadside semicircular dial and white pointer |
| Undated | BC Archives I-19233 ranger station | **Nil / Low / Moderate / High / Extreme**, with station board |

The dates identify surviving evidence. They do not establish introduction, replacement or retirement dates. Multiple designs coexisted, and a publication may reproduce an older sign. The undated I-19233 example is kept separate from the dated sequence. The collection documents examples found during this research; it is not an exhaustive inventory of every B.C. installation.

## Fidelity and interpretation

Most artwork is a source-based vector reconstruction. It preserves the observed layout, category wording, broad colours and pointer mechanism, while approximating some lettering, emblems and small details. Manual photo registration is a comparison aid, not a measured certification of exact reproduction.

- The 1938 notice reuses the existing PofBC reconstruction and fitted reference image. It is not an original ministry vector master.
- The Forest Service oval is an existing interpretive PofBC reconstruction. Some appearances, logo marks and the Smokey mascot are simplified or reconstructed; the source pictures remain available for comparison.
- Deer Lake, Surrey and Queen Charlotte use grayscale because their available evidence does not establish the original paint colours. Colour has not been invented for those examples.
- Deer Lake's photographed **Average** label is retained. The atlas does not replace it with a modern category.
- Surrey's fifth category is left blank in the artwork and labelled Unresolved in the controls. It is not confidently transcribed as Extreme.
- The Golden Ears photograph crops most of the Low compartment. The full low compartment is an inferred completion, and the missing reference area stays blank in the overlay. The optional closure panel is a reconstruction of the source-associated separate panel.
- Lake Cowichan is a production proof; its presence does not establish that the sign was installed.
- FireSmart's dial is an educational/campaign illustration; its use does not establish a province-wide Ministry roadside sign standard.
- Metro Vancouver's displayed instructions are historical local sign text. They are not a statement of current province-wide restrictions.
- The Migration sign uses the original sign's 89 vector paths and the original pointer contour and drilled hole. Its optional yellow campfire-ban panel is reconstructed separately.

Each design has its own literal category list. Nil and Very Low are not silently treated as interchangeable. When changing designs, the atlas preserves a selected label only if that label exists in the destination design; otherwise it returns to the destination's source setting and explains the change. Numeric industrial danger classes and current operational thresholds are outside this visual collection.

## Sources and rights

Every design links to its documented source in the atlas and in `catalogue.json`. This collection is research and reconstruction; it is not an official current Ministry sign kit or current danger advisory. Original photographs, logos, government materials and third-party artwork retain their respective provenance and rights. Inclusion is not a blanket grant of republication rights.

**Migration Design © 2021:** the original community design was shared free and is **not to be sold**. Preserve the original notes included with its files. No commercial Interstate font software is included; original lettering is already outlined. The editable reconstruction renderers use approximating Nimbus Sans Narrow and Liberation Sans font subsets where an original typeface could not be established. Those font licenses are included.

Existing PofBC assets were reused read-only for this collection. This package does not modify or integrate changes into the PofBC repository.

## Rebuild the application

The delivered atlas does not need a build step. To change its source:

1. Work inside `source/` with Node.js and Python 3 available.
2. The Python builder requires Pillow, NumPy and fontTools. Font subsets and source images are already included, so no online font retrieval is needed.
3. Run `node export_catalogue.mjs`, then `python build_atlas.py`.
4. The rebuilt standalone atlas is written to `source/dist/BC_Fire_Danger_Vector_Atlas.html`. A compact inline fragment is also written there. Set `BC_ATLAS_INLINE_PATH` to override the fragment destination if required.

`app.js` controls selection, playback, options and downloads. `signs.js`, `historical-signs.js`, and `extra-modern-signs.js` render the 15 vector families. `registrations.json` controls source alignment and uses portable paths into the reference folder. Changing a sign's proportions may require updating its registration.

## Verification

The completed application was run in headless Chromium. Checks covered all 15 design selectors, all 61 rating positions, all 15 source overlays, SVG download, category-wording transitions, independent ban controls, keyboard focus, and layouts at 1200 and 390 pixels. No JavaScript errors, duplicate document IDs or horizontal overflow were observed in those checks. The 1938 notice has a separate display control rather than a rating selector.

The 15 default SVGs, 15 outlined copies and 62 state SVGs were parsed as XML and checked for duplicate IDs and raster-image elements. The outlined copies and the comparison sheet contain no SVG text elements. All artwork remains vector; reference photographs exist only in the comparison views and reference folders.
