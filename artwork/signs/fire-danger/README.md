# Fire danger rating signs: the B.C. Fire Danger 3D collection

The source package behind the **Fire danger rating signs** series in the Signs view
(`?view=signs&sign=kamloops-2023`, and the 1938 notice at `?view=signs&sign=fire-day`). It was
supplied as `BC_Fire_Danger_3D_Collection.zip`: fifteen fire-danger sign reconstructions, each with
an outlined vector face, a separate marker, a registered source photograph and an interpretive 3D
installation. It is kept here as supplied minus its built applications (`dist/`), the reference
photographs, review renders and `node_modules`.

| Here | What it is |
|---|---|
| `data/catalogue.json` | Each sign: title, the evidence's date and kind, issuer, source link, rating classes and colours, the rating shown, limitations and confidence |
| `data/vector-art.json` | Each sign's pieces as SVG: the face (`staticSvg`), the marker at the documented rating (`pointerSvg`), and Lantzville's water marker and the ban or closure boards (`waterSvg`, `banSvg`) |
| `data/overlays.json` | Each source photograph flattened to the face (WebP), with a note on the registration |
| `data/mechanics-*.json`, `MECHANICAL_EVIDENCE.md` | What is documented of each installation and what the model assumes |
| `OVERLAP_REVIEW.md` | The package's alignment of each face to its photograph, and its corrections |
| `svg-outlined/` | The fifteen faces with every rating state, lettering outlined |
| `package-src/` | The package's own viewer: `scene.js` (the 3D installation), `mechanics.js`, `installations.js`, `main.js` |
| `research-notes/` | The package's research notes on the historical and modern specimens |
| `migration-design-notes/` | Migration Design's editable-version notes and printer specification, kept as the design's licence asks |
| `licenses/`, `font-licenses/` | The licences of the package's bundled code and of the fonts its lettering was outlined from |

## How the site uses it

`scripts/build-fire-danger-signs.mjs` reads `data/` and writes, for each of the fourteen rating
signs, into `src/signs/fire-danger/`:

- `<id>.svg`: the face, then one copy of the marker for each rating, moved there by the sign's
  mechanism (`installations.js`), only the documented rating's copy shown. The Rating menu in the
  viewer's top bar shows another. Lantzville's water marker and fire-ban panel are on its face and
  are drawn too. Every id is prefixed with the sign's id, the package's interactive labels ("Set
  historical demonstration to …") and state attributes are dropped, and each part is named with
  `data-part`.
- `<id>.ban.svg`: the Golden Ears closure and the Port Renfrew campfire-ban board, which stand off
  the face, for the 3D view only.
- `<id>.reference.webp`: the registered photograph from `data/overlays.json`, for the viewer's
  Compare.
- `records.json`: the catalogue fields the panels use, the boards' grounds and each part's box,
  measured in Chromium.

The 1938 notice is the existing `src/signs/forest-service/fire-day.svg`, which the package reused;
it is not rebuilt.

`src/signs/fire-danger/installation.js` is `package-src/scene.js` ported to the site: the same
construction, hardware, poses and motion clip, with materials made for each build. Three supports
are closer to their photographs than the package's:

- **Kamloops**: heavy dark-brown timber posts that rise past the face to a site-name board between
  them. The photograph crops the board's lettering ("KAMLOOPS FIRE …"), so it is left blank.
- **Smokey header**: dark posts with a low rail between them near the ground.
- **Lantzville**: a gable of pale sheet roofing on timber rafters and a header beam, in place of a
  dark board roof.

`SignModel.jsx` shows the installation in the viewer's 3D slot, follows the Rating menu (the
marker is released, moved and secured as its mechanism allows), takes the assembly apart, posts or
takes down a ban, closure or the 1938 notice, sets Lantzville's water stage, and exports a PNG or a
GLB in metres with the marker's motion through every rating.

## What the dates are

Every date here is the evidence's: a publication, a photograph, a production proof, a design file.
None records when a sign was made, put up or adopted (see the repository's AGENTS.md).

## Rights

These are reconstructions, not authenticated masters, and imply no affiliation with or rights in the
designs. Smokey Bear is drawn as a new, simplified illustration of the photographed pose. The Port
Renfrew sign's face and pointer are Migration Design's own print-master paths: © 2021 Migration
Design, shared free; the design is not to be sold.
