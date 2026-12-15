# Don’t Be a Firefinger

An undated British Columbia Forest Service poster reconstructed from a supplied
[575 × 850 JPEG](../../../src/posters/forest-service/firefinger.reference.jpg).
The scan carries a BC Forest Discovery Centre watermark. No accession number,
original print size, artist or year has been verified. The five-pixel-high
imprint at lower left is tentatively read as “F. P. 50”.

## Files

- [Firefinger.svg](Firefinger.svg) is the nine-layer outlined master. The hand,
  flame and cigarette are original Bézier drawings. The paper and three inks
  approximate the scan. The reconstruction omits the scan edge, watermark and grain.
- [Firefinger-Live.svg](Firefinger-Live.svg) has five editable lines. It embeds
  [Firefinger Display](Firefinger-Display.otf) for browsers. Install the font
  for editors that ignore embedded fonts. It covers A–Z, 0, 5 and selected
  punctuation. Letters have individual positions.
- [The archive](../../../public/posters/firefinger/Firefinger.zip) also holds
  the 11.5 × 17 inch vector PDF, 2300 × 3400 PNG, equal blend, overlap sheet,
  [offline viewer](../../../public/posters/firefinger/Comparison.html) and file guide.
  The export size preserves the original aspect ratio.
- Run `node artwork/posters/firefinger/web-copy.mjs` from the repository root
  to regenerate the site drawing from the outlined master. It removes editor
  metadata and prefixes IDs and references for inline use.

## Artwork and evidence

The sloping lines are set at −42°. Helvetica Bold led the [twelve shape
comparisons](overlap.json) by about 0.05 percentage points, after fitting each
of 27 large characters in position, height and width. The original typeface
remains uncertain. Firefinger Display is a new set of capitals designed for
the reconstruction.

The [one-ink oval](../../../src/internal/forest-service-one-ink-oval.svg)
from PofBC replaces the small seal at lower right. The same paths appear in
the poster at a uniform scale and in charcoal ink. The scan shows a related
oval with differences in the lettering and landscape.

The offline viewer includes the scan, the outlined drawing, an ink map and
the measurement thresholds. Rendering at 4× and averaging back to the original
grid gives 161,086 shared ink pixels out of 165,726 pixels with ink in either
image (97.2% intersection over union). This includes the replacement seal
and excludes three pixels at the left and two at each other edge.

Run `python3 artwork/posters/firefinger/overlap.py` with NumPy and OpenCV to
check the [archived proof](Firefinger.png) against the scan and the counts
in [overlap.json](overlap.json). See the [equal blend](Overlap.png), the
[ink map and type study](Overlap-study.png) or the [print PDF](Firefinger.pdf).
