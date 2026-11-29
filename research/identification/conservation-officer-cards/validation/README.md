# Identification integration validation

The browser integration run on 29 November 2026 passed **37 checks**, produced **17 screenshots**, and checked **14 downloads**. There were no uncaught browser errors or failed HTTP resources. The complete measurements, source hashes, export hashes and environment versions are in [results.json](results.json).

## Tested versions

| Component | Version |
| --- | --- |
| PofBC base commit | `bbc92b8e64bb67c206508a672323a0a666b869ea` with the Identification working tree identified by the source hashes in the report |
| Template Printer submodule tested | `9ed04d79ffbf3b7b0669a6c3f3a708ae39b08c5e` |
| Final published Template Printer pin | `239a81b36560cc86bd60b63670cb9249979a9db6` |
| Nested editor build | Same Template Printer revision; the build stamp and dependency-lock hash are recorded in the report |
| Node | `v24.22.3` |
| Playwright | `1.57.0` |
| Chromium | `158.0.8127.0`, headless with SwiftShader WebGL |

The final published printer pin differs from the tested pin only in `.github/workflows/card-recreation.yml`: its recreation-proof job uses Ubuntu 24.04 instead of `ubuntu-latest`, with an explanatory comment, so its pinned Playwright release has a supported browser-install environment. Application source and assets are identical. The editor build stamp was refreshed for that final pin; `results.json` retains the exact revision and build stamp exercised by the browser run.

The dependency setup used the repository's documented TeX Gyre Heros fallback for unavailable local Helvetica in the unrelated site identity assets. The Identification checks used the explicitly bundled card-study fonts in each SVG and package.

## What passed

- All four catalogue entries load their editable artwork. Leighton remains wholly vector; the three portrait cards retain the declared embedded raster portraits.
- Reference comparison and difference blending work, edited values survive a reload, and restoring source values resets the study.
- Editable and browser-outlined SVG downloads preserve the selected physical width. With deliberately edited names, numbers and appointments, isolated glyph extents differ by at most two raster pixels at a 1200-pixel rendering width. Native text hinting and path antialiasing are not expected to produce identical pixels.
- The Leighton PDF at the selected 100 mm width has a page size of 283.464567 × 198.145461 points and no raster image XObject. Its text is outlined as vector artwork.
- All eight package cases—each card's current download and original source package—load through the pinned printer package reader. Name, number and appointment edits remain on one line and use the saved SVG nodes. Manifest positions agree with rendered baselines within 0.001 percentage points, including the cropped Leighton and Lenfesty coordinate transforms.
- Packaged fonts load without missing-family reports. Original-package portraits survive the import/render cycle, the Lenfesty surface mark stays in laminate metadata, and no reverse is invented.
- Lenfesty's film SVG uses the pouch dimensions, including the selected margin. Moving the mark between film and insert changes the relevant export, and hiding the historical portrait removes the image.
- The host preview supports assembled and exploded views, keyboard rotation, reset and flip. It releases its canvas when returning to the flat view.
- The dark theme and 390-pixel mobile layout have no horizontal overflow.
- The built, same-origin Template Printer editor opens each original ZIP through its `index.html?url=…` link, imports the expected field values, and exposes the laminated-card form. The Lenfesty form displays its independently attached front-film artwork.

## Follow-up: insert corners and laminate defaults

The original 37-check report predates a one-line correction in `editCardSvg`: changing the insert radius now updates the generated `#card-insert-clip` rectangle as well as the paper and outer trim. Previously, reducing the radius could leave the original rounded clipping in place.

The focused follow-up in [trim-results.json](trim-results.json) passed four radius cases: Leighton and Lenfesty at **0 mm** and **12 mm**. For every case, the paper, original clip and outer trim have the requested radius in SVG coordinates. Browser rasterization confirms that all four sampled corners are fully opaque at zero radius and fully transparent at 12 mm, while the centre stays opaque.

A metadata follow-up makes `catalogue.laminateDefaults` the shared source for the host's initial form and the original ZIPs. Four additional focused browser checks downloaded packages from fresh host views and verified that their laminate metadata exactly matches both the catalogue and the corresponding original package: margin, radii, insert and film thickness, opacity, gloss, tint, and any surface-artwork reference. The earlier nested Lenfesty form screenshot predates this default-setting synchronization; its artwork is unchanged, and current settings are recorded in the follow-up report.

