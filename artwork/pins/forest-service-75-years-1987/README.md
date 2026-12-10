# Forest Service 75 years button, 1912–1987

`src/pins/forest-service/forest-service-75-years-1987.svg` is a **modern reconstruction**, not an authenticated publisher master. The supplied front photograph shows the dates **1912** and **1987**, the inscription **75 YEARS**, and the two-line slogan **“Managing For / The Future”**. Those inscriptions support the anniversary description; they do not establish an exact issue date, production quantity, original dimensions, or adoption date for the underlying logo.

## Shared emblem

The emblem reuses the **22 existing path geometries** inside `tbt-forest-service` in `src/pins/forest-service/three-billionth-tree-1993.svg`. Its source metadata identifies the requested [Departmental Logos → Forests → Forest Service](https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service) recipe, the monochrome treatment, outlined **Kabel Black** lettering, and Forest Oval engine revision `44ec88fc53cd2e4eb45e1f15ab094a98582a0fc2`.

The builder changes placement, IDs and paint, while preserving every source `d` string. SHA-256 of the 22 ordered path strings joined by newlines:

`fc5912f7a7d1c57fed0e901375689548d5f720cdb2830aade7cefe40a0e310a8`

This intentionally uses the collection's shared logo. Its heavy lettering, diamond separators and landscape differ from the finer letters, dot separators and landscape visible on the photographed specimen. The existing vector is itself a documented reconstruction, not a claim to an original 1987 master.

## Constructed artwork and fonts

The background uses manually arranged, progressively larger triangular conifers, with a continuous lower field. The annular ribbon and fold lines are constructed paths. Layout and circular normalization are interpreted from a photograph affected by perspective, dome curvature and glare; the photograph is not traced or embedded.

- Slogan: **Nimbus Roman Bold Italic**, `NimbusRoman-BoldItalic.otf`, converted directly to fitted paths with fontTools. The quotation strokes are constructed parallelograms.
- Ribbon: **URW Bookman Demi**, `URWBookman-Demi.otf`, converted to individual glyph outlines on an elliptical baseline, with a 0.7-unit matching stroke to approximate the heavier printing.
- Neither font is claimed as an identification of the original printing typeface. The SVG contains no text nodes, embedded fonts, raster images or external image/font references.
- Interpreted palette: ivory `#F5F4E9`, dark green `#245E2D`, pale green `#B3CBAF`. These are visual reconstruction colors, not verified ink specifications.

## Object evidence

The supplied `s-l1600 (1).webp` records the front; `s-l1600 (2).webp` records the reverse. The front is a glossy printed round button, with a rolled edge. The reverse shows a recessed metal centre, surrounding shoulder and a safety-pin fastening below the centre. The narrow wrapped rim carries maker wording that appears to read **P.J. NOVELTY CO. LTD.**; punctuation and spacing are not entirely clear. The photographs provide no physical scale. Diameter, thickness, dome depth and fitting dimensions used by the viewer are illustrative.

The seller's watermark belongs to the reference photograph, not the printed design. Reference photographs should remain unaltered as evidence. This vector reconstructs the printed artwork and does not incorporate the photographic watermark, lighting, wear or metal reflections.

## Rebuilding and checking

Run `python artwork/pins/forest-service-75-years-1987/build.py` from the repository root. Python needs `fontTools`; the default font locations are the Debian/Ubuntu URW Base35 paths. For another installation, pass `--slogan-font /path/to/NimbusRoman-BoldItalic.otf --ribbon-font /path/to/URWBookman-Demi.otf`. No font files are redistributed.

The builder verifies that the reused emblem geometry is unchanged, IDs are unique and all start with `fs75-`, and no raster image, live text or foreign-object nodes occur. All drawing and typography is vector geometry. Render with Inkscape or the application's SVG renderer before accepting layout changes.

Main visible group bounds on the 1000 × 1000 artboard, checked with Inkscape:

| Group | x | y | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| `fs75-paper` | 0 | 0 | 1000 | 1000 |
| `fs75-trees` (clipped) | 0 | 0 | 1000 | 1000 |
| `fs75-emblem` | 181 | 77 | 344 | 426 |
| `fs75-ribbon` | 146 | 379 | 404 | 168.259 |
| `fs75-slogan` | 98.788 | 535.748 | 825.969 | 247.321 |

## Standalone 3D model

`forest-service-75-years-1987-domed.glb` is exported from the same production geometry and GLB pipeline as the Pins viewer. It contains the reconstructed print under a glossy celluloid face, a rolled rim, a recessed silver metal back and the photographed style of lower brass-coloured safety pin. The faint maker inscription is documented above and is not reproduced on the model's wrap edge.

The model embeds a 2048 × 2048 PNG face texture in one GLB, with 12 meshes, four materials and the clearcoat extension. Its 57 × 57 × 9.69 mm overall dimensions are illustrative, not measurements of the original button. The PNG is a rendering of the vector artwork; the SVG remains the editable master.

Rebuild with `node artwork/pins/forest-service-75-years-1987/export-glb.mjs`. It uses the repository dependencies and the optional Node canvas adapter `@napi-rs/canvas`. The exporter checks the GLB structure, embedded texture and metre scale before writing. The delivered model was checked with Khronos glTF Validator: zero errors and zero warnings. Its embedded texture matches the current SVG rendering after the expected glTF vertical flip.

## Viewer integration and validation

The button appears in the Forest Service series in Pins and links to the shared Forest Service oval. That logo page links back under reconstruction uses. Front and reverse photos are kept unaltered as information-panel figures; an unregistered photograph is not presented as an exact overlay.

The existing viewer provides Drawing and 3D modes, front/oblique/side/back cameras, adjustable face curvature and SVG/PNG/GLB export. Hit targets follow the visible foreground order so the background cannot intercept the emblem, ribbon or slogan.

Validation for this addition: 44 pin, construction, shared-artwork and internal-logo tests passed. A production build of the actual Pins view and its dependencies completed successfully. Full-site validation runs in the repository's existing GitHub Pages workflow.
