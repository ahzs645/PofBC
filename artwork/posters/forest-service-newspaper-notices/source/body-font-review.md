# Independent native-source lettering review

**Historical first-pass study.** The current body and drop-cap choices are documented in [`font-refinement.md`](font-refinement.md). That follow-up tests natural word metrics at locally measured cap heights, selects Nimbus Roman Bold for paragraphs and C059 Bold for the initials, and retains Old Standard for the address. The measurements below describe the earlier word-box-normalized comparison; they are not the current recommendation.

## Recommended reconstruction settings

| Role | Recommendation | Size in the supplied screenshot's pixels |
| --- | --- | --- |
| Ordinary paragraph text, both advertisements | **Old Standard TT Bold**, from the held OFL font | **12.5 px cap height**, then justify each source line; retain real word spaces rather than making an oversized font fill the line. |
| Paul Bunyan service identification | **C059 Bold**, from the held URW font | **19 px cap height**, with source-measured word positions and open tracking. |
| Hold That Match! service identification | **C059 Bold**, as a consistent reconstruction choice | **20.5 px cap height**, fit to the source word positions. Besley 700 is a close alternative and has slightly better measured overlap in this all-capitals line. |
| Hold's italic PREVENT FOREST FIRES | **Nimbus Roman Bold Italic** is the closer tested outline shape; the official Libre Caslon Text Italic 700 is usable but less close | Preserve the measured word/letter footprints; widely track PREVENT FOREST, keep FIRES comparatively tight. |

These are substitute fonts selected by rendered comparison. No original metal typeface has been identified.

The first full proof's Caslon 600 text was too large and crowded at a 13.5 px cap height. Native source measurement puts the relevant ordinary capitals near 12.5 px. Reducing the type and switching to the narrower Old Standard Bold gives justification room and a closer source-like balance of ink and space. Do not add generic letterspacing to the paragraph body to compensate for a wrong cap height.

## Review artifact

**`../review/body-font-comparison.png`** is the compact sheet worth retaining with the artwork: 1900 × 2410 pixels, approximately 671 KB. It shows native-scale source strips alongside the selected substitutes and their closest alternatives.

`body-font-metrics.json` records the comparative diagnostics and `measured-cap-heights.json` records the source measurements. The exploratory full candidate sheets and script are not needed by the production build.

## Evidence and measurements

The archived page crops were projectively rectified using the existing package registrations, at 2.25 times the 1000-unit working canvas, to remain approximately at native scan scale. This produces roughly 45–48-pixel ordinary capital heights, rather than magnifying the supplied screenshots. The source is still a worn, segmented bitonal scan; interior defects and slight local baseline slopes remain.

| Measured letter | Height in native rectified sample | Equivalent supplied screenshot cap height | Observed screenshot ink-baseline y |
| --- | ---: | ---: | ---: |
| Hold: T in Timber | 45 px | 12.5 px | 525.6 |
| Hold: B in British, same paragraph line | 45 px | 12.5 px | 524.7 |
| Paul: F in Forest, second paragraph | 48 px | 12.5 px | 480.4 |
| Paul: B in service identification | 72 px | 18.8 px | 890.4 |
| Hold: B in service identification | 72 px | 20.1 px | 972.0 |
| Hold: H in service identification | 75 px | 20.9 px | 972.5 |

Allow about ±0.5 screenshot pixel for thresholding/rounding, and additional local paper/scan distortion across a line. A single mathematically straight baseline cannot follow all the surviving ink edges. The current Paul baselines 481/891 and Hold service baseline 973 are close; Hold's Timber line at 527 is about 1–2 px below the measured word edges, so 526 is a reasonable straight-line normalization if that detail is being refined. Do not apply that one measurement as an unverified global baseline shift.

The measured interword ink gaps in Hold's Timber line are about **8.4–13.1 screenshot pixels**. They are line-specific justification evidence, not a universal minimum for every line. The initial proof's approximately 2.9 px floor yielded visibly crowded word boundaries.

## Diagnostic comparison

Each candidate word was fitted to that word's observed ink box. This deliberately isolates approximate stroke weight and letter shape from word-spacing errors; it does **not** prove natural font metrics, historic font identity, or the finished layout. A small connected-component threshold prevents isolated scan dust from setting the boxes. The source strips on the sheet themselves remain unretouched. For the spaced service line and slogan, tracking was fitted separately. The one-pixel tolerant F1 score tolerates a one-native-pixel boundary mismatch; it is not an authenticity score.

| Sample | Candidate | Render/source ink ratio | One-pixel tolerant F1 |
| --- | --- | ---: | ---: |
| Hold ordinary body | Old Standard Bold | 1.014 | 0.842 |
| Hold ordinary body | Caslon 600 | 1.067 | 0.765 |
| Hold ordinary body | Nimbus Roman Bold | 1.221 | 0.855 |
| Paul ordinary body | Old Standard Bold | 0.942 | 0.856 |
| Paul service line | C059 Bold | 0.907 | 0.895 |
| Paul service line | Besley 700 | 0.889 | 0.890 |
| Paul service line | Caslon 700 | 0.644 | 0.679 |
| Hold service line | C059 Bold | 0.948 | 0.821 |
| Hold service line | Besley 700 | 0.970 | 0.846 |
| Hold service line | Caslon 700 | 0.882 | 0.712 |
| Hold italic slogan | Nimbus Roman Bold Italic | 1.045 | 0.656 |
| Hold italic slogan | Caslon Italic 700 | 1.045 | 0.541 |

Nimbus Bold and C059 Bold can get high ordinary-text overlap partly through extra ink. The near-source ink mass and narrower forms of Old Standard Bold make it the more practical body choice. C059's more bracketed service-line serifs provide a coherent compromise across both advertisements; Besley remains a reasonable alternate, especially for the uppercase Hold line.

## Official italic file retrieved

The official Google Fonts directory contains a variable italic, **`LibreCaslonText-Italic[wght].ttf`**, rather than the initially guessed static `LibreCaslonText-Italic.ttf` URL.

- Source: <https://raw.githubusercontent.com/google/fonts/main/ofl/librecaslontext/LibreCaslonText-Italic%5Bwght%5D.ttf>
- Unmodified scratch file: `LibreCaslonText-Italic-VF.ttf`
- Family/style verified in the font: Libre Caslon Text / Italic.
- Axis: `wght`, 400–700.
- SHA-256: `60ca1a3aade61c8c381800ca85b9b2f0fb341d89ebe065e12cd6ec2ee2e53e54`.
- Matching official `OFL.txt` and `METADATA.pb` saved as `librecaslontext-italic-OFL.txt` and `librecaslontext-metadata.pb`; directory API evidence is `libre-caslon-google-fonts-file-list.json`.

The final drawing uses the recommendations above. The rejected Caslon italic candidate remains comparison evidence, and is not bundled as a production font.