All eight focused cases passed, with no browser errors or failed HTTP resources. The full 37-check suite and its original report were not rerun or overwritten. This follow-up used final printer pin `239a81b36560cc86bd60b63670cb9249979a9db6`. Updated source and package SHA-256 hashes are below; the browser-script hash and complete environment details are also recorded in the separate report.

| Updated file | SHA-256 |
| --- | --- |
| `src/identification/artwork.js` | `51be156df54f4b69d618757b462716892f975985da7670b25061f5737ff383b8` |
| `src/identification/catalogue.js` | `1f4b4e42b76cf3c2d302cae03723576724200d61fa95ef281732905a727646b4` |
| `src/identification/IdentificationView.jsx` | `68dc94d515e3e944cff70379703e18cf73452756bd66c85695e756355a910f7f` |
| `public/identification/leighton/original.template-printer.zip` | `c344de00bb40d7ab974aeca292fb814019618e9e9bbee8239712edc6efc79f54` |
| `public/identification/sinclair/original.template-printer.zip` | `cf23f9edcbaabf0fc0aa2fa2966bbd6669f0a438e48bd94cc649e10596b75076` |
| `public/identification/lenfesty/original.template-printer.zip` | `009b2edfda68dc0b13068fb07424eaf1ebc451ae88ebc9794d1eb54c10787631` |
| `public/identification/fowkes/original.template-printer.zip` | `4997fe3c36dd4ef33ea5ab475c3a8d7073c9275d8f24ef9e6d85d977096c200c` |

## Proof images

| Subject | Reference comparison | Assembled preview | Separated layers |
| --- | --- | --- | --- |
| R.K. Leighton | [Comparison](leighton-comparison.png) | [Laminated](leighton-laminated.png) | [Layers](leighton-layers.png) |
| R.W. Sinclair | [Comparison](sinclair-comparison.png) | [Laminated](sinclair-laminated.png) | [Layers](sinclair-layers.png) |
| J.N. Lenfesty | [Comparison](lenfesty-comparison.png) | [Laminated](lenfesty-laminated.png) | [Layers](lenfesty-layers.png) |
| W.H. Fowkes | [Comparison](fowkes-comparison.png) | [Laminated](fowkes-laminated.png) | [Layers](fowkes-layers.png) |

Additional views: [desktop](leighton-desktop.png), [dark theme](fowkes-dark.png), [mobile](fowkes-mobile.png), [nested Leighton editor](nested-editor-leighton.png), and [nested Lenfesty laminate form](nested-editor-lenfesty-laminate.png).

These are implementation proofs. Historical image registration and reconstruction scores are documented separately in the parent research directory. Neither browser rendering nor these checks establishes a measured original size or which physical surface carried the historical Lenfesty emblem.

## Reproduce

Prepare the pinned submodules and dependencies using the repository instructions, then run:

```sh
npm run build:assets
npm run build:template-printer
node scripts/check-identification-browser.mjs
```

The script starts and stops its own Vite server on `127.0.0.1:4179`; the server and browser remain in the same process environment. Playwright is optional validation tooling, rather than a new application dependency. When it is installed outside the repository, set `NODE_PATH` to its containing module directory. `CHROMIUM_EXECUTABLE_PATH` can select an existing Chromium executable; otherwise Playwright uses its installed browser.

`IDENTIFICATION_QA_DIR` changes the output directory, `IDENTIFICATION_QA_PORT` changes the local port, and `CHROMIUM_ARGS` accepts a JSON array of launch arguments. The default launch enables software WebGL for headless validation. Export files are checked in a temporary directory and removed after their hashes and measurements are recorded.

To run only the insert-radius and initial-setting regressions and write `trim-results.json`, use `IDENTIFICATION_QA_ONLY=trim node scripts/check-identification-browser.mjs`. A normal full run now includes those eight cases as well.

The script deliberately refuses a stale nested-editor build stamp. Rebuild the editor after moving the submodule pin. A later pin that only changes CI configuration does not alter the application source tested here; this report retains the exact tested revision.

## Existing baseline result

The earlier repository-wide baseline completed 1,419 tests: 1,410 passed, eight were skipped, and one existing airport-artwork test failed. The failure was `src/airports/airportArtwork.test.js`, “Vancouver airport preserves the white lettering cut out of its three coloured panels”, where `collectedDisplay(entry.asset, 'dark').plate` was undefined rather than true. Those files were unchanged. The final run above targeted Identification and its printer integration rather than repeating the unrelated baseline.
