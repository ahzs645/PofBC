# Rule of the Road — 1920 and 1921

Two British Columbia Department of Public Works notices rebuilt as scalable vector artwork from the supplied scans.

The large titles are custom letter designs made with smooth Bézier curves, repeated stems, bowls, counters and serifs. The ordinary copy is newly typeset using documented font substitutes. The original scan pixels are not converted into vector contours.

## Start here

The production SVGs are integrated at `src/posters/rule-of-road/`. This directory holds their reproducible sources and review evidence. Running `python source/build_notices.py` generates the export folders listed below; running `python source/make_review.py` regenerates the PDF/HTML review. Generated output folders are deliberately excluded from version control.

| File or folder | Purpose |
| --- | --- |
| `svg/rule-of-road-1920.svg` | Portable outlined 1920 artwork. |
| `svg/rule-of-road-1921.svg` | Portable outlined 1921 artwork. |
| `svg/*-editable-text.svg` | Body copy remains editable as text; custom headlines and arms remain editable vector paths. |
| `Rule_of_the_Road_Notices.pdf` | Both notices as vector PDF pages. |
| `pdf/` | Individual vector PDFs. |
| `Rule_of_the_Road_Review.pdf` | Eight-page source, overlay, type and provenance review. |
| `Review.html` | Self-contained visual comparison, with notice selector, source/vector views, opacity slider and coloured ink comparison. Open locally in a browser. |
| `Rule_of_the_Road_Preview.png` | Clean paired preview; the labels are outside the artwork. |
| `source/` | Layout, authored glyph geometry, reproducible build scripts, font research and validation records. |
| `components/` | Reusable headlines and historical arms. |
| `fonts/` | The actual reconstruction fonts and their original license notices. |
| `references/` | Unchanged copies of the two uploaded scans. These are references only, not embedded in production artwork. |

The SVGs preserve the scan aspect ratios: **1438 × 1473** for 1920 and **1043 × 1176** for 1921. The PDFs use a **210 mm working page width**, with proportional height. The original printed sheet dimensions have not been established; these are not claims of original physical size.

## Typeface findings

The exact original foundry faces remain **unconfirmed**. The selected modern fonts are reconstruction substitutes, not historical attributions.

| Element | Treatment used |
| --- | --- |
| 1920 large title | Custom condensed Roman capitals with bracketed/wedge serifs; optical-size treatment of the smaller O. |
| 1920 department heading | C059 Bold. |
| 1920 district instructions and effective date | Libre Caslon Text Bold. Cheltenham Bold is the likelier period face, but no licensed copy has been tested. |
| 1920 ordinary copy and imprint | C059 Roman, a Century Schoolbook-style substitute, set about 10% wide. |
| 1921 large title | Custom heavy, extra-condensed gothic with the distinctive narrow O and U counters. |
| 1921 department heading | URW Bookman Demi. |
| 1921 central announcement | Libre Franklin Black, a Franklin Gothic revival (ATF, 1902). |
| 1921 ordinary copy | Old Standard TT Bold, chosen for the small, heavy printed serif treatment. |
| 1921 imprint (office, address, date) | Besley Black, a Clarendon revival. The printer code No. 5522 uses C059 Bold. |

`gpu-font` 0.4.2 was actually run locally on CPU: eight crops against Google Fonts, Adobe Fonts, DaFont and GitHub catalogs. Four 1920 crops were also tested after cleanup. The model frequently ranked distressed or decorative fonts because of the old print's texture. Rendered same-text candidates and visible letter anatomy informed the choices above. Raw results are retained in `source/gpu-font-results.json` and `source/gpu-font-clean-results.json`.

