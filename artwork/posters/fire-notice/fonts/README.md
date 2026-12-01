# Reconstruction fonts

## PofBC Fire Notice Display

The TTF and WOFF contain only `! C E F I N O R T` and space. They were manually constructed from the visible headline; the exact historical font is unknown. The SVG master positions its letters individually, so generic typed spacing will not exactly reproduce the poster.

Project provenance and terms for the new geometry and font software: `NOTICE.txt`. No separate license grant is added; the existing repository package is marked UNLICENSED.

Edit `../source/headline-glyphs.json`, then run `../source/build_headline.py` to rebuild the partial font and source-positioned headline component.

## PofBC Notice Text 650 and 700

These are renamed Latin/punctuation subsets of **Libre Franklin**, generated at weights 650 and 700 for the notice's editable SVG. Each contains 345 mapped characters. They retain the original font copyright and **SIL Open Font License 1.1**, included as `OFL-Libre-Franklin.txt`.

The complete variable source already resides at `artwork/notices/rule-of-road/fonts/LibreFranklin-VF.ttf`; no second variable-source copy is added. The build reads that file. [Libre Franklin source project](https://github.com/impallari/Libre-Franklin).

Install all three TTF files when editing the live-text SVG in a desktop editor. The SVG also embeds them for compatible viewers. The outlined production SVG needs no installed fonts.
