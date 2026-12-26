# The eBay photo archive, assessed

`ebay-archive-2026-12-25.json` covers all 716 listings in the photo archive saved on 25 December 2026. For each one it says how well the photographs support a vector, whether the 3D builder can make the object, which drawings in this repository can be reused, and how the back is made. It was compiled on 26 December 2026 from the photographs, one reviewer to a listing, with random spot checks. No page reads it. The photographs are not in the repository.

| `tier` | Meaning | Listings |
|---|---|---|
| `ready` | Vector score of 4 or 5, and the 3D builder makes everything seen on it | 493 |
| `on-site` | The same design, or a variant of it, is already a pin on the site (`onSite`) | 23 |
| `new-part` | Needs something the builder does not make yet (`needs`): sculpted relief, an antiqued face, hanging pieces | 35 |
| `better-photo` | The photographs do not support a faithful drawing (`vectorWhy`) | 129 |
| `not-one-pin` | A lot, patch, paper or clothing | 36 |

- `vector` is a judgement from 1 to 5, not a measurement. Sizes are estimates, some from a ruler in the photograph.
- `reuse` holds repository paths. Often the drawing supplies one part of the picture, such as a flag or logo.
- `back` is what the reviewer wrote. `backing` puts it in the terms of `src/backs/backOptions.js`: pattern, box, text and fitting. Placement is not included, so read it off the photograph when building the pin.
- A `?` in a maker’s stamp is a letter that could not be read.
- `note` flags First Nations art and Olympic marks. Ask for permission before redrawing those.
- Listing titles are the sellers’ words, not evidence of a date or maker.

## What became a pin

Nearly all of the `ready`, `new-part` and `better-photo` listings are now pins on the site, and so are the single pins shown in the lots. Each module in [`artwork/pins/archive/pins`](../../artwork/pins/archive/pins) names the listings it came from. Thirty-six of those 657 listings were left:

| Why | Listings |
|---|---|
| First Nations art or a Nation's own emblem: ask first | 128250895684, 137809281430, 153553039812, 178536288978, 187839407901, 198140050312, 206204250313, 257716937017, 257723366860, 257734506129, 257839209336, 265714360783, 326009071476, 336721734327, 401832781062, 900093498053 |
| The Olympic rings or the 2010 emblem is a main device | 116684287565, 137978448192, 206139277776, 226645701960, 265815394332, 325669821737, 365165987599, 366894106001, 366900885724, 366904585107, 820516834543 |
| Current licensed merchandise or a commercial cartoon | 156149389216, 158207137890 |
| Sculpted all round, which the builder does not make | 115679948506, 366617043875, 396110592630, 840221869687 |
| Richmond Hill, Ontario, not British Columbia | 860250711493 |
| The photograph is too poor to read | 227415361172, 336927658361 |

Of the 36 lots and other objects, 17 held pins worth drawing. The cloth patches among them are drawn in [`artwork/patches/crews-and-clubs`](../../artwork/patches/crews-and-clubs): 860207882638 (Forest Service Compliance & Enforcement), 940058652515 (BC Wildfire Service), 820271809325 (Prince George Fire Center), 206735682132 (BC Rail Police) and five from the jacket in 287731788703.
