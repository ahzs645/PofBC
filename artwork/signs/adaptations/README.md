# Sign adaptations

Artwork that PofBC puts on reconstructed signs in place of what the B.C. Fire Danger 3D collection
drew there (see `ADAPTATIONS` in `scripts/build-fire-danger-signs.mjs`).

## forest-service-tree-oval.svg

The Forest Service tree oval as Departmental Logos draws it
(`?view=internal&internal=forests&internal-logo=forest-service`), in its one-ink colourway: black ink
on white paper, 676 × 844 units.

- **Source:** the vendored Forest Oval engine (`vendor/forestoval`, commit recorded in its README),
  rendered in Chromium by the Departmental Logos page. The frame, scene and separators are the
  engine's own paths, unchanged.
- **Lettering:** the page sets FOREST SERVICE and BRITISH COLUMBIA as live Kabel Black on two text
  paths. Each letter is outlined from the same `Kabel-Black.otf` (opentype.js) at the position and
  angle the browser gave it. The build checks the outlined drawing against the live one: 0.30% of
  inked pixels differ.
- **Tones:** every shape carries `data-tone` (`paper`, `field`, `fleck`, `ink`, `scene`), so that
  a sign recolours its parts separately: the Queen Charlotte board's light lettering on dark paint,
  the flame header's one dark ink on red.
- **Status:** a reference-based reconstruction, not an authenticated government insignia master.

Rebuild with `node scripts/build-forest-service-tree-oval.mjs`, then
`node scripts/build-fire-danger-signs.mjs`.

## Metro Vancouver, from the gallery

The Lower Seymour sign's symbol and wordmark are cut from
`public/identity-regional-districts/metro-vancouver/metro-2011.svg`: the blue horizontal signature
that Metro Vancouver's brand book places at 2011 (PDF page 22), extracted from its native vectors.
The tagline is left off, as on the sign, and the wordmark's brand blue is reversed to white on the
sign's dark band, as photographed. The symbol keeps its own colours.

## smokey/

Smokey Bear for the `bcfs-smokey` sign, from a supplied vector reconstruction of a black-and-white
line drawing signed and dated ’93 (`smokey/reconstruction-notes.md`). The master is all paths: no
embedded images, live text or scripts. Its lettering, buckle, hat contour and shovel were rebuilt;
the fur, folds and plants are source-fitted Bézier contours. The notes report 90.78% exact ink
agreement with the supplied reference and 99.81% of its ink within one pixel. The reference image
itself is not kept here, nor are the package's previews, PDF and review page.

On the sign the bear is drawn alone: the tree, plants, fallen wood, ground, finishing specks and
signature layers are left out, since the photograph shows none of them inside the board. It is
scaled uniformly (0.73) from the photographed paw and shovel, recoloured from black to the sign's
dark ink, and clipped at the header board's lower edge.

The trousers are painted on the sign. The build lays one flat blue (#304670, the median of the
trouser area in the reference photograph) under the line work, as a separate `trousers-paint`
path drawn in the master's units: the outer edges of the trouser ink at the sides and the belt
strap's lower edge at the top. The reconstruction itself is unchanged.
