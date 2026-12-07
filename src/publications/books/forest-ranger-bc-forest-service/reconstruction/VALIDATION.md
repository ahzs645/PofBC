# Validation: typography revision 2

Validated 6 December 2026.

## Current artwork

- All 48 selected glyph paths, transforms, colours and group metadata reproduce exactly from the reviewed master JSON files using `typography-v2/build_lettering.py` (XML geometry comparison).
- The SVG contains 55 path elements, zero image elements and zero live text elements. The six lettering groups contain 48 paths.
- The single-page cover PDF contains zero embedded images and zero fonts. Its rendering was visually inspected after export.
- The paper gradient and bark layer markup are byte-identical to v1. The changes are confined to lettering and review/record metadata.
- Native-size and enlarged visual review checked R/G/E/F/N/A anatomy, caption counters and terminals, complete serifs and absence of stray components. Intermediate detached fragments were removed before final export. The O was subsequently smoothed with an explicit cubic-curve model.
- Both versions were rendered at 4x and downsampled identically for the common-mask metrics. Every headline glyph and every line improves over v1. These are same-source diagnostics, not independent font identification.
- The final three-page review PDF was rendered and inspected. No clipping, overlaps, missing text or export defects were observed.

## Previous UI validation (v1)

`ui-validation-v1.json` preserves the earlier integration/browser run. It covers desktop/mobile light and dark modes, the CSS fallback, source/reconstruction switching and download checks. It is explicitly a v1 UI record, not a claim that those browser configurations were rerun for this typography revision. The website integration code has not changed in v2; the current local catalogue/asset checks are recorded separately when the integration patch is prepared.

The historical typeface, date, original trim size and original inks remain unverified. Only the supplied front cover has been reconstructed.

## Current local catalogue and integration check (v2)

- All 18 tests in `node --test src/publications/catalogue.test.js` pass against the final revision 2 assets: 18 passed, 0 failed, 0 skipped.
- Every publication record validates, every referenced source/vector/supporting download exists, photographed surfaces have thumbnails, and vector artwork matches its recorded proportions without embedded bitmap elements.
- Source/reconstruction selection keeps the displayed file, evidence, note and downloads together, without carrying a photograph crop onto the vector. Missing back/spine and unknown-binding display rules still pass.
- The integration code is unchanged from v1. No new browser or full-site build run is claimed for this typography-only revision.
- `git diff --check` passes. The exact command, scope and final artwork checksums are in `catalogue-validation-v2.json`.
- The integration is prepared locally only. No push, pull request or public upload was performed.