The model returns similarity scores, not identification probabilities. It can return the closest available candidate when the original face is absent. See [gpu-font's documentation](https://github.com/dy/gpu-font).

## What was rebuilt and checked

- Both titles were constructed from designed glyphs, not bitmap outlines. Repeated large Rs share their underlying design.
- **36 lines and 200 words** of body/imprint text were transcribed and placed individually. Each line is set at one size on one baseline, in one set width taken from its words' median (limited to 90–110%, like a condensed or expanded cut). Each word then meets its measured width with letter spacing, plus at most a 3% residual. Words are never stretched individually, so letters keep the same proportions throughout a line.
- Both 1920 underlines were rebuilt as straight rules.
- The 1921 source is deskewed for comparison using `clean_y = source_y + 0.021 × (x − 521)`. The finished title uses level baselines. Local wrinkles, ink spread, ruling and paper damage are omitted.
- The printed dates and the later effective dates are kept distinct: 10 June 1920 / 15 July 1920, and 1 December 1921 / 6 a.m. on 1 January 1922.
- The small imprint codes are retained: **19-2** and **No. 5522**.
- The final outlined SVGs contain no image elements and no live text. Their PDFs contain no bitmap images.

### Line fit

`python source/score_lines.py` scores every typeset line against the scans and writes `source/line-fit-scores.json`, keeping the first build's scores as `before`. The 29 November revision measured each candidate face at its true proportions, then changed the faces above and re-measured five word boxes (1920 RIGHT:, which had included a speck of dirt; 1921 the, December, 1, and 1921). Ink-weighted line F1 went from 0.843 to 0.858 (1920) and from 0.869 to 0.876 (1921). The largest gains are in the 1921 date (0.63 → 0.80), 1920 RIGHT: (0.79 → 0.91), the 1921 imprint (+0.05) and the 1920 traffic lines (+0.02 to +0.06). Lines in unchanged faces lost up to 0.045, the price of no longer stretching individual words. See `source/font-research.md`.

### Overlay refinement

The 1920 title went through three refinements after its first construction. Whole-headline foreground overlap improved from **87.00% to 92.01%**. The smaller OF THE improved from 75.48% to 87.29%. Changes corrected the R bowl and stem, U counter, L foot, E arm, A cap/serifs, and small-word placement.

The 1921 title went through three construction passes, improving registered foreground overlap from **90.03% to 90.25% to 92.36%**. The U slot, R stem/leg, smaller F/T/H and D counter were refined.

These are **headline-only geometric diagnostics** with explicitly recorded thresholds. The two studies use different source-mask treatments and should not be compared as a single accuracy ranking. The 1921 metric applies to the source-positioned variant, while the finished notice levels the baselines. They are not whole-notice accuracy, original-font identification confidence, or proof of historical authenticity.

## Coat of arms: reused, with an explicit limit

The component reuses PofBC's manually constructed:

`artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg`

[Source at the inspected repository commit](https://github.com/ahzs645/PofBC/blob/bbc92b8e64bb67c206508a672323a0a666b869ea/artwork/recreation-conservation/supporting_arms/BC_Arms_1960_Museum_Refined.svg).

It follows the 1960 Provincial Museum annual-report engraving, printed in 1961. Its horizontal ribbon tails, separate SINE scroll, tall shield and supporter arrangement are the closest composition among the held candidates inspected. This adaptation preserves all **375 path definitions and 17 ellipses**, changing the ink to black, internal paper fills to white and the viewport. It is fitted to the notices' observed footprints.

**It is not the exact engraving in either notice.** The crown, lion face, antlers, hatching and motto differ. Its later source does not establish that this particular drawing was used in 1920 or 1921. The comparison report shows this openly; the arms remain the main fidelity limitation. See `source/arms-provenance-and-placement.json` for the source checksum and transformations.

## Editing

The production SVGs have named layers:

`coat-of-arms`, `department-heading`, `main-title`, `body-copy`, `traffic-instructions`, `imprint` and `paper`.

For text editing in Illustrator, Inkscape or another desktop application, install the supplied fonts and open an `-editable-text.svg`. Those files also embed web-font data for compatible viewers. Desktop support for embedded SVG fonts varies; the outlined SVGs are the dependable visual masters.

To alter the custom large letters, edit the Bézier definitions in `source/headline1920.py` or `source/headline1921.py`, then run:

```bash
python source/rebuild_components.py
```

To edit body wording or positioning, update `source/layout-words.json`, then run:

```bash
python source/build_notices.py
```

The main build uses Python, `fonttools` and `pymupdf`. Regenerating the review additionally uses Pillow, NumPy, SciPy, ReportLab and system DejaVu Sans. The production build reads vector components, font files and measured layout JSON; it does not trace the source images.

## Source record

The uploaded files are the authoritative layout references. The precise original publication of each supplied crop is not assumed.

- [Lake Country Museum: The Rule of the Road in British Columbia](https://lakecountrymuseum.com/the-rule-of-the-road-in-british-columbia/) supplies 1920 historical context and identifies a Vernon News notice of 8 July 1920.
- [Victoria Daily Times, 23 December 1921, digital page 20](https://archive.org/details/victoriadailytimes19211223/page/n19/mode/1up) independently corroborates the second notice and the printer code No. 5522. The page index was checked against the archive's OCR, scan metadata and page image.
- [Old Standard TT](https://github.com/google/fonts/tree/main/ofl/oldstandardtt), [Libre Franklin](https://github.com/google/fonts/tree/main/ofl/librefranklin), [Besley](https://github.com/google/fonts/tree/main/ofl/besley), [Libre Caslon Text](https://github.com/google/fonts/tree/main/ofl/librecaslontext) and [URW base35](https://github.com/ArtifexSoftware/urw-base35-fonts) are the font sources. The variable fonts are kept unchanged (`*-VF.ttf`); the build takes static instances from them (Libre Franklin 900, Besley 900, Libre Caslon Text 700). Archivo Black, Barlow Condensed, URW Bookman Light and PT Serif Bold are retained only as tested comparison candidates. Original license notices are in `fonts/`.

This package is labelled as a reconstruction throughout. It is not an official provincial artwork master.
