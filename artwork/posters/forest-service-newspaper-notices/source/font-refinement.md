# Body-font refinement from native archive overlaps

## Decision

**Nimbus Roman Bold is a better body substitute than Old Standard TT Bold for Paul’s tested opening text.** It gave a mean soft-Dice overlap of **0.841**, against **0.742** for Old Standard, across twelve source words at the independently measured 45-pixel native capital height. Glyph outlines retained their natural horizontal advances; the test did not stretch each word to the source box. The original 1946 typeface remains unidentified.

Use **C059 Bold for the separately positioned H and D drop capitals**, preserving their measured geometry. Fit Paul’s **AD** prefix to its observed width while retaining the opening paragraph’s capital height. It is a special measured run, not evidence that the source used small capitals or a regular-weight prefix.

For **Hold That Match!**, use Nimbus Roman Bold consistently, with one documented horizontal scale per paragraph: **0.948 opening, 1.000 timber, 0.942 rangers**. This keeps the family consistent while respecting measured differences in the printed text. These are reconstruction fits, not native metrics of an identified historical face.

This stricter investigation supersedes the earlier body-font review’s preference for Old Standard. That exploratory comparison allowed more fitting to individual word boxes and did not separate local cap-height differences sufficiently. Its scores are not directly comparable to this investigation’s values.

## Evidence and scope

The input is the held **300-dpi composited newspaper scan**, rectified with the package’s `archive_to_working_homography` and rendered at 2.25 native-analysis pixels per working SVG unit. The source is the Summerland Museum’s [August 1946 newspaper PDF](https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf): Paul on PDF page 12, printed page 6, dated 8 August; Hold on PDF page 27, printed page 7, dated 22 August. These dates are verified publication sightings, not design adoption dates. The source crop and registration files remain in the reconstruction package.

- **24 font instances from 12 families** were compared on twelve Paul opening samples: `AD`, `Paul`, `Bunyan,`, `written`, `unrestrained`, `language`, `British`, `Columbia`, `guard`, `against`, `forest`, and `fires.`. H was scored separately and excluded from the body mean.
- Hold validation used **sixteen words** spread across all three paragraphs: six opening, five timber and five rangers samples. Seven leading candidate instances were checked there.
- Measured H, AD and D footprints were evaluated separately from natural-width body text.
- The two selected comparison sheets show the archive ink, old substitute, new substitute and actual registered overlays. Black is shared ink, cyan is source-only ink and magenta is candidate-only ink. The Hold sheet retains a sample, `One`, where Old Standard scores better, so it also shows a remaining mismatch.

## Measurement method

1. Select source word regions at native analysis scale. Determine ink extents at grayscale threshold 128; components of at most seven pixels are omitted from metric masks as isolated dirt. Components larger than thirty pixels determine the crop bounds. The original archival image remains unchanged.
2. Render each candidate’s actual font outlines through FontTools and PyMuPDF at twice analysis scale, then downsample. Scale vertically from its H cap height to the independently measured source cap height. Use the font’s `hmtx` advances and side bearings; the comparison does not apply kerning.
3. Register each candidate word through translation and a bounded rotation search of −1.5°, 0° and +1.5°. Retain the entire ink energy of both source and candidate, so unmatched excess ink is penalized.
4. Measure **Gaussian-smoothed soft Dice**, with σ = 0.35 native pixel:

   `2 × sum(source × candidate) / (sum(source²) + sum(candidate²))`.

   This is a similarity score, not tolerant F1, a probability, or a percentage of historical accuracy.
5. Report natural-width results separately from a single shared horizontal scale fitted across the sample set. For Hold, shared scale is allowed per paragraph. **No individual body word receives a separate width fit in the font-selection test.** Isolated H, D and AD footprint tests are explicitly different.
6. Test plausible print-ink gain changes of −0.75, 0, +0.75 and +1.5 native pixels for the main ranking, and −0.75, 0 and +0.75 for the bounded Hold follow-up. The selected production comparisons all use **zero simulated gain**. Font files are not modified by this analysis.

The ink-gain sensitivity test guards against preferring a candidate only because it is heavier. Source paper deformation, ink loss, aliasing and segmented PDF composition still limit exact identification. Translation/rotation registration cannot remove those effects. Scores average selected words rather than every letter on the page.

## Paul: font geometry and placement are separate

| Candidate | Natural-width, zero-gain mean | One shared horizontal scale | Mean after that width fit, zero gain |
| --- | ---: | ---: | ---: |
| Nimbus Roman Bold | **0.841** | 0.998 | 0.839 |
| Libre Bodoni 700 | 0.802 | 0.999 | 0.801 |
| Libre Caslon Text 600 | 0.793 | 0.963 | 0.819 |
| Old Standard TT Bold | 0.742 | 1.030 | 0.785 |
| C059 Bold | 0.587 | 0.868 | **0.846** |

