# Gallery artwork review, 13 December 2026

The 208 main-set designs retain their existing gallery IDs. [207 reconstructions](../../../src/gallery/rasterReconstructions.json) now appear first on cards, in search, on logo pages and in downloads. The published images remain selectable as source versions. This set includes 40 revised designs, of which 16 received another comparison. The City of Trail is the exception among the 208. Its [recovered vectors](../../../src/gallery/trailVectorRecovery.json) replace the need for a reconstruction. No source adoption dates are inferred.

## The 16 follow-up comparisons

- [Comparison proofs and type specimens](BC-16-revised-comparisons.pdf)
- [All 73 source findings](BC-16-source-checks.csv) and the [review records](logoSourceChecks.json) keyed to the design IDs. One visitor-centre link was checked against both Northern Rockies designs. The 73 findings cover 72 distinct URLs.
- [Trail and Highlands PDF screening](trail-highlands-publications.csv) lists the files screened programmatically. Candidate placements were inspected for original logo geometry.
- [Scores and limitations](scores.csv) compare both sets of outlines against the same reference per design. Burns Lake Airport and MINFILE use lettering alone. Pacific Rim includes the district’s full circular field. Northern Rockies uses the wider 2015 guide crop. Travel Penticton uses the higher-resolution black wordmark in the documented white treatment.
- [Font guide](font-guide.csv) lists the characters in each custom subset. The editable downloads for eight designs include the fonts they use. Open Sans Bold Italic is a visual match for “Tourism”. The other nine fonts were made from the reconstructed lettering. Other lettering remains paths.

The edge score measures the proximity of Canny edges in both directions, with a four-pixel Gaussian tolerance at the comparison resolution. Halftone dots, clutter and differences in scale change the result. Compare revisions within each design. The score cannot establish the original typeface or verify the artwork’s authenticity.

## Source handling

The Trail extraction preserves seven source paths in each original PDF colourway. The default light variant uses the more precise organizational chart outlines with colours from the municipal PNG and layer order confirmed in the Active Transportation Plan. The chart’s reverse version is used on dark pages. Both PDF extractions and the website PNG remain selectable.

Pacific Rim’s SVG contains two vector circles around a bitmap. Only those circles were recovered directly. The landscape was redrawn. The published SVG remains attached as the original. Alternate artwork, such as Hazelton’s seal and Port McNeill’s circular emblem, is kept as a reference. The supporting NVIT rider image is a detail from the March 2001 scan, separate from the 1999 initials design.

The comparison PDF and full log remain here for research. The gallery lists [published sources](../../../src/gallery/logoSources.json) for these designs, including archived files where available. It omits failed requests, search pages and font checks. The tests check every public citation against the full log. The display copies are generated with `scripts/build_collected_display.py`. The relevant checks are in `src/gallery/logoSourceChecks.test.js` and `src/gallery/rasterReconstructions.test.js`.
