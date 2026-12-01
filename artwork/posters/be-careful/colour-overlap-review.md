# Be Careful colour overlay review

The reference is the supplied `479 - Window decal - Be Careful - Prevent Forest Fires.jpg`,
a 365 × 285 pixel JPEG. The [Posters viewer](https://projects.ahmadjalil.com/PofBC/?view=posters&poster=be-careful)
uses this registered image under **About → Overlay** with **Colour reconstruction**
selected. **Bulletin monochrome** loads the vector and reference for the 1960
bulletin illustration.

![Colour scan and before-and-after 50 percent blends, with enlarged lettering and ink difference maps](../../../src/posters/forest-service/be-careful.colour-review.webp)

| Region measured | Earlier vector | Revised vector |
|---|---:|---:|
| Ink silhouette, with lettering filled | 98.25% | 99.57% |
| Red and green ink combined | 85.28% | 97.99% |
| Red ink | 80.19% | 98.26% |
| Green ink | 86.50% | 97.11% |
| All cream lettering | 54.75% | 95.85% |
| PREVENT FOREST FIRES lettering | 30.75% | 93.19% |
| B. C. Forest Service lettering | 6.65% | 79.71% |

The colour scan’s slogan is 19 pixels narrower than the earlier vector.
The revision fits each letter to the colour scan and places the service
signature farther right, with periods after the B and C. It also reshapes
the large initials, moves the green–red join left through the initials,
and follows the print’s thinner paper rim and irregular tree and flame edges.
The colour and bulletin drawings each have their own vector paths. The
reconstruction uses flat fills, with the print’s creases and surface wear
visible in the scan.

## Display colours

| Region | Earlier estimate | Scan median used in the vector |
|---|---:|---:|
| Forest green | `#17412D` | `#173F2A` |
| Vermilion | `#CF261F` | `#CF1A19` |
| Cream lettering | `#F5DDA7` | `#F2DAAB` |
| Warm paper edge | `#DCB97C` | `#EAC488` |

The sample uses median sRGB channel values from the ink interiors, the interior
of the cream letters, and the bottom gold strip at x 58–308, y 250–253 in the JPEG.
The largest shifts are a stronger red and a lighter, warmer paper edge. The
samples represent the aged specimen and its capture conditions.

## Measurement

Both colour vectors use the same affine registration established for the
earlier comparison. For SVG coordinates
`(x, y)`, the corresponding source pixel centres are
`(0.242739x + 0.005836y + 43.157960, −0.003424x + 0.239647y + 38.208245)`.
The scan uses this single registration throughout. The ink silhouette’s
symmetric 95th-percentile edge distance dropped from 1.41 to 1.00 source pixels.
Changes to the vector used per-letter registration, bounded adjustments to
Bézier curves, and a new green boundary fitted through visible colour edges.

Overlap is intersection over union, measured at the JPEG’s native resolution.
Red was classified with `R ≥ 103, R−G ≥ 50, R−B ≥ 49, G ≤ 132`. Green was
classified with `G−R ≥ 7, G−B ≥ 5, R < 110, G < 139`. The cream mask uses
enclosed pale regions in the ink silhouette, with `R ≥ 141, G ≥ 119, G−B ≥ 10`.
Components smaller than four pixels were dropped from the source masks, with
the two periods included in the lettering mask. Small shifts in the colour
thresholds yielded 99.46–99.58% ink silhouette overlap and 97.62–98.10% combined
ink overlap after the revision. The smallest letters occupy only a few
pixels in the JPEG. The difference maps show the red and green ink together.
The paper edge was checked visually against the scan because its tone blends
into the backing.
