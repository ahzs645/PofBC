# British Columbia pins, badges and patches

For new artwork, use the [photo and ImageGen workflow](imagegen.md). It includes all three recorded prompts, a reusable template and review notes for the twelve examples. Check lettering, contours and dimensions against the photographs before updating a vector.

The following review files and offline viewer are distributed separately from the site. To generate the viewer locally, run `npm run export:pins -- Collection.html`.

**Goldpan-review.html** compares the previous and current pan rims with two photographs. Use the slider to lay the larger photograph over both drawings. The printable version is **Goldpan-review.pdf**. **Goldpan-City.svg** contains just the curved inscription. Its two word groups contain eleven editable capital outlines.

**Lettering-and-3D.pdf** opens with Quesnel’s three inscriptions and the correction to its printer’s mark. Pages 3–8 compare the twelve study photographs with the final flat drawings and the front and angled views rendered by the 3D viewer. Page 9 shows the three Vernon backs with their side profiles.

**Design-review.pdf** pairs 14 revised drawings with the previous edition, photographs and 50% overlays. The first page compares the BC Parks lettering and the tree on the Williston Lake badge. The following pages cover both autumn campaigns, the sunshine buttons, the green smile, cream Mackenzie, the dogwoods, Quesnel, Kami and two 3 Valley Gap editions.

Open **Collection.html** in a modern browser for the interactive edition. The self-contained file embeds the photographs used for comparison, the artwork, the renderer and the 3D objects. Research links open external sites. **Comparison-book.pdf** covers the registered views, variants, reverse evidence and numbered sources. Outline review begins on page 18. The plates are fitted to their panels.

**Size-sheets.pdf** is a separate 10-page vector edition at catalogue scale. Print on US Letter at 100% and check the 50 mm line. The sheet captions distinguish listed, estimated and illustrative dimensions. The 1989 display follows the original order. The spacing on the sheet is for comparison.

The site files each object in **Pins**, **Patches** or **Badges**. Search **Pins** for a place, maker, year or frame number such as `#62`. **More filters** narrows the shelf by series, variant set, construction, model width, size evidence or outline. A matching patch or badge opens directly on its own shelf. In **Patches**, choose **Photo study** for sizes, measurement evidence and outline review. For example, `?view=patches&study=wide` finds the designs at least 90 mm wide. Try `?view=pins&pin=williston` for the Vernon printer comparison.

The offline viewer keeps all 60 records together. **Group variants** gathers 22 designs into nine sets. Each variant can be overlaid on the other members of its set. **Review outlines** includes pieces with weak or mixed evidence in any scored view. For the 14 miniatures the check uses a larger photograph of a matching board.

- **Vector** shows the reconstructed front. The individual SVG files are self-contained. The lettering is outlined, with source words and logical groups retained in the markup.
- **Comparisons** appears on six records. Choose a study to enlarge, open its listing or download the additional SVG.
- **Outline** places a colour-coded perimeter over a padded photograph. Cyan is near a contrast change, coral is offset and cream marks inconclusive or unscored sections. The opacity control reveals the underlying photo.
- **Size** displays a millimetre grid. Choose a preset or type any width from 10 to 300 mm. Export a sized SVG, the centreline alone with a 0.5 mm margin, or a resized GLB. Presets show possible sizes. They do not establish additional historical issues. The GLB preserves depth and scales all parts in the face plane, including fittings. The standard downloads next to the title always retain catalogue dimensions.
- **Overlay** blends a registered photograph with the drawing. Move the slider to the ends to isolate each. Where there is a second photograph or a plausible alternative drawing, use the additional controls to compare them in the same frame.
- **Edges** shows close edges in warm white, drawing-only edges in cyan and photo-only edges in coral. A nearby edge can belong to a reflection, woven thread or different letter.
- **3D** opens a textured GLB. Drag to turn it or use Front, Back and Side. WebGL 2 is required for this view. The models can also be opened in a glTF viewer or imported into Blender.
- **Back**, **Detail** and **Display** appear where there is additional evidence. The three Vernon imprints have a separate comparison slider in Back.

## Coverage

The input ZIP contains the same 62 photographs as the original sequence. The output archive includes registered detail views. Fifty-nine are byte-identical. Frames 60–62 use the larger PNG files from the ZIP. The catalogue records those filenames, SHA-256 hashes, frame numbers and registrations. Repeated listings, back views and measurements are linked to their designs.

