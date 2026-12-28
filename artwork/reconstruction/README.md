# Drawing sources

The scripts here produce editable paths, proofs and catalogue entries. Preserve the published file and its attribution alongside every reconstruction.

The catalogue records the published source and export separately. For the gallery, the `builder` field in [the index](../../src/gallery/rasterReconstructions.json) identifies the drawings rebuilt here. Older illustrations sometimes have their own scripts or were supplied as drawings. Some working recipes need a separate publication extraction. They stay outside the default rebuild until the source file and measured placement have been checked.

- The [arms notes](arm-review.mjs) describe each distinct illustration. [Shared parts](arm-shares.mjs) records the measured placements.
- The [First Nations notes](nation-review.mjs) and [shared parts](nation-parts.mjs) keep each Nation’s variants together.
- The [seal](../shared/energy-seal.mjs) uses the province’s supplied No. 33 artwork and separately measured [lettering](../shared/energy-lettering.json).
- The [gallery builder](build-gallery.mjs) resolves the source file for each design. The [review notes](../../research/identity/arms-review-2026-12-27/) explain the comparisons.

For each comparison, register the original and the proposed vector at full size and compare the two at half opacity. The outline should agree in light and dark previews. Keep uncertain lettering, outlines and colour choices visible in the notes. A physical source and its reconstruction can have different margins.

## Rebuilding an illustration

From the project root install the main project dependencies with `npm ci` and the separate Sharp dependency with `npm ci --prefix artwork/reconstruction`. Use Node 22.12 or newer and choose a writable directory outside the repository for proofs. The checked-in contours were fitted with Potrace 1.16. Install it on the command path for these commands.

```sh
export POFBC_FITTER=potrace
node artwork/reconstruction/build-gallery.mjs --list
PROOF_DIR=/tmp/pofbc-proof node artwork/reconstruction/build-gallery.mjs --proof-only bcgs-survey-seal
node artwork/reconstruction/build-gallery.mjs bcgs-survey-seal
python3 scripts/build_collected_display.py
```

The list gives the design ID, published file ID and export path. Without an ID, the command processes every registered gallery recipe. The proof-only run leaves downloads, card previews and the index untouched. A normal run validates the whole selection before writing. Review its proof and regenerate the card previews before committing. For new placements, record the crop and any offset in [gallery-fits.mjs](gallery-fits.mjs) and check the comparison with [register.mjs](register.mjs).

The builders also accept a `POTRACE` executable path. Without either setting they use the portable JavaScript fitter. Use `POFBC_FITTER=curves` to select it explicitly. It fits different curves, so generate a proof before replacing a drawing. Different renderers, font decoders and image libraries may round points differently. Check the actual shapes, counters and colours at full size.

The [Port Hardy crest](gallery/hardy-crest.mjs) is a preliminary reconstruction. Its right supporter uses seven paths from the fire department’s [existing drawing](../../public/fire-departments/emblem-specs.json). The first comparison uses the district’s 509-pixel print. Select the full fire badge to compare its central roundel.

## Checking related drawings

Run `node artwork/shared/build.mjs --check` to check the Energy Commission seal and the other drawings assembled from existing parts. Check native extracts with `node artwork/shared/badge-arms.mjs` and `node artwork/shared/website-wordmark.mjs --check`. The [study index](../../research/identity/arms-review-2026-12-27/imagegen/) records the input order, prompts and details rejected during review.

The provincial builder takes specimen numbers. The arms and [First Nations](../../research/first-nations/README.md) builders take artwork IDs. For a change to shared geometry, rebuild the affected versions together. Omitting the selection processes the full catalogue. The following commands write the SVGs and keep visual proofs outside the repository.

```sh
export POFBC_FITTER=potrace
export PROOF_DIR=/tmp/pofbc-proof
export PNG_DIR=/tmp/pofbc-png
node artwork/reconstruction/build-province.mjs
node artwork/reconstruction/build-arms.mjs
node artwork/reconstruction/build-civic.mjs
node artwork/reconstruction/build-nations.mjs
npm run build:first-nations
node artwork/reconstruction/build-gallery.mjs
node artwork/reconstruction/register.mjs
python3 scripts/build_collected_display.py
```
