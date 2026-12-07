# Validation review

Reviewed on 6 December 2026. This documents checks of a reconstruction; it does not authenticate the original artwork or provide measured production dimensions. After the temporary workspace reset, the implementation was restored and all generated files were rebuilt from the supplied photographs and the requested shared oval, then checked again before creating the pull request.

## Application and construction

`node --test src/pins/pins.test.js src/pins/recessedBack.test.js` passed **23 tests with zero failures**. Coverage includes catalogue and layer relationships, compatible construction recipes, a well recessed toward the face with clearance even at zero dome, rear-facing normals, real mounting holes, upper wire placement and unchanged default plain backs.

A focused production build of the actual `PinsView` and its dependencies passed with Vite 8.3.0: **718 modules transformed**. The temporary entry imported React, the real `PinsView`, `site.css` and `ui.css`; it used the repository public directory, the React Vite plugin and deduplication of React, React DOM and Three.js. This was a Pins-view compilation, not a run of the entire application's generated-asset pipeline. Vite reported a large-chunk advisory for the Three.js bundle.

Interactive browser checks of the new entry, including WebGL interaction and theme switching, remain unverified. The available browsers could not reach the earlier temporary workspace preview. The SVG and exported model were inspected independently as described below.

## Flat artwork

The master SVG contains **28 paths, no live text, no raster image and no duplicate IDs**. Its headline, script and seedling are fitted from the supplied photograph. The requested shared oval is an intentional substitution and is kept separately documented.

The one-page PDF contains **24 vector drawing objects, no raster images and no embedded fonts**. It was rendered and inspected alongside the SVG preview. Both are scalable artwork; their page size is not evidence of the physical button diameter.

The [artwork report](artwork-validation.json) records source hashes, estimated normalization, contour counts and source-mask overlap. These overlap figures compare the reconstruction with the same masks used to derive it, so they are not independent evidence of authenticity or undistorted original geometry.

## Exported model

The [model validation](../model-validation.json) checks the actual GLB structure, finite geometry, well normals, metre-scale wrapper, dimensions, materials and embedded texture. It samples **441 embedded pixels** against the SVG-derived source texture, including opacity and multiple artwork colours. This guards against a valid PNG container holding a blank image.

The [render record](model-render.json) identifies the exact GLB by SHA-256 and records the Blender version, camera positions and settings. The front and back images import that GLB without replacement geometry or materials. Review confirmed the face texture orientation, printed dome, recessed metal centre, broad shoulder, narrow rolled perimeter, upper wire, tabs and left-side catch as viewed from behind.

The diameter is illustratively **57 mm** and the well depth **2.85 mm**. Sheet thickness, wire dimensions, material finish and small mounting details are also estimates. The SVG is the editable vector master; the GLB uses an embedded raster texture on its printed face. These offline checks do not certify manufacturing suitability or browser rendering.
