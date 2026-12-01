# FIRE NOTICE! — Forest Service pay notice

A vector reconstruction of the supplied British Columbia Forest Service notice, matched to **item 487, “Fire Notice Poster,” in the BC Forest Service Centenary Society gallery**. It is integrated in the Posters collection at `?view=posters&poster=fire-notice`.

The clean drawing uses manually designed headline letters, newly typeset body copy, a regularized border, and a related historical arms reconstruction already held by PofBC. It contains no bitmap tracing and no embedded photograph. Its exact historical typefaces, printing date and engraved arms block remain unverified.

## Files

| File | Use |
| --- | --- |
| [`../../../src/posters/forest-service/fire-notice.svg`](../../../src/posters/forest-service/fire-notice.svg) | Portable master: all lettering outlined, 431 paths, no live text or images. |
| [`fire-notice-editable.svg`](fire-notice-editable.svg) | Live headline characters and body text, with embedded reconstruction fonts. |
| [`fonts/`](fonts/) | Installable custom headline TTF/WOFF, Latin subsets of the selected body fonts, and font notices. |
| [`review/source-and-vector.png`](review/source-and-vector.png) | Rectified source beside the finished drawing. |
| [`review/headline-overlay.png`](review/headline-overlay.png) | Source, second-pass headline and coloured ink comparison. |
| [`review/full-ink-overlay.png`](review/full-ink-overlay.png) | Full-page ink comparison: cyan source, magenta vector, charcoal shared pixels. |
| [`review/body-font-comparison.png`](review/body-font-comparison.png) | Rendered candidates for the “Fire-fighters” lettering. |
| [`review/crest-comparison.png`](review/crest-comparison.png) | Small source device beside the related held engraving. |
| [`source/layout.json`](source/layout.json) | Wording, positions, font weights, colours and measurements. |
| [`source/headline-glyphs.json`](source/headline-glyphs.json) | Editable, manually authored headline geometry. |
| [`source/provenance.json`](source/provenance.json) | Source URLs, credit, checksums and uncertainty record. |
| [`source/transcription.txt`](source/transcription.txt) | Plain-text transcription. |

The drawing has a **1000 × 1400-unit viewBox**. That is a rectified working canvas, not a measurement of the original sheet. The source catalogue describes the physical poster as **approximately 12 × 17 inches**. The site's export uses the reported approximate 12-inch width and preserves the drawing's aspect ratio, yielding 12 × 16.8 inches.

## Source and date

