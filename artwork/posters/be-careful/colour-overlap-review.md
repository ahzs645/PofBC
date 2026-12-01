# Be Careful colour overlay review

The reference is the supplied `479 - Window decal - Be Careful - Prevent Forest Fires.jpg`,
a 365 × 285 pixel JPEG. The [Posters viewer](https://projects.ahmadjalil.com/PofBC/?view=posters&poster=be-careful)
uses this registered image under **About → Overlay** with **Colour reconstruction**
selected. **Bulletin monochrome** loads the separately registered 1960 bulletin image.

![Colour scan, current vector and 50 percent blend with lettering details, an ink difference map and colour samples](../../../src/posters/forest-service/be-careful.colour-review.webp)

| Region measured | Overlap with colour scan |
|---|---:|
| Outer silhouette, with lettering filled | 98.25% |
| Red and green ink combined | 85.28% |
| Red ink | 80.19% |
| Green ink | 86.50% |
| Large B lettering | 80.06% |
| PREVENT FOREST FIRES lettering | 30.75% |
| B. C. Forest Service lettering | 6.68% |

The slogan is 224 pixels wide in the scan and 243 pixels wide in the
aligned vector. The ends of the service signature sit about five pixels farther
right in the scan, and the print has periods after B and C. Several rows through
the initials show the green ink ending five to nine pixels farther left in the
scan. The gold rim is thinner at the left in the scan. The vector still uses
the outline and lettering fitted to the bulletin, so these differences are visible
when switching references.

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

One affine fit registers the filled ink silhouettes. For SVG coordinates
`(x, y)`, the corresponding source pixel centres are
`(0.242739x + 0.005836y + 43.157960, −0.003424x + 0.239647y + 38.208245)`.
Type and colour boundaries were measured after this fit, with no local warping.
The outer contour’s symmetric 95th-percentile edge distance is 1.41 source pixels.

Overlap is intersection over union, measured at the JPEG’s native resolution.
Red was classified with `R ≥ 103, R−G ≥ 50, R−B ≥ 49, G ≤ 132`. Green was
classified with `G−R ≥ 7, G−B ≥ 5, R < 110, G < 139`. The cream mask uses
enclosed pale regions in the ink silhouette, with `R ≥ 141, G ≥ 119, G−B ≥ 10`.
Components smaller than four pixels were dropped from the source masks. Small
shifts in the colour thresholds yielded 98.17–98.28% silhouette overlap and
84.98–85.40% combined ink overlap. The smallest letters are sensitive to each
pixel and the JPEG’s edge softness. The difference map shows the red and green
ink together. The paper edge was assessed visually because its tone blends into
the backing.
