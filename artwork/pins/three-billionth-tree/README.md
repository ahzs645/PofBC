# The Three Billionth Tree — Planted in ’93

Reconstruction and research, 6 December 2026. This British Columbia Forest Service pinback button is reconstructed from user-supplied front and reverse photographs. The inscription associates it with the province’s 1993 reforestation milestone; its maker, designer, production quantity and exact distribution remain unverified.

## Artwork and source files

| File | Purpose |
| --- | --- |
| [Editable SVG](../../../src/pins/forest-service/three-billionth-tree-1993.svg) | Flat face artwork, organized into named seedling, headline, date and oval groups |
| [Vector PDF](three-billionth-tree-1993.pdf) | Scalable face artwork with native vector drawing objects and no raster image |
| [Front photograph](reference-front.webp) · [reverse photograph](reference-back.webp) | Supplied visual evidence, retaining perspective, glare and surface wear |
| [Shared oval capture](source/shared-forest-service-live.svg) | Monochrome vector read from the user’s linked live PofBC page |
| [Outlined shared oval](source/shared-forest-service-outlined.svg) | Shared vector with its existing Kabel Black text converted to paths using Inkscape |
| [Artwork builder](source/build_artwork.py) | Regenerates fitted outlines from the photograph and composes the shared oval |
| [3D button](three-billionth-tree-1993.glb) | Portable model with an embedded face texture and recessed reverse |
| [Model exporter](export-model.mjs) · [validation report](model-validation.json) | Rebuild and inspect exported geometry, materials, texture, scale and provenance |
| [Front model render](qa/model-front.png) · [back model render](qa/model-back.png) | Oblique views rendered from the actual GLB in Blender |
| [QA review](qa/review.md) · [QA images](qa/) | Validation scope, face render, rectified reference and comparison evidence |

### Reconstruction method

The headline, script date and seedling use photo-derived fitted Bézier outlines. The drawing normalizes the rim to a 1,000-unit circle and uses an estimated affine fit with a 3.5° tilt correction. This is a practical face-on interpretation of a photographed domed object, not a calibrated recovery of the original printing layout.

The interpreted palette is cream **#F3EFD9**, green **#709B3F** and dark **#24251E**. Lighting, ageing and the camera prevent these values from establishing original ink specifications. The SVG contains editable paths and shapes, with no embedded photograph or live text. Letter shapes remain editable; wording is not keyboard-editable as a text box.

The lower emblem deliberately reuses the vector from the [requested Forest Service page](https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service). Its heavier lettering and diamond separators differ from the photographed button’s narrower lettering and dot separators. Reuse preserves the requested shared component; it does not identify that component as the exact 1993 printing master. **Kabel Black describes the modern shared reconstruction’s lettering**, not a verified historical font attribution for this button.

## Recessed reverse and model

The reverse photograph supports a rolled perimeter, broad metal shoulder, indented central well and horizontal wire near the top, held at two mounting positions. The model adds `backStyle: 'recessed-well'` and `fittingStyle: 'stamped-wire'` to the printed-button construction recipe. The central floor recedes toward the front face when viewed from behind; the headline remains printed on a smooth dome.

The current model has an illustrative **57 mm diameter**, a 3.42 mm rolled rim, a 1.425 mm crown and a 2.394 mm recessed well. The total shell depth is 4.845 mm. The earlier render in the QA review shows the previous thicker profile. Dome, sheet thickness, wire dimensions and small mounting details are also estimates. Material names such as celluloid, tin and steel describe rendering choices, not chemical identification from a photograph. This is a visual reconstruction, not measured fabrication geometry.

The GLB uses metres and embeds a PNG rendered from the separate SVG. The SVG remains the vector master; the 3D face uses a texture. The validation report checks finite geometry, rear-facing well normals, embedded texture, materials, scale and provenance. Those checks are distinct from browser rendering and physical manufacture.

From the repository root:

```sh
python artwork/pins/three-billionth-tree/source/build_artwork.py
node artwork/pins/three-billionth-tree/export-model.mjs
blender --background --python artwork/pins/three-billionth-tree/source/render_model.py
```

The artwork builder requires Pillow, NumPy, SciPy, matplotlib, lxml and the Inkscape CLI. The model exporter uses the application’s Three.js and `@resvg/resvg-js`, plus `@napi-rs/canvas`; run its `--help` for alternate dependency and output locations.