C059 Bold can produce a slightly higher fitted overlap, but only after about 13% horizontal compression. Nimbus reaches essentially the same quality with its natural word widths. Its native-width root-mean-square word-width error is **4.10 pixels**, versus **7.74 pixels** for Old Standard. These facts support Nimbus as the more useful body substitute; they do not identify the original font.

The overlay shows specific shape improvements: the shorter, sturdier `y` in `Bunyan,`, the lower bowl and descender of `g`, and the distribution of strokes in `unrestrained` follow the source more closely. Some serifs, curves and worn counters remain different.

A/D/P/B in the opening line each measure **45 native pixels high**. AD therefore has the same observed cap height as Paul and Bunyan. Its ink width is **84 native pixels**. Regular-weight Old Standard and Nimbus do not solve its width discrepancy and have worse shape overlap. The production AD fit should be treated as a separate measured run.

The first line’s observed native ink starts are `[425, 540, 714, 989, 1116, 1437, 1646, 1738]` for `AD / Paul / Bunyan, / the / legendary / figure / of / wood-`. Divide by 2.25 for working SVG coordinates. Full boxes and inverse screenshot coordinates are in `paul-opening-word-anchors.json`. These starts correct placement without horizontally stretching every subsequent word.

## Hold: independent validation and explicit paragraph fitting

| Paragraph | Samples | Native cap height | Selected Nimbus x scale | Previous Old Standard, natural | Old Standard with one paragraph width fit | Selected Nimbus |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Opening | 6 | 46 | 0.948 | 0.761 | 0.787 | 0.786 |
| Timber | 5 | 45 | 1.000 | 0.690 | 0.728 | 0.831 |
| Rangers | 5 | 48 | 0.942 | 0.664 | 0.772 | 0.802 |
| **All 16 words** | **16** | Local | As above | **0.708** | **0.764** | **0.805** |

The opening paragraph is a tie after comparable shared fitting. Nimbus substantially improves the timber samples; the rangers samples improve with a consistent narrower width. A single unadjusted Nimbus setting for every Hold paragraph would score only 0.720 on this balanced sample and is not the selected configuration. The rounded production scales differ by less than 0.001 from the measured values; JSON retains exact values.

The raw Nimbus ink area is often greater than the worn Hold source’s ink area. The final choice is based on shape, measured width and observed overlays together, not ink mass alone. Ragged final lines may retain their previous measured whole-line fit as a separate layout decision; that fit is outside these word-comparison scores.

## Drop capitals and prefix: equal-footprint comparison

| Run | Source comparison footprint | Old Standard Bold | Nimbus Roman Bold | C059 Bold | Selected |
| --- | --- | ---: | ---: | ---: | --- |
| H | 108 × 108 native px | 0.906 | 0.910 | **0.954** | C059 Bold |
| AD | 84 px wide, 45 px cap | 0.866 | **0.918** | 0.894 | Nimbus Bold, measured run width |
| D | 102 × 107 native px | 0.889 | 0.923 | **0.931** | C059 Bold |

These glyphs are intentionally positioned as separate objects. H retains its established source-aligned box. The previous D was too wide: it is corrected to the independently measured working ink box x 182.667, y 596.444, width 45.333, height 47.556; its clean contour includes the actual glyph overshoot. The D source has visible missing ink in its upper-left stem area; the outer serif bounds remain measurable and the clean reconstruction does not reproduce that damage. The H/AD shape study makes no collision claim: placement should be judged from the registered whole-line geometry, not the proximity of separate specimen crops.

## Local cap measurements

The measured opening Paul caps correspond to approximately **11.8 supplied-screenshot pixels**, rather than the previous common 12.5-pixel setting. Paul’s timber and precautions paragraphs are around **12.5–12.6 px**. Hold’s paragraphs are approximately **12.8 / 12.5 / 13.3 px**. These are image measurements, not original metal type point sizes. Allow approximately **±0.5 screenshot pixel** for local wear and deformation; the per-glyph observations and transforms are retained in `paragraph-cap-heights.json`.

## Sources and reproducibility records

The selected Nimbus Roman and C059 fonts come from the [official URW base-35 project](https://github.com/ArtifexSoftware/urw-base35-fonts), with their existing unmodified font files and the retained URW copyright/AGPL/font-exception notice. [Old Standard](https://github.com/akryukov/oldstand) and its [Google Fonts distribution](https://github.com/google/fonts/tree/main/ofl/oldstandardtt) remain documented as the previous substitute and for other retained roles. This analysis does not rename any substitute as a recovered historical foundry face.

`font-candidate-sources.json` records every tested instance’s axes, SHA-256, and either a held repository-relative source path or an official candidate URL/Git blob SHA. Rejected downloads are research inputs and need not be bundled with the artwork. The full Paul ranking, balanced Hold records, fixed-footprint records and sample coordinates are included separately. No transient workspace paths are stored in these publishable records.
