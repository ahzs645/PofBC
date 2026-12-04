# Forest Service newspaper notices — August 1946

Clean vector reconstructions of **PAUL BUNYAN / Should Have Written This** and **Hold That Match!**, added to PofBC's British Columbia Forest Service poster collection. Both supplied screenshots were matched to the exact archived newspaper pages.

## Verified publications

| Advertisement | Publication sighting | Printed page | Monthly PDF page |
| --- | --- | ---: | ---: |
| Paul Bunyan Should Have Written This | *The Summerland Review*, Thursday, **8 August 1946** | 6 | 12 |
| Hold That Match! | *The Summerland Review*, Thursday, **22 August 1946** | 7 | 27 |

The [Summerland Museum and Archives newspaper collection](https://www.summerlandmuseum.org/past-summerland-review-issues) provides the source. See [Paul Bunyan in the August PDF](https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf#page=12) and [Hold That Match on page 27](https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf#page=27). Date/page headers and adjacent newspaper material were checked visually.

These dates establish **publication sightings**, not creation, first publication or adoption of the designs. The original printing dimensions and exact metal typefaces remain unidentified.

## Deliverables

| File | Purpose |
| --- | --- |
| [`../../../src/posters/forest-service/paul-bunyan.svg`](../../../src/posters/forest-service/paul-bunyan.svg) | Portable outlined Paul Bunyan master: 616 paths and a regularized printer-rule frame. |
| [`../../../src/posters/forest-service/hold-that-match.svg`](../../../src/posters/forest-service/hold-that-match.svg) | Portable outlined Hold That Match master: 590 paths and complete plain frame. |
| [`paul-bunyan-editable.svg`](paul-bunyan-editable.svg) | Live text version with embedded fonts; 241 text elements. |
| [`hold-that-match-editable.svg`](hold-that-match-editable.svg) | Live text version with embedded fonts; 215 text elements. |
| [`fonts/`](fonts/) | Installable fonts and their individual license/copyright notices. |
| [`review/paul-bunyan-source-and-vector.png`](review/paul-bunyan-source-and-vector.png) | Archived Paul clipping beside the clean vector. |
| [`review/hold-that-match-source-and-vector.png`](review/hold-that-match-source-and-vector.png) | Archived Hold clipping beside the clean vector. |
| [`source/`](source/) | Rebuild scripts, measured layouts, glyph designs, registrations, provenance and validation. |

Neither production SVG contains an image element, live lettering or a rasterized page. The artwork is constructed from paths, rectangles, circles, ellipses and polygons. Paul's frame includes sixteen clipped terminal polygons at its four diagonal joins, alongside the three star ornaments. The original scans remain separate references. Both editable SVGs also contain **zero image elements**.

Working canvases are **1000 × 1810** for Paul and **1000 × 1830** for Hold. These are rectified drawing coordinates, not measured paper sizes. The viewer's default export widths are 10 inches, with proportionate heights of 18.1 and 18.3 inches; these are selected output dimensions.

## Sources and registration

`references/` retains both unchanged supplied WebPs, the complete archival advertisement crops, date/page headers and small crest evidence. The full monthly PDF is not duplicated in this package; its URL and SHA-256 are recorded in `source/provenance.json`.

The source PDF contains overlapping scan segments, including separate headline and crest pieces. Each advertisement was therefore **composed at the source's native 300-dpi scale** before cropping:

- Paul crop: **2367 × 4059 pixels**.
- Hold crop: **2262 × 4096 pixels**.

These crops recover considerably more detail than the screenshots. Hold's crop also recovers its complete bottom border, which was outside the supplied screenshot. No retouching or enhancement was applied to the retained source crops.

Four observed border corners define each projective registration. A fitted scale/translation connects the supplied screenshots to the same archived content, so recorded screenshot measurements can be used consistently. The matrices, corners, sizes and method are in `source/*-registration.json`; PDF crop coordinates are in `references/newspaper-source-crops.json`. The viewer's `.reference.webp` files are rectified archive compositions. Source wear, broken ink and local scan curvature remain visible.

The clean drawing uses straight baselines and regular frames. It does not reproduce dust, missing ink, adjoining newspaper columns or local page distortion.

## Lettering and typography

### Custom heavy headlines

**PofBC Forest Newspaper Display** is a newly drawn partial alphabet. It contains the 18 evidenced glyphs below, plus space:

`! A B H L M N P T U Y a c d h l o t`

The geometry is manually constructed from stems, bowls, counters and Bézier curves. It is **not an automatic trace or an identified historical font**. Repeated letters share glyph geometry; notice-specific widths and positions remain in `source/*-placements.json`.

Overlay refinement corrected the Y position, narrowed U counters, refined the T stem and lowercase a, aligned the t's and adjusted the open c terminals. The source-positioned headline diagnostic improved from 0.8968 to 0.9132 foreground intersection-over-union for Paul, and from 0.8806 to approximately 0.906 for Hold. These are **component alignment diagnostics**, not percentages of historical authenticity or whole-page accuracy. The clean master subsequently straightens local scan slope to a common baseline.

The partial font is useful for these titles. It does not provide an invented full alphabet. The custom source follows the repository's existing terms; no additional license grant or public-domain dedication is made.

### Serif display headings

**PofBC Forest Display Serif Black** is an explicitly renamed **Besley 900** derivative. It lowers basic lowercase x-height from 1040 to 960 while keeping the 1500-unit cap height, and widens the i dot for the strong horizontal fitting required here. It includes the characters used in:

- Should Have Written This
- PREVENT FOREST FIRES
- Department of Lands and Forests

Measured word positions and reviewed character boxes preserve the unusually open spacing in Paul's subtitle and slogan. The department line uses tighter spacing. The original lettering has somewhat different, often more delicate serifs; this remains an **adapted substitute**. Besley's original copyright and SIL Open Font License 1.1 are retained. Sources: [Besley project](https://github.com/indestructible-type/Besley) and [Google Fonts distribution](https://github.com/google/fonts/tree/main/ofl/besley).

### Body, service line and small italic slogan

Native-scale comparisons changed the initial font selection and sizing:

| Role | Final font | Treatment |
| --- | --- | --- |
| Ordinary paragraphs | **Nimbus Roman Bold** | Selected by controlled overlap with natural word metrics. Each paragraph's size comes from measured x-height and ascender profiles; words sit at their registered positions at near-natural width (see below). |
| Large H and D drop capitals | **C059 Bold** | Tested separately inside the original measured footprints; the explicitly placed glyphs remain grouped with their opening paragraphs. |
| Address lettering | **Old Standard TT Bold**, bundled as **PofBC Forest Newspaper Text** | The earlier address treatment is retained. |
| Forest Service identification | **C059 Bold** | Measured word positions and letter spacing; title case in Paul, uppercase in Hold. |
| Hold's italic slogan | **Nimbus Roman Bold Italic** | Reviewed individual ink boxes for PREVENT FOREST; more tightly set FIRES. |
| Tiny government caption | **Libre Franklin Bold**, bundled as **PofBC Forest Newspaper Caption** | A practical substitute at the source's very small size. |

The first proof used Caslon at 13.5-pixel cap height, followed by Old Standard Bold at 12.5 pixels. A follow-up controlled test compared fonts at measured local cap heights while retaining natural word metrics, so individual word stretching could not conceal a mismatch. Nimbus Roman Bold improved the mean soft-Dice overlap across twelve Paul opening words from **0.742 to 0.841**, without horizontal compression. These are diagnostic sample scores, not whole-page accuracy or typeface authentication.

The single-letter measurements first gave Paul's opening an **11.8-pixel** cap height, and its timber and precautions paragraphs **12.5** and **12.6**. Hold's opening, timber and rangers paragraphs had **12.8**, **12.5** and **13.3**. In a balanced sixteen-word Hold test, the calibrated Nimbus treatment scored **0.805**, compared with **0.708** for Old Standard at the matched local sizes.

A later whole-page overlay analysis (`source/registration-refinement.md`) replaced those sizes. It measures each paragraph from x-height and ascender row profiles, which stroke weight does not bias.
- **Paul:** all three paragraphs come out at one size, about **11.6** supplied pixels.
- **Hold:** **12.3**, **12.4** and **12.7**.
- **Width:** each paragraph then takes one horizontal scale between **0.99** and **1.02**, near Nimbus's natural width.
- **Placement:** every body word sits at its registered position on one straight baseline per line, so justification no longer drifts and short last lines are not stretched.

The large **H is explicitly positioned**, as a separate font glyph inside the opening paragraph layer. Its source-derived box is retained: x 105, baseline 383, width 28 and cap height 28 in supplied-image coordinates. The native scan supports that placement. C059 Bold gives a closer H shape in that fixed footprint than the previous Old Standard Bold. Hold's D also uses C059, and its previously oversized width is corrected to the measured working ink box **x 182.667, y 596.444, width 45.333, height 47.556**. Neither initial is an automatic text float.

Paul's **AD has the same capital height as P and B** in the source; it is not reduced to a smaller cap size. Its narrower observed width is fitted separately to **37.333 working units**. The first line then uses observed word starts while the remaining words keep Nimbus's natural metrics. This brings Paul back to its observed x 240 instead of shifting H to compensate for lettering width.

`source/font-refinement.md`, `source/registration-refinement.md`, `source/*-word-registration.json`, `source/paragraph-cap-heights.json`, `source/paul-opening-word-anchors.json` and the refinement review sheets document the current choices. `review/body-font-comparison.png` and `source/body-font-review.md` retain the earlier word-box-normalized study as history. No exact original foundry face is asserted. The service capitals remain approximately 19 supplied pixels for Paul and 20.5 for Hold.

Old Standard and Libre Franklin derivatives retain their OFL notices. C059 and Nimbus Roman are supplied unmodified with the URW copyright, AGPL-3 and font-exception text. See [`fonts/README.md`](fonts/README.md) for individual files and source links.

## Arms, caption and ornaments

The related heraldic component comes from PofBC's manually reconstructed **1960 Provincial Museum report engraving**, printed in 1961, through the held Rule of the Road component. It preserves the stag/ram supporters, shield, crowned lion and motto arrangement. **The exact 1946 engraved printing block is not established.** Reusing the later documented specimen does not date either advertisement to 1960 or 1961.

For a closer small-print weight, black graphic strokes are multiplied by 1.4 with a 0.45-component-unit minimum. Existing fills, white strokes and the motto-letter groups are preserved. This is a bounded rendering adjustment, not an invented black silhouette or claim to have recovered the 1946 engraving.

The two small external lines are an editorial reading of the clearer archive scan:

```text
THE GOVERNMENT OF
THE PROVINCE OF BRITISH COLUMBIA
```

Some source letters are degraded. They are regularized in the reconstruction. The crest caption and the motto inside the related engraving have separate provenance.

Paul has **three five-point stars** and a frame made of short printer-rule marks. At all four corners, shortened bars meet along a **45-degree white mitre seam**. The seam is 2.8 working units across, approximately 21% of the 13.4-unit band width, following the ratio in the clearer supplied corner detail. The output consists of full rectangles and geometrically clipped terminal polygons, with no masks, clipping paths or white overpainting. The source's damaged ink and individual mark phase are regularized. See `review/paul-bunyan-border-refinement.png`, `review/paul-bunyan-border-corners.png` and `source/border-geometry.json`.

Hold has a **solid circular bullet** and a plain frame. Both carry their printed Department of Lands and Forests identification and Parliament Buildings/Victoria address.

## Rebuilding and editing

From the repository root:

```bash
python artwork/posters/forest-service-newspaper-notices/source/build_headline.py
python artwork/posters/forest-service-newspaper-notices/source/build_display_serif.py
python artwork/posters/forest-service-newspaper-notices/source/refine_registration.py
python artwork/posters/forest-service-newspaper-notices/source/build.py
python artwork/posters/forest-service-newspaper-notices/source/validate_fonts.py
python artwork/posters/forest-service-newspaper-notices/source/audit_drop_caps.py src/posters/forest-service/paul-bunyan.svg --json artwork/posters/forest-service-newspaper-notices/source/drop-cap-validation.json
python artwork/posters/forest-service-newspaper-notices/source/audit_hold_drop_cap.py src/posters/forest-service/hold-that-match.svg --json artwork/posters/forest-service-newspaper-notices/source/hold-drop-cap-validation.json
python artwork/posters/forest-service-newspaper-notices/source/validate_border.py
node --test src/posters/catalogue.test.js
```

The build uses Python, FontTools, NumPy, Pillow and PyMuPDF; the independent drop-cap bounds audit also uses Inkscape. Held upstream sources are read from `artwork/notices/rule-of-road/fonts/`. The three unmodified URW OTFs and the generated display fonts are supplied in this package. `prepare_layout.py` records the measured transcription, paragraph size/width calibrations and opening word anchors; ordinary edits can be made directly in `source/*-layout.json`. More detailed word/letter positions are in `source/*-word-boxes.json`.

`refine_registration.py` refits two things against a plainly justified build, so rerunning it reproduces its output:
- the smooth page-warp correction stored as `working_refinement` in `source/*-registration.json`;
- the body word positions, paragraph sizes and display-line shifts in `source/*-word-registration.json`.

Run it again after changing a layout, and then rebuild. The production build creates both SVG forms, the rectified viewer references, source/vector sheets, ink overlays and structural validation. It reads source pixels only for reference preparation and review. Glyph geometry is built from manually authored paths, fonts and the held vector component.

For desktop text editing, install the supplied TTF/OTF files before opening an editable SVG. Embedded fonts support compatible SVG viewers; desktop editors vary in their treatment of embedded font data. Display text is positioned by word or letter to retain the source spacing, so substantial wording changes require reflow. Use the outlined masters for consistent appearance without font installation.

Layer prefixes are `pb-` and `hm-`. Shared layer names include `paper`, `border`, `crest`, `headline`, `opening`, `timber`, `action`, `ornaments`, `issuer` and `address`. Paul adds `subhead` and `precautions`; Hold adds `rangers`.

## Viewer and verification

Both objects are integrated into the Forest Service collection, source comparison, story panels, related-object links, filtering and exports:

- `?view=posters&poster=paul-bunyan`
- `?view=posters&poster=hold-that-match`

The current catalogue suite passes **37 tests**, including the updated poster/sticker collection structure. Structural verification checks unique IDs, named layers and the absence of image/live-text elements in the outlined masters. The original browser verification covers all 19 selectable artwork parts, both source comparisons, SVG exports, fonts, gallery/viewer themes and mobile layouts. See `source/validation.json`, `source/browser-validation.json` and `source/refinement-catalogue-validation.json` for their respective scopes.

The refinement was checked again in the actual viewer: both opening paragraphs, the four other revised body panels, source overlays, mobile layout and SVG downloads. All used embedded font families, weights and styles load and match the packaged font bytes; their character maps cover every used character. Outlined and editable contours agree within the small rasterization differences recorded in `source/refinement-browser-validation.json`. Independent rendered-bounds checks verify both drop caps; deliberately colliding or detached initials fail. The border check verifies all four white diagonal seams and rejects the previous square overlap. Reports and source/before/refined proofs are held with the artwork.

These are documented reconstructions of historical advertisements, not original production files or current fire-safety notices.
