# Forest road radio signs

These are historical reference reconstructions. The calling examples describe specific signs. Check current local postings before travel.

## Sources and geometry

The [Province of British Columbia sign standards page](https://www2.gov.bc.ca/gov/content/industry/natural-resource-use/resource-roads/engineering-standards-guidelines/forest-service-road-signs) links the following order forms. Each contains an Illustrator file. The forms for both entry signs were modified on March 12, 2016. This dates a document revision only.

| Form | Nominal face in mm | Evidence from the embedded artwork |
| --- | --- | --- |
| [Fi-008-3](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/rdentrytype1-fi-008-3aa.docx) | 1200 × 1200 | The yellow area runs from 144.2 to 383.0 mm below the top. The lower rule begins at 630.4 mm. The outer corner measures 50.8 mm in the drawing. The form specifies 38 mm. |
| [Fi-008-4](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/rdentrytype2-fi-008-4bb.docx) | 1200 × 600 | The arrows occupy y = 226.5–377.0 and 411.7–562.2 mm. The border sits 10 mm from the edge. |
| [Fi-008-13](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/fsr-signs/radiochantabtype2-fi-008-13.docx) | 450 × 300 | The heading begins 68.4 mm below the top. The drawn border is 10 mm wide, compared with 12.5 mm in the form. |
| [Fi-008-13b](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/radiochantype2-fi-008-13ba.docx) | 1130 × 238 | The borderless overlay measures 1138.73 × 238.84 in the drawing. It is scaled to the nominal order size. |
| [Fi-008-13c](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/radiochantype2-fi-008-13c.docx) | 1200 × 300 | The stand-alone form and artwork agree on a bordered aluminum plate. The earlier January 7 catalogue described a different plywood plate under this identifier. |

To recover the contours, open the DOCX as a ZIP archive and read the OLE package in `word/embeddings/oleObject1.bin`. The Ole10Native payload contains Illustrator-compatible PostScript. The fixed paths in `fi008Paths.js` preserve its straight segments, cubic curves and compound shapes. The conversion scales points by 25.4/72, reverses the vertical axis and rounds to 0.001 mm. It omits the sample road name, channel number and call. The display colours approximate the sign vinyl. The forms specify ClearviewHwy. The source functions set variable labels in SVG text. The drawing build outlines replacement road names and channels in Roboto Condensed. The field guide’s additional order-form example uses font fallbacks.

## Two editions at the same address

On printed page 32 of the 7 January 2026 edition, the indexed table for radio channel tabs gives the following entry in centimetres.

> Fi-008-13c | Road channel type c | (113x23.8) | B/Y | N/A | PLY

The [published PDF address](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/engineering-manual/catalog_of_forest_service_road_signs.pdf) now serves the 22 January edition. Its page numbers and sign numbers have changed. The earlier row is preserved here from the indexed text. The live Fi-008-13c order form above describes a stand-alone tab, 120 cm × 30 cm, in aluminum. A code alone cannot resolve that conflict. The comparison table keeps both readings and treats the F numbers as functional comparisons.

## Different generations

The [BC Emergency Health Services field guide, p. 25](https://umbraco.bcas.ca/media/1929/high-risk-hazards-field-support-guide.pdf#page=28) illustrates both one-line and two-line road names. Its examples place the call on one line above an exception clause. The default combined face follows the proportions of the earlier one-line layout seen at Gorge. It repositions the channel heading and arrows from the later artwork. The placement and lettering in this version are estimates. Harrison East has a channel plate with a single line of lettering and a separate procedures sign. The single-line plate adapts the longer frame to this observed arrangement.

The `form` variants follow the order forms, with a two-line call and a different set of arrows. The [January 22, 2026 catalogue, pp. 40–44](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/resource-roads/engineering-manual/catalog_of_forest_service_road_signs.pdf#page=41) uses F-002 for the combined sign, F-006 for separate guidance, F-005-3 for the small tab and F-005-1 and F-005-2 for the 1200 × 300 aluminum and plywood tabs. These correspond by function. A newer code cannot establish the age of a board in the field.