The Blender script imports the actual GLB without replacing its mesh, materials or embedded texture. Its two views are recorded in [the render report](qa/model-render.json). The PDF can be regenerated from the SVG with `inkscape src/pins/forest-service/three-billionth-tree-1993.svg --export-type=pdf --export-filename=artwork/pins/three-billionth-tree/three-billionth-tree-1993.pdf`.

## The 1993 event

The May 1993 Forest Service employee newsletter announced **4 June 1993**, at the **University College of the Cariboo in Kamloops**, for the province’s three-billionth-tree ceremony. Kamloops was that year’s provincial forestry capital. Publicity included posters, seed bags and activity sheets, while Forestry Canada supplied seedlings and demonstrations.[1, p. 1]

A later 1993 account, explicitly reprinting a Ministry of Forests press release, records **Forests Minister Dan Miller** performing the symbolic planting in Kamloops on that date.[2, p. 34] The ceremony represented cumulative reforestation planting. No located record establishes that this particular button was distributed there.

Official retrospectives corroborate the 1993 milestone and place the first billion in 1981, second in Surrey in 1989, fourth at Campbell River Museum in 1997, and fifth at the **Prince George Exhibition grounds in 2002**.[3][6]

Two conflicts remain explicit. The advance announcement names a planned **western redcedar**, while the post-event account says **Douglas fir**; species is therefore omitted from the main item description. The announcement gives **1987** for the second billion, whereas the post-event report and official retrospectives support **1989**.[1][2][3][6]

## Oval history and typography

Adderley and Wells’ institutional history tentatively connects the oval’s origins with the First World War and reproduces examples attributed to 1921, May 1922 and 1933. The latter has Forest Service above and British Columbia below. These specimens do not establish an exact adoption day or continuous use of one drawing.[4, pp. 1–3]

October 1981 *Forestaff*, read directly, reports renewed oval approval by that month after official withdrawal in 1969 and continued unofficial use. The renewed permission covered internal ministry and personal employee uses within the provincial Visual Identity Program. The article credits **R. E. Benedict**, citing a memorandum; the 2011 history says the original designer is unknown. The underlying memorandum remains unlocated, so both accounts are retained.[5, pp. 1–2][4, p. 1]

The headline and subtitle are photo-derived outlined lettering; their historical typeface identities remain unconfirmed after [specimen comparisons](font-identification.md). No consulted production record names them. The oval’s Kabel Black setting is confirmed for the shared project vector, but that setting alone does not identify the font printed on the original 1993 button. See the collection’s [Forest Service identity history](../../../docs/forest-service-identity-story.md).

## References

1. **BC Ministry of Forests**, *Forest Service Newsletter*, vol. 3, no. 5, May 1993, p. 1, “Kamloops will be site for three billionth tree.” [Official PDF](https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21213).
2. ***Canadian Silviculture Magazine***, Fall 1993, p. 34, “Minister plants 3 billionth tree,” attributed to a MOF press release. [PDF](https://www.silviculturemagazine.com/sites/default/files/issues/%5Bsite-date-yyyy%5D%5Bsite-date-mm%5D%5Bsite-date-ww%5D%5Bsite-date-dd%5D/CSM%20Fall%201993.pdf#page=34).
3. **BC Government**, 21 March 2013, “B.C. celebrates Day of Forests with seven-billionth tree.” [Release](https://news.gov.bc.ca/releases/2013FOR0030-000563).
4. **Doug Adderley and Rick Wells**, *The BC Forest Service Oval*, 2011, pp. 1–3. [PDF](https://bcfs100.for.gov.bc.ca/docs/pdf/6/406.pdf) · [Institutional record](https://bcfs100.for.gov.bc.ca/bscripts/gallery-expanded-view.asp?item_id=406).
5. **BC Ministry of Forests**, *Forestaff*, vol. 1, no. 1, October 1981, pp. 1–2, “Forest Service Oval Makes Comeback” / “Oval Okay.” [Official PDF](https://www.for.gov.bc.ca/hfd/library/FS_Newsletters/Forestaff_Vol1_1_October_1981.pdf).
6. **BC Government**, 17 April 2008, “Premier celebrates six billionth tree planted in B.C.” [Release](https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2008otp0089-000545.htm).

The 2011 history and 1981 newsletter were downloaded and read directly. The 1993 PDFs were consulted through indexed page text after direct retrieval failed; later official releases corroborate the milestone. No original public listing matching the supplied photographs was verified. Archive links are retained as provenance even when temporarily unavailable.