- [BC Forest Service Centenary Society, gallery item 487](https://bcfs100.for.gov.bc.ca/bscripts/gallery-expanded-view.asp?item_id=487)
- [Gallery JPEG](https://bcfs100.for.gov.bc.ca/docs/jpg/7/487.jpg)
- Photo credited by the catalogue to **Daryl Crowley**.
- Both the supplied WebP and the gallery's JPEG are **285 × 380 pixels**. The gallery image is not a higher-resolution original.
- The catalogue explicitly records the poster's date as unknown. Its displayed **1 January 2012** is a catalogue/upload date, not evidence that the notice was printed then.
- The catalogue transcribes the bottom-right code as **F.B. 338 – 1500-531-5404**. That transcription is used in the artwork. The photograph cannot independently resolve all of those characters; the code is not decoded into an asserted printing date.

The unchanged supplied image and the downloaded gallery JPEG are kept separately in `references/`. The app's `fire-notice.reference.webp` is the supplied photo reprojected onto the working canvas, not an enhanced source. The four frame corners and the transformation are recorded in `source/registration.json`. Local wrinkles and uneven lighting remain in the comparison image.

## Lettering and fonts

### Headline: constructed glyphs

**PofBC Fire Notice Display** reconstructs only the letters evidenced by this notice:

`! C E F I N O R T` and a space.

The paths were designed from stems, arms, bowls, counters and Bézier curves. Repeated letters share their underlying geometry. The defining features are the very narrow proportions, flat I, almost closed R bowl, obround O, narrow open C and tapered exclamation mark. The font is a reusable partial reconstruction, not a recovered historical font or an invented full alphabet.

[League Gothic](https://www.theleagueofmoveabletype.com/league-gothic), a revival of Alternate Gothic No. 1, was a research comparison for the general style. It is **not** used in the drawing and is **not** established as the original face.

The custom headline font follows the repository’s existing project terms; no separate license grant is added. `fonts/NOTICE.txt` identifies it as new reconstruction work and makes no rights claim over the source photograph or historical notice.

### Body: fitted Libre Franklin

The body uses the already-held **Libre Franklin** variable source:

`artwork/notices/rule-of-road/fonts/LibreFranklin-VF.ttf`

- Weight **650**: authority paragraph, pay rates and imprint.
- Weight **700**: call-to-service paragraph and board terms.

Rendered comparisons included Libre Franklin 500, 600, 650, 700, 750 and 800; Nimbus Sans Bold; DejaVu Sans Bold; and Liberation Sans Bold. Libre Franklin provided the closest useful treatment of the broad grotesque lettering and the double-storey g. These are chosen substitutes, not a historical foundry attribution.

The [official Libre Franklin project](https://github.com/impallari/Libre-Franklin) describes the family as an interpretation of Morris Fuller Benton's 1912 design and distributes it under the SIL Open Font License 1.1. The two bundled static derivatives are named **PofBC Notice Text 650** and **PofBC Notice Text 700** to make their role clear. They retain the original copyright and OFL, cover 345 mapped Latin and punctuation characters, and are derived during the build. The source variable font stays in its existing repository location.

The authority paragraph uses consistent letter proportions and adjusted word spacing. Other lines and rate components have fitted widths. Each line keeps a single baseline and cap height; the build does not trace glyph contours from the photo.

## Crest and small-print limits

The top device uses the existing component:

`artwork/notices/rule-of-road/components/coat-of-arms-reused.svg`

Its underlying artwork is PofBC's manually reconstructed **1960 Provincial Museum report engraving, printed in 1961**, held at `artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg`. The same 375 path definitions and 17 ellipses are retained, recoloured and fitted into the observed device's footprint.

The stag, ram, shield and crowned-lion arrangement is a related provincial composition. **The photograph is too small to authenticate the exact engraved block.** This component does not establish the poster's date, and it is explicitly labelled provisional in the viewer. The two tiny captions beneath the device are unresolved and omitted. They are not replaced with invented wording.

Other readings are recorded honestly:

- **Section 118** is the best reading of the small photograph.
- **$300** is the provisional reading of the upper penalty. A higher-resolution source is needed to settle it. It is preserved as the photographed reading rather than corrected from another publication.
- The last-day meal charge reads **35 cents**, distinct from the 25-cent hourly rate above.
- Punctuation in the very small text is normalized where the pixels do not settle it.

The paper colour is a selected warm interpretation (`#ded2a9`), and the ink is `#20251e`. Neither is a verified original printing specification. The clean master omits stains, glare, damage and local paper distortion.

## Overlay review and refinement

The headline went through two construction passes. The second pass thickened the F/E stems, refined the R bowl and placement, widened the T stem, and moved/widened the second I. O/C were retained. A proposed N change was rejected because it did not improve agreement consistently.

On the **source-positioned headline component**, at grayscale cutoff 95:

| Diagnostic | First pass | Second pass |
| --- | ---: | ---: |
| Foreground intersection over union | 0.8704 | 0.9116 |
| Mean symmetric edge distance | 0.473 original pixels | 0.322 original pixels |

Improvement also holds at cutoffs 80 and 110. Full methods and results are in `source/headline-comparison.json`. These are **headline-only image-alignment diagnostics**, not a percentage of historical authenticity or a font-identification confidence. The finished poster straightens the headline baseline after whole-page rectification, so these component scores must not be presented as whole-poster scores.

The full-page comparison found that the three duty lines were too tall and slightly low. Their cap height was reduced from 20 to 18 units and their baselines raised by one unit. The layout diagnostic's duty-region tolerant F1 improved from **0.8817 to 0.8983**. That metric allows four working pixels, approximately one original-photo pixel. Authority, rates and board text were retained after review; damaged source ink was not copied into their clean shapes. Both layout passes and the limitations are recorded in `source/layout-review*.json`.

## Editing and rebuilding

Use the outlined master for dependable display or printing. Its ten named layers are:

`fn-paper`, `fn-border`, `fn-crest`, `fn-headline`, `fn-duty`, `fn-authority`, `fn-rates`, `fn-board`, `fn-imprint`, `fn-rules`.

For live text editing, install the three supplied TTFs and open `fire-notice-editable.svg`. It embeds the same fonts for compatible SVG viewers, but desktop editors vary in their support for embedded fonts. Headline characters are individually positioned to retain the photographed spacing. The partial headline font deliberately lacks letters that the source does not show; the body fonts support ordinary Latin editing.

From the repository root:

```bash
python artwork/posters/fire-notice/source/build_headline.py
python artwork/posters/fire-notice/source/build.py
python artwork/posters/fire-notice/source/compare_headline.py
node --test src/posters/catalogue.test.js
```

The build uses Python with FontTools, PyMuPDF, Pillow, NumPy and SciPy. It regenerates the font derivatives, both SVG variants, app comparison image, full-page visual review and structural validation. Production geometry is built from the JSON, font files and held vector component; only the review stage reads source-image pixels. Font outline numbers are rounded to 0.001 font units, well below visible output precision.

The viewer integration includes the collection card, lazy-loaded artwork, reference comparison, nine selectable panels, story text, related-object links and the existing export controls. The existing catalogue/integration suite passed **36 tests**. `source/validation.json` records the 431 paths, absence of bitmap elements/live text in the production SVG, unique IDs, named layers and font hashes.
