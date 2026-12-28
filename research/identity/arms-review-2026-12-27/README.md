# Comparing the provincial arms and related artwork

The [review list](review.md) pairs each provincial specimen and each flagged detail with its files. The [shared artwork index](shared.md) shows which files supply a complete drawing or part of one, including versions published by the same First Nation. Its gallery section lists related examples for comparison.

[The 38 specimens](https://projects.ahmadjalil.com/PofBC/?view=arms&holder=british-columbia) · [Energy Commission seal](https://projects.ahmadjalil.com/PofBC/?view=gallery&logos=collected-bc-energy-commission&mark=energy-commission-seal) · [Library record 70421](https://digitalcollections.llbc.leg.bc.ca/handle/123456789/70421)

## The Commission seal and No. 33

Inspect [the 1978 cover](../../../public/identity-archival-reports/energy-commission-seal.png), [No. 33](../arms-variants-2026-11-14/reference/reconstruction-colour-ornate.svg) and [the assembled seal](../../../public/identity-collected/reconstructions/energy-commission-seal.svg). The [1973](../../../public/identity-archival-reports/energy-commission-seal-1973.png), [1974](../../../public/identity-archival-reports/energy-commission-seal-1974.png) and [1975](../../../public/identity-archival-reports/energy-commission-seal-1975.png) report covers show the same layout in three inks.

The Commission printed an achievement inside a circular inscription. The government history illustration in No. 17 and its supplied reconstruction in No. 33 give the same arrangement of shield, supporters, crown and ribbon. Use the paths of No. 33 for the centre, taking the black key lines, white openings, lower edge of the sun and lettering from the printed examples. The commission name belongs to the seal alone. Its letters are fitted to the print around the central artwork.

The [builder](../../../artwork/shared/energy-seal.mjs) reads the existing reconstruction. Changing that drawing and rebuilding updates the [downloadable SVG](../../../public/identity-collected/reconstructions/energy-commission-seal.svg). The forecast cover remains the primary comparison. The 1975 annual report also shows the ram and the clear centre of the sun. The label **reconstruction** applies to the assembled drawing. No. 33 was supplied to the project. Neither the date it was supplied nor the date of the report records the original adoption of this drawing.

### Annual report covers

| Cover | Detail visible on page 2 |
| --- | --- |
| [1973](https://digitalcollections.llbc.leg.bc.ca/handle/123456789/77168) | Brown on green. The crown and the supporter on the right retain fine inner lines. |
| [1974](https://digitalcollections.llbc.leg.bc.ca/handle/123456789/77166) | The red printing has a pen mark beside the stag. Leave the pen mark out of the drawing. |
| [1975](https://digitalcollections.llbc.leg.bc.ca/handle/123456789/77163) | Heavy black ink makes the ram’s back, clear sun and lower scroll easier to read. |

The [measurements](../../../artwork/shared/energy-impressions.json) describe three different placements of the same seal. The crop coordinates are in pixels at 300 dpi. The last two numbers of each comparison frame compensate for the tilt of the scan. The downloadable seal stays level. The 1978 cover keeps its own 403 × 391 canvas.

Run `node artwork/shared/energy-impressions.mjs` to compare the report crops with the recorded SHA-256 values. Poppler supplies `pdftoppm`. The script accepts a directory of local PDFs named by Library record number. Adding `--write` installs verified crops as alternate impressions of the same design. The gallery also links to the source PDFs directly.

## Which parts travel together

| Catalogue numbers | Decision and evidence |
| --- | --- |
| 1–6 | The earlier seals, trial shields and line drawings have distinct charges, borders and lettering. The four trials in No. 3 remain together. |
| 7, 8, 27 | The window, carving and sculpture have different makers and physical surfaces. Keep photographed features of each object. Treat partly obscured cuts and relief edges as provisional. |
| 9, 36 | The Foley dish and the supplied Beanlands drawing have the older arrangement of the shield. The dish keeps its own frame and differences in printing. |
| 10–12, 34 | Successive museum impressions locate the low crown and the ends of the scroll. The taller crown and curled ribbon ends distinguish the engraving in No. 34 from the fine title-page drawing in No. 11. Keep these engravings separate. |
| 13–16, 19–21, 37 | The recurring hatched centre is assembled from No. 37. Its scale, forked ends, ink and each heading are fitted to the individual impressions. Compare the Liquor Control Board example with this family. |
| 17, 33 | Retain the project’s original reconstruction and link both directions. The Commission uses the same inner artwork. |
| 18 | Keep this colour illustration separately identifiable. |
| 22, 24 | Compare the printed plate and the Legislature’s online drawing. Reuse the corresponding parts of the complete arms and retain the printed specimens. |
| 23 | The registration painting is also held with the Canadian Heraldic Authority record. The two views use the same drawing. |
| 25, 28–31 | Keep the guide’s sample markings, colour, language and placement. Preserve native monochrome and reversed paths. The shield-only treatment omits the supporters and crest. |
| 26 | Use the transparent illustration supplied with the catalogue. The second page of the PDF is useful for checking detail. |
| 32 | Keep the Great Seal, including its separate border inscription, distinct from a standalone achievement. |
| 35 | Keep the simplified drawing as supplied. The particular printed source remains unidentified. |
| 38 | The stylized arms and the government stationery where they appear are linked. |

## Sources checked alongside the catalogue

- [Library and Archives Canada, e010767157](https://www.flickr.com/photos/lac-bac/32652584240/) supplies a larger view of the trial shields. The catalogue retains the photocopy of the full sheet. The positions and colours in the study refer to the manuscript.
- The Legislative Assembly’s [Diamond Jubilee Window](https://www.leg.bc.ca/learn/discover-your-legislature/building-tour/interior-features/hall-of-honour/diamond-jubilee-window) and Speaker’s Chair photographs help distinguish actual leadwork and carving from the shadows of the architectural setting.
- The [museum annual report archive](https://rbcm.ca/corporate-information/reports-policies/annual-report-archive/) contains more than one edition of the engraving. No. 11 combines the 1935, 1939, 1940 and 1941 impressions. The [crop records](museum.json) give the page, source image and coordinates for each print.
- The [Winter 2012 Blazon](https://bc-yukon.heraldry.ca/archives/blazon/issues/Blazon-2012-2-Winter.pdf) reproduces both government illustrations on PDF page 3. The larger illustrations make fine linework easier to compare.
- The [Legislative Assembly fact sheet](https://www.leg.bc.ca/sites/default/files/images/pdf/peo/The-Coat-of-Arms-Fact-Sheet-English.pdf) supplies the [painted image](educational-bilingual.jpeg) and [soft mask](educational-mask.jpeg) on page 2. The catalogue PNG remains available for comparison.
- The [coronation programme](https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/organizational-structure/office-of-the-premier/intergovernmental-relations-secretariat/protocol/official-visits-to-bc/coronation_pp_sovereign_his_majesty_king_charles_iii.pdf) supplies a [larger image](seal.png) of the Great Seal on PDF page 32.

## Arms printed inside fire badges

The [selection list](../../../artwork/shared/badge-arms.json) describes five native vector details. Positions count the painted elements at the root of the archived SVG, starting at zero and excluding definitions. Each interval includes both ends. The source hash protects the selection against a reordered PDF export. The full emblems stay in the [fire department catalogue](../../../public/fire-departments/catalogue.json).

| Detail | Painted paths | What the source shows |
| --- | ---: | --- |
| [District of North Vancouver](../../../public/identity-collected/badge-arms/municipal-north-vancouver-district-fire-badge-arms.svg) | 553 | Compare the revised collars in the register. The ship, trees and fish in the badge are simplified. Keep the three separate motto panels. |
| [Esquimalt](../../../public/identity-collected/badge-arms/municipal-esquimalt-fire-badge-arms.svg) | 368 | The full shield lies behind the blue waves. The 134 gradients and 280 clipping paths survive. The register’s motto does not appear in the badge. |
| [Fort St. John](../../../public/identity-collected/badge-arms/municipal-fort-st-john-fire-badge-arms.svg) | 256 | The dark badge supplies the ground for the fine white lines of the derrick and the word OPPORTUNITY. Place the transparent SVG on dark brown-black. |
| [Kamloops](../../../public/identity-collected/badge-arms/municipal-kamloops-fire-badge-arms.svg) | 2,043 | This version includes the helmet and mantling. The shape of the scroll differs from both the registered drawing and the other full rendering. |
| [Victoria](../../../public/identity-collected/badge-arms/municipal-victoria-fire-badge-arms.svg) | 156 | These are the royal arms under the hose cart. The separate foundation scroll belongs to the fire department. The City has its own distinct arms. |

Run `node artwork/shared/badge-arms.mjs` to check the selections and their metadata. Use `--write` to refresh them, then rebuild gallery previews with `scripts/build_collected_display.py`. The gallery offers the isolated SVG, full badge, publisher and PDF page, and a 50% comparison in the badge’s coordinates. Each badge links back to the exact selection.

[Port Hardy](../../../public/identity-collected/reconstructions/district-of-port-hardy-crest.svg) uses the district’s 509-pixel colour print as its primary reference. Select the full Fire Rescue badge to compare the central 180 × 162 area of the 533 × 535 image. The earlier drawing of that badge supplies seven paths in the right supporter. Fine lines in the figures, implements and fins remain uncertain.

### Port Moody

The [Port Moody Police strategic plan, page 1](https://www.portmoodypolice.com/media/kgbo3an1/2024-2026-port-moody-police-strategic-plan.pdf#page=1) preserves the three masts, sails and rigging. The [builder](../../../artwork/reconstruction/port-moody.mjs) verifies the saved cover SVG and reads its 25 ship paths in paint order. The police shield has a curved top and a taller central tree. The City uses a straight top and three trees of equal height. The paths of the ship are common to the four city reconstructions. Their separate source files remain available for comparison.

The [Fire Rescue drawing](../../../public/fire-departments/redraws/port-moody-fire-rescue--logo.svg) uses the simplified city arms in red. Its [published image](../../../public/fire-departments/logos/port-moody-fire-rescue--logo.png) is 400 pixels wide. The red print is too small to establish the pendant details independently. The [studio edit](../../../artwork/bc-fire-emblems/src/edits3/142.js) retains the outer badge and fits the wider crown, higher cougar and heavier shield outline to this impression. In the studio comparison, colour agreement increased from 91.3% to 92.5%. The area with substantial local differences changed from 0.7% to 0.8%. Both measures cover the entire badge.

The [other civic comparisons](../../../src/site/fireArtwork.js) link the fire emblem to the relevant registered drawing. Delta omits the motto, Merritt uses the sun and scroll, Port Coquitlam appears in outline and Sidney omits the birds. The Langley City crest shows the cross and star. The Township of Langley uses dogwoods and waves. Langford, New Westminster, Taylor and Tumbler Ridge also have their own impressions. Similar charges alone do not establish identical outlines.

The fire comparison uses the original page area. If a downloadable SVG extends its canvas to preserve an outer stroke, the [directory builder](../../../scripts/build-fire-departments.mjs) converts those extra margins to source pixels and places them outside the overlay. The zoom and opacity controls then compare the two original files on the same ground.

## Comparison method

The [ImageGen studies](imagegen/) include the ordered references, exact prompts, returned sheets and review notes. For the seal, the generated reference changed several crown details. The editable drawing retains the paths from No. 33.

Start with the unmodified publication or photograph. Check for a vector of exactly that design. Inspect paths, clipping, lettering and overprinting inside any purported vector. A bitmap wrapped in an SVG still needs a source check.

When a vector is missing, register the largest reliable impression and compare other versions on their common area. Use the [pin workflow](../../../scripts/pins/imagegen.md) to isolate unclear details for a study. A generated rendering cannot establish the reading of an inscription, count of charges, or historical colour. Trace a feature only as far as its sources support it and describe residual uncertainty alongside the drawing.

Place the vector and source on the same opaque ground and frame. Check the source, 50% blend and vector separately. Inspect the downloadable SVG on a second ground for white regions, open counters and lost highlights. An aligned image or low difference score cannot establish that two historical objects had the same maker or that a design was adopted on a particular day.

## Rebuilding and checking

Run `node artwork/reconstruction/review-index.mjs` from the project root to check both indexes against the current catalogue. Add `--write` to refresh the tables after revising the files or review notes.

The [provincial drawing program](../../../artwork/reconstruction/build-province.mjs) writes a [source and drawing index](../../../src/arms/provinceDrawings.json). Each record keeps the image checksum and the SVG checksum. Placement and crop values belong to a particular impression. Nos. 22 and 24 use one download. Nos. 25 and 28 include the same master inside their marked compositions. The Ambulance Service badge retains its two earlier versions.

The [guide importer](../../../artwork/reconstruction/province/import-guide.mjs) recovers lettering and shield outlines from the retained monochrome page. It reverses the crop translation and keeps the SAMPLE lettering. The [PDF importer](../../../artwork/reconstruction/province/import-guide.py) performs the same selection directly from the guide. Small rounding differences in coordinates are expected.

Use the [review notes](../../../src/arms/provinceReview.js) for uncertainty at the level of an individual specimen. The early line and relief studies cannot resolve a worn inscription by themselves. The cuts around the arms on the chair and the sculpture intentionally exclude the wall and furniture. Compare the visible edges against their original photographs.
