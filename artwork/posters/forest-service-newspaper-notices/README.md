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

Neither production SVG contains an image element, live lettering or a rasterized page. The artwork is constructed from paths, rectangles, circles, ellipses and three star polygons. The original scans remain separate references. Both editable SVGs also contain **zero image elements**.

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
| Ordinary paragraphs and drop capitals | **Old Standard TT Bold**, bundled as the renamed Latin subset **PofBC Forest Newspaper Text** | Paragraph capitals measure approximately 12.5 supplied-screenshot pixels; source line breaks and justification are retained. |
| Forest Service identification | **C059 Bold** | Measured word positions and letter spacing; title case in Paul, uppercase in Hold. |
| Hold's italic slogan | **Nimbus Roman Bold Italic** | Reviewed individual ink boxes for PREVENT FOREST; more tightly set FIRES. |
| Tiny government caption | **Libre Franklin Bold**, bundled as **PofBC Forest Newspaper Caption** | A practical substitute at the source's very small size. |

The initial Caslon proof at 13.5-pixel body cap height was too large and crowded. Native-source capitals measured approximately 12.5 pixels, and Old Standard Bold better reproduced the narrower ordinary-letter rhythm. The correction restored the larger spaces between words. The service capitals use approximately 19 pixels for Paul and 20.5 for Hold.

`review/body-font-comparison.png`, `source/body-font-review.md`, `source/body-font-metrics.json` and `source/measured-cap-heights.json` document the comparison. Candidate words were normalized to observed ink boxes; overlap and ink ratios are selection aids, not typeface authentication. No exact original foundry face is asserted.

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

Paul has **three five-point stars** and a frame made of short printer-rule marks. Hold has a **solid circular bullet** and a plain frame. Both carry their printed Department of Lands and Forests identification and Parliament Buildings/Victoria address.

## Rebuilding and editing

From the repository root:

```bash
python artwork/posters/forest-service-newspaper-notices/source/build_headline.py
python artwork/posters/forest-service-newspaper-notices/source/build_display_serif.py
python artwork/posters/forest-service-newspaper-notices/source/build.py
node --test src/posters/catalogue.test.js
```

The build uses Python, FontTools, NumPy, Pillow and PyMuPDF. Held upstream sources are read from `artwork/notices/rule-of-road/fonts/`. The two unmodified URW OTFs and the generated display fonts are supplied in this package. `prepare_layout.py` records the initial measured transcription and final cap-height adjustments; ordinary edits can be made directly in `source/*-layout.json`. More detailed word/letter positions are in `source/*-word-boxes.json`.

The production build creates both SVG forms, the rectified viewer references, source/vector sheets, ink overlays and structural validation. It reads source pixels only for reference preparation and review. Glyph geometry is built from manually authored paths, fonts and the held vector component.

For desktop text editing, install the supplied TTF/OTF files before opening an editable SVG. Embedded fonts support compatible SVG viewers; desktop editors vary in their treatment of embedded font data. Display text is positioned by word or letter to retain the source spacing, so substantial wording changes require reflow. Use the outlined masters for consistent appearance without font installation.

Layer prefixes are `pb-` and `hm-`. Shared layer names include `paper`, `border`, `crest`, `headline`, `opening`, `timber`, `action`, `ornaments`, `issuer` and `address`. Paul adds `subhead` and `precautions`; Hold adds `rangers`.

## Viewer and verification

Both objects are integrated into the Forest Service collection, source comparison, story panels, related-object links, filtering and exports:

- `?view=posters&poster=paul-bunyan`
- `?view=posters&poster=hold-that-match`

The existing catalogue suite passes **36 tests**. Structural verification checks unique IDs, named layers and the absence of image/live-text elements in the outlined masters. Browser validation covers all 19 selectable artwork parts, both source comparisons, SVG exports, fonts, gallery/viewer themes and mobile layouts. See `source/validation.json` and `source/browser-validation.json` for the recorded checks.

These are documented reconstructions of historical advertisements, not original production files or current fire-safety notices.
