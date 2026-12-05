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
