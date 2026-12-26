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
