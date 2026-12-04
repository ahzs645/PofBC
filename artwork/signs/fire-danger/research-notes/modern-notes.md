# Additional documented B.C. signs and original community vectors

## Reference photographs

The three additions are distinct: a 2008 forest-district identification sign with a four-box topper, a 2016 regional park sign with five instruction columns and a continuous gradient, and an installed Vernon municipal semicircular dial documented in 2024 and 2025. Dates establish documented appearances, not installation or a province-wide design change. Full URLs, credits and evidence distinctions are in `findings.json`.

| Variant | Use this local reference | Date to display | Important limit |
| --- | --- | --- | --- |
| Queen Charlotte Forest District | `haida_laas_april_2008_img1533.png` | Published April 2008 | Grayscale evidence: original category colours are unknown. |
| Lower Seymour Conservation Reserve | `metro_vancouver_2016_sign_reference.png` | Published July 2016 | Historical local instructions, not current provincial rules. |
| Vernon semicircular dial | `vernon_2025_roadside_dial.jpg` | Photographed/reported June 5, 2025; same design documented July 2024 | Photo colours are faded; municipal Level 2 is not a provincial numeric equivalence. |

### Metro image orientation

Use `metro_vancouver_2016_sign_reference.png`. The raw PDF extraction `metro_vancouver_2016_council_img57.jpeg` is vertically inverted. The corrected reference is a direct render of the image rectangle on PDF page 15, checked against the full page. The source photograph reads:

- Very Low: No Restrictions
- Low: No Restrictions
- Moderate: No Restrictions
- High: Stay on Path / No Smoking
- Extreme: Possible Closures

The gradient is continuous, rather than five detached coloured panels. This is a useful difference to preserve in the interactive reconstruction.

### Queen Charlotte date and colour

The primary Haida Laas article says Queen Charlotte Forest District changed its name to Haida Gwaii Forest District on March 26, 2008. The old sign photographed in the April 2008 newsletter has `Forest Fire Danger` and `Low / Moderate / High / Extreme` in a separate white topper over the wooden district sign. Its pointer is beneath Low. The adjacent replacement illustration is a multi-agency identification sign; it does not demonstrate that all local danger displays were removed. The old photograph is grayscale. Preserve grayscale in a source-faithful view, or clearly label any colouring as interpretive.

## Migration Design original vector recovery

`migration-sign-master.svg` is a direct native-vector conversion of the supplied original print PDF. All lettering is already outlined, so it needs no font. The sign is trimmed to the original 48-by-36-inch artboard (3456 by 2592 PDF points). FPO drill-hole overlays are omitted. The source PDF contains no raster images.

`migration-pointer-master.svg` follows the original fabrication cut contour, with the original 0.25-inch drilled hole made transparent. It is not a guessed triangle and is not raster tracing. `migration-pointer-print-artwork.svg` separately preserves the ink and bleed area; use the physical cut-contour master for the interactive sign. The source pointer PDF also contains no raster images.

The shared materials are an independent community design by Migration Design. They should not be called an original Ministry of Forests master. Preserve the supplied notice: **Migration Design, copyright 2021. Shared for free; the design is not to be sold.** Original editable-version and printer notes are retained under `migration_originals/`. The source print PDF metadata records March 24, 2022. The recovered project webpage previously returned 404, so use the supplied original files and working public Dropbox link as the file evidence.

### Pointer placement

The pointer remains upright and moves horizontally. Positions align its original drill hole with the sign's four original mounting holes. On a 960-by-720 canvas:

| Class | Pointer x | Pointer y | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| Low | 46.250032 | 584.838467 | 119.999931 | 94.563270 |
| Moderate | 293.315903 | 584.838467 | 119.999931 | 94.563270 |
| High | 541.126266 | 584.838467 | 119.999931 | 94.563270 |
| Extreme | 789.786002 | 584.838467 | 119.999931 | 94.563270 |

Full native-point geometry, source hashes and placement data are in `migration-vector-metadata.json`. `extract_migration_vectors.py` reproduces the conversion. The low and extreme composite previews were rendered and visually checked: lettering remains vector sharp, and each pointer reaches the correct panel below its label without occluding the wording.

For downloadable standalone SVGs, inline the source vector children. Do not replace them with raster data or external file references. Prefix SVG clip IDs if multiple copies are inserted in the same HTML document. The pointer can be nested in its own SVG with the placement above, or have its paths transformed using the native coordinate values in the metadata.