The 60 B.C. entries comprise 42 reconstructions, four thumbnail studies and 14 display miniatures. The four cropped designs without an established B.C. connection were excluded. Parts of neighbouring buttons can still appear in group photographs. The Canadian flag belongs to the 1989 municipal police display. The Falkland Islands pin carries the British Columbia Lottery Corporation sponsorship mark for the XV Commonwealth Games in Victoria.

A [clearer display photograph](https://www.ebay.ca/itm/128100151259) identifies all 14 positions. Position two reads Matsqui. It has its own model because the miniature and the separate pin have visibly different bases. The shields, flags and fan silhouettes use the clearer image. Fine lettering and heraldic details remain approximate.

Eight further designs were drawn from listings. They cover three Smile colourways, a Swedish sunshine button, a Victoria version of Has It All, two 3 Valley Gap scenes and a metal Quesnel pin. Pages 24–25 of the comparison book pair each with its closest photographed example. The listing table includes two more examples of the same designs. These eight studies have no separate 3D models or calibrated sizes.

The three sheets in **ImageGen studies** are exploratory high-resolution interpretations of twelve designs. They can change ink, lettering and contours. The editable artwork uses paths and outlined lettering. All scores and sizes come from photographic evidence or the stated modelling assumptions.

### What the comparisons support

- The folded Province flag comes from PofBC’s flag artwork. The lottery symbol uses BCLC’s supplied legacy paths with reconstructed enamel colours. The red side panels and isolated sun distinguish it from the provincial flag. The comparison menu includes substitutions in both directions.
- The BC Ferries plinth reuses the legacy dogwood flag and wordmark. The geometric flower is distinct from the drawn dogwoods on the travel pieces.
- The Deputy Sheriff field and captions are new. The provincial arms use Patcher’s shared master with an altered palette and simplified lower scroll. Both existing Patcher patches are in the overlay menu. About 92% of detected photograph edges have a nearby edge on the adaptation, versus 69% on each of the two prior patches. The small embroidered motif cannot verify precise heraldic details.
- The full-name plastic pin in frame 23 is set higher than frames 19 and 20. Its own setting covers 89% of detected photographic edges, compared with 43% for the other setting. This may be a printing difference. A change of mould is unproven.
- The Matsqui arms, stadium, lettering in the two Smile campaigns, sunshine illustration, Mackenzie monogram and Three Valley Gap figures each have a reusable source drawing. Sharing indicates a visual relationship. It does not establish who produced the originals.

### Dimensions and shape checks

Thirty-four entries have listed or estimated widths. Estimates include comparable copies. The remaining 26 use illustrative widths. Fourteen belong to the display, scaled relative to a nominal 20 mm for Matsqui. Rulers, coins, assumed grid units and similar objects have different limitations, recorded for every object. Heights follow the actual cut line. An exact conversion from 2¼ inches to 57.15 mm preserves the seller’s stated size without promising measurement accuracy.

The outline check samples 256 equally spaced positions around the closed cut. It looks perpendicular to the outline for the nearest local RGB contrast peak in half-pixel increments. The search extends 5% of the short side on either side with a four-pixel minimum, rounded up. A peak must reach 20 RGB levels and 18% of the strongest local change. The near tolerance is 1.5% of the short side with a 1.5 pixel minimum. A missing sample is never a match. The denominator is the whole perimeter. Median and 90th percentile offsets use detected peaks only. Fewer than 40% detectable positions suppress the summary. Tiny views are visual only. A border stripe or shadow can trigger a peak. Registration already aligns the bounds, so no comparison here establishes independent physical dimensions.

Of 65 registered views, 36 have a near peak along at least three quarters of the perimeter. Eleven have mixed support. Four are below half. Two show the same green-on-cream Super Smile photograph. The others are cream Mackenzie and Beautiful British Columbia. Kami and Quesnel now have mixed support. The original 14 display thumbnails remain too small to score.

The 28 separate listing checks use the same method. The clearer board gives 13 strong and one mixed result. The other 14 checks use 13 larger versions of the listing photos and one more Quesnel example. Have Fun, cream Mackenzie and the pale Super Smile have weak rims on the larger photos. The book reports these comparisons on pages 22–23. A larger version of a photo does not supply independent evidence of size.

### Evidence and limitations

The artwork was constructed from shapes, repeatable motifs and type outlines. The image analysis is a separate step. The source photo is registered using a measured rotated box or four-point projective fit. The review compares RGB Sobel gradients within the visible artwork, excluding a 3.5% margin. The drawing threshold is 45 and the photograph uses its 80th percentile with a floor of 18. Nearest-edge distances use horizontal, vertical and diagonal neighbours. Tolerance is 1.5% of the shorter dimension or 1.5 pixels, whichever is larger. The two numbers measure edge proximity in opposite directions. Fine details and colours can differ even at high scores. The viewer and CSV withhold percentages for the smallest board views.

The three Vernon back marks were independently aligned on the rules, then fitted by local grey-level contrast. The Williston Lake imprint agrees with Quesnel at 0.921 and cream Mackenzie at 0.893. The Gold Leaf Imprinters is legible on the Williston and Quesnel backs. The cream Mackenzie attribution is probable. The stamp identifies the printer. The clasp supplier is unknown. The stamp in frame 11 reads MADE IN BC CANADA. The similar stamp in frame 21 is less legible. Neither gives a firm name. Seller names were excluded from maker credits.

Historical notes use the linked evidence for campaigns, events, heraldry and institutions. These dates do not necessarily date an individual pressing or patch. The 1977–82 tourism sequence is documented in the comparison book and source records. The Danish sunshine piece remains undated. Some eBay titles and images were available through public search cards. Matching title, design or price can connect a listing to a photograph without proving an individual object’s history. A seller describes another Super Smile as caramel brown. Ageing of the surface is possible, so this colour remains a research lead. The reported HAD variant is attested on bumper stickers only.

The source index contains 178 notes for 175 distinct URLs. Several entries use different parts of the same provincial reference. The modern manufacturing links document example constructions and available sizes. They do not identify any vintage producer.

The models use the SVG silhouette, with separate geometry for the face, edge, base and relevant fittings. Circular pinbacks have curved faces. Textile and enamel relief use normal maps. The artwork textures come from the new SVGs. Imprint drawings reconstruct visible wording and simplify small symbols. Dimensions are nominal, estimated from photographs or illustrative as recorded for each entry. Except where photographed, the reverse treatment and attachment type are inferred. The square Stanley Park pin has a folded frame and punched insert. The diagonal Parks wire, small Three Valley Gap wire and Vernon bar mounts follow different profiles. These are visual studies with no manufacturing tolerances or stitch specifications.

The exported-mesh test compares both finished and front dimensions with their model specifications to within 0.02 mm, checks triangle orientation and projects the obverse against the vector silhouette at 384 pixels. The lowest intersection over union across the 60 models was 0.9988. This is a model-to-drawing consistency check. It cannot determine closeness to an original pressing.

The texture test checks each fully opaque pixel on 60 fronts and five printed backs against a fresh render of its SVG. It also checks where each vertex samples the texture, including the mirrored contours of the backs. Quesnel has a 2,048-pixel front texture. The three Vernon backs have 1,536-pixel textures and a separate test for clipping at the cut edge.

## Files

| Location | Contents |
| --- | --- |
| `svg/` and `back/` | 60 vector fronts and five reverse artwork studies |
| `comparisons/`, `comparisons.csv` | Eight additional vector fronts, references and two corroborating examples |
| `PNG/` | 68 flat transparent renders, 2400 pixels on the longer side |
| `models/` | 60 GLBs with embedded textures and metre units |
| `photos/`, `checks/`, `tests/` | Registered photographs, edge maps and alternate drawings for comparison |
| `outlines/` | Padded PNG observations and matching SVG perimeter overlays |
| `Model sizes/artwork/`, `Model sizes/cut-lines/` | 60 sized vector fronts and their separate centreline drawings in the archive |
| `inventory.csv`, `overlays.csv`, `shape-checks.csv`, `sources.csv` | Object, internal alignment, rim and reference tables |
| `catalogue.json` | Notes, relationships, source notes, calibration, image hashes and measurements |

## Rebuild from the PofBC checkout

The application reads the generated files under `public/pins/`. Its sources live in `scripts/pins/` and `src/pins/`. Run from the PofBC root after installing the project dependencies, including the pinned Patcher submodule. The drawing script uses URW Base 35 OTF faces under `/usr/share/fonts/opentype/urw-base35` and installed Fontsource Roboto and Barlow Condensed. The regular site build can use the checked-in vectors without those system fonts.

```sh
npm run build:pins
node --test scripts/pins/*.test.mjs
npm run export:pins -- tmp/Collection.html
node scripts/pins/flat.mjs tmp/flat
python3 scripts/pins/book.py tmp/Comparison-book.pdf
python3 scripts/pins/scale.py tmp/Size-sheets.pdf tmp/sizes
```

For the before-and-after plates run `python3 scripts/pins/revision.py previous/pins tmp/Design-review.pdf` with the previous edition’s directory containing `svg/`. The listing registrations, image URLs and SHA-256 hashes are in `listings.json`. To recompute the supplemental rim results, run `node scripts/pins/listing-check.mjs tmp/listing-photos` with the matching JPEGs named by each key plus `.jpg`, then rebuild. The build verifies the stored registration and cut-line signatures against the designs.

To check the Quesnel lettering, use the larger frame 43 JPEG identified in `listings.json`. The archive includes the previous SVG under `Checks/`. Run the following command with the two paths adjusted to your files.

```sh
node scripts/pins/quesnel-check.mjs tmp/listing-photos/quesnel.jpg "Checks/Previous Quesnel.svg" public/pins/svg/quesnel.svg
```

For each inscription, the output gives one row per drawing in command order. Each row shows dark-ink intersection divided by union as a percentage at three mean RGB thresholds (90, 110 and 130). The review uses the middle threshold. The same photograph guided the drawing, so this measures its fit to that image. It cannot confirm a typeface.

The rim correction preserves the lettering. At the scale of the 1,200-pixel photo, the white space above the A increases from about 7 to 15½ pixels. Above the left serif of the N it increases from 11 to 19½. The catalogue test checks the two gaps separately from the ink overlap. The archive contains the earlier rim in `Checks/Previous rim.svg`.

The separate lettering check compares the latest drawing with the first hand-drawn version. The larger frame 43 photo gives 81.4% and 91.9%. On the second pin, registration to the whole brooch gives 27.6% and 30.6%. A few pixels of displacement matter for the fine serifs. The optional detail check aligns the pan itself by matching areas around the rim and nugget. It excludes the lettering and uses the same small rotation and shift for both drawings. This gives 73.7% and 78.2% on the second copy. Both registrations are recorded in `Checks/Goldpan.txt`.

```sh
node scripts/pins/quesnel-check.mjs tmp/listing-photos/quesnel.jpg "Checks/Previous Goldpan.svg" public/pins/svg/quesnel.svg
node scripts/pins/quesnel-check.mjs tmp/listing-photos/quesnel-grid.jpg --pan tmp/listing-photos/quesnel.jpg "Checks/Previous Goldpan.svg" public/pins/svg/quesnel.svg
```

The PDF scripts use ReportLab and DejaVu. The size sheets also need PyMuPDF and the Inkscape command-line exporter. To regenerate the photo registrations from the original ZIP, use these commands. The imprint comparison uses NumPy, SciPy and Pillow.

```sh
python3 scripts/pins/unpack.py "untitled folder.zip" tmp/frames
python3 scripts/pins/compare-imprints.py tmp/frames > tmp/imprints-check.json
PIN_INPUT=tmp/frames npm run build:pins
```

The unpacker verifies the expected archive member and SHA-256 for each frame. Without PIN_INPUT the build reads the retained registered photographs. All output names use the stable object IDs in the catalogue.


### The models alone

`npm run build:pin-models` rebuilds the GLBs from the drawings already in `public/pins`, without the original photographs or the URW fonts. Name pins to rebuild only those: `npm run build:pin-models -- ferries lottery`. The models come from the same builders as the site’s 3D view (`src/pins`, `src/backs`), so a change to a recipe there needs this command.

## Adding an observed variant

1. Add a unique ID in the relevant drawing module. Keep the outer boundary as one closed path and the evidence registration as a separate rotated box or four-point map. Record multiple photographs of the same edition in the views.
2. Add a per-object review in `reviews.json` describing the silhouette, distinguishing marks, width evidence and linked sources. Register any new frame with its filename and SHA-256.
3. Add a genuine variant to its series in `profiles.mjs`. For a photographed clasp, record span as a share of width, centre height as a share of height and the angle as seen from the reverse. The model applies the reverse-view sign.
4. Rebuild with the original photographs. Inspect the outline and alternate overlays, run the geometry tests and update the coverage assertions, page groups and inventory counts when the collection grows.
