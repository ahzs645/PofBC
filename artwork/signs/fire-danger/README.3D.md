# B.C. Fire Danger — Working 3D Installations

An interactive collection of **15 sign installations**, covering evidence from 1938 to 2025 plus an undated ranger-station photograph. Sign faces, movable markers, panels, posts, retaining parts and guides are separate 3D geometry.

The source-overlap review refined 13 faces and retained the 1938 reconstruction and Migration's original artwork. Front artwork and visible proportions are documented more closely than most backs, supports and mechanisms. Read [MECHANICAL_EVIDENCE.md](MECHANICAL_EVIDENCE.md) for observed parts, source-relative estimates and model assumptions.

## Open and operate

Open `dist/BC_Fire_Danger_3D_Installations.html` in a recent browser with WebGL and gzip `DecompressionStream` support. The standalone build contains its runtime, artwork and reference pictures. The smaller embedded preview uses the pinned Three.js runtime from a CDN.

1. Choose an installation from the selector or collection view.
2. Drag to orbit and scroll to zoom. Use **Front**, **Rear**, **Three-quarter** or **Mechanism** for a fixed inspection view.
3. Select a danger category to run the release, movement and securing sequence.
4. For manual operation, choose **Release fastener** or **Release clamp**, drag the released marker or use **Manual position**, then choose **Reseat & secure**.
5. Use **Separate the assembly** to inspect layers and hardware. Normal operation pauses while the assembly is separated.
6. Choose **Source picture** to inspect the supplied reference, or **Source overlay** to fade the corrected vector face over its perspective-aligned source. In this in-app view, **0% shows the source and 100% shows the vector**. The overlay uses the photographed/reference setting and does not change the current 3D pose.
7. Expand **Source evidence and model assumptions** for provenance and unresolved construction details.

Separate controls operate the Lantzville water-stage marker and ban-message insert, Port Renfrew ban board, Golden Ears closure board and its swing, and the 1938 notice. These controls are independent of the fire-danger category.

## Compare the sources

Open [BC_Fire_Danger_Source_Comparison.html](dist/BC_Fire_Danger_Source_Comparison.html) for the full-resolution review of all 15 specimens. It provides **Before / After**, a paired view, original references, aligned source planes, evidence downloads and correction notes. Its **Source opacity** control fades the photograph over the chosen artwork: 0% is artwork alone, and 100% is the available source pixels.

Every before/after pair uses the same final registration. Unobserved, cropped or obscured source areas remain transparent. Original source files are preserved. The in-app overlay uses compact display copies; full-size aligned images, corners, transforms and hashes remain in the standalone report and `overlay-review/`.

[OVERLAP_REVIEW.md](OVERLAP_REVIEW.md) explains all 15 outcomes. Improvements include the FireSmart dial contour, Vernon's curved labels, the flame silhouette and mixed-size telephone line, the cropped Smokey torso, historical lettering, category geometry and marker calibration. The 1938 reconstruction was retained. Migration's native vectors were retained and its source registration corrected around an obscured upper edge. No overall percentage of historical fidelity is claimed.

## Mechanisms in the collection

| Working type | Installations |
|---|---|
| Lift, transfer and reseat a triangular marker | Deer Lake; Surrey; Queen Charlotte; Lantzville; Metro Vancouver; BCFS flame header; BCFS Smokey header; Lake Cowichan; Golden Ears; undated ranger station |
| Release and remount a bolted pointer | Port Renfrew / Migration Design |
| Rotate a pointer on a central axle | FireSmart dial; Vernon dial |
| Move a captive carriage along a horizontal guide | Kamloops |
| Install or remove the whole notice | 1938 fire-day sign |

Kamloops's continuous guide and Golden Ears' short hanging chains are visible in their photographs. Concealed carriages, stops, clamps and many retaining details are interpretations. Most older triangle photographs do not establish whether the original pointer slid, lifted off or hinged.

The **Lake Cowichan installation is a concept around a documented production proof**. The preserved source catalogue records a proposed **4 × 8 ft face**, dated 24 September 2019; this is a proposal, not evidence of an installed sign. Posts, thickness and fabricated hardware are unverified. The current scene uses an illustrative 1.6 m face width. See the `lake-cowichan-2019` entry and `assetFidelity.dimensions` in [source-artwork/catalogue.json](source-artwork/catalogue.json), linked there to the [26 November 2019 council PDF](https://town.lakecowichan.bc.ca/dl/REG19-11-26.pdf). The supplied reference crop contains the face, not the surrounding proof notes.

The **FireSmart installation is a concept based on an explanatory campaign display held beside a person**. The photograph does not establish a permanent roadside foundation.

## Geometry, scale and supports

The artwork is triangulated from SVG paths into coloured mesh geometry. Lettering and symbols are geometry, with movable markers separated from the fixed face. Moving plates preserve outlined borders and use ordered, opaque face-colour geometry so their fill and outline survive GLB export. **No photographic or canvas artwork textures are applied to the 3D signs.** Raster pictures appear in source-picture, source-overlay and comparison views.

Scene units are metres. Migration's original production notes specify a **48 × 36 inch panel**, **6 × 4.73 inch pointer**, **¼-inch drill holes**, and a **bolt, nylon nut and washer**. Its authored attachment-hole coordinates are retained. Most other installation sizes, plate thicknesses, support sections and hidden fixings are modelling assumptions. Lake Cowichan has the proposed face dimensions noted above; its scene scale is illustrative. Visible widths, heights and offsets fitted to photographs are source-relative estimates, not field measurements. Even Migration's plate thickness and complete support construction are unspecified. See [data/mechanics-modern.json](data/mechanics-modern.json).

The revised supports follow visible proportions where the source resolves them: light-painted Deer Lake uprights ending at the main board, narrow Surrey uprights, Queen Charlotte's pale backing strip and outer round posts, thin Metro posts, the flame sign's dark exterior timber frame and top crossbar, slimmer Vernon uprights, and the visible white Golden Ears support. Lantzville, Smokey and Kamloops use smaller source-relative ground gaps. Perspective and cropped ground lines limit these estimates.

Generic front-corner bolt assemblies were removed where the source did not support them. Concealed rear studs bridge panels to the rear crossmembers; these remain inferred construction. Undocumented marker retainers are concealed behind the face, with removable retainers withdrawing rearward before transfer. Released rotary or sliding markers remain captive on their axis or guide. Migration retains its documented holes and fastening arrangement.

On the Deer Lake, Surrey and undated ranger-station assemblies, narrow upper-board rear rails stay within the topper width. Inferred vertical rear links connect the upper and lower boards. The clean topper outline does not imply that the original hidden linkage is known.

Posts continue below the model ground plane. **No invented above-ground concrete plinths are displayed.** Below-ground foundations, soil anchorage, rear-joint details and exact material sections remain unestablished.

## GLB exports

Use **Download 3D model** for an individual installation. The export set contains **14 rating GLBs with an `Operate_all_danger_positions` animation**, plus **one 1938 notice GLB without a rating animation**. The notice has no multilevel scale or movable rating pointer.

The rating clip moves through the available positions and returns to the reference setting. An external GLB viewer must play the clip to show that motion. The browser interface supplies manual controls, exploded view, separate notices, water stages and closure-board swing; those controls are not recreated as a user interface inside GLB files.

**Download collection GLB** exports the arranged collection as a static scene. It does not combine individual operation clips.

## Scope

The mechanisms demonstrate **kinematics**: constrained positions, rotations and staged operating sequences. They do not calculate structural loads, wind pressure, friction forces, bolt torque, wear, collision response or dynamic chain motion. They are not fabrication drawings or structural assessments.

The ratings and notices are historical examples and user-selected states. The application does not retrieve current danger conditions or restrictions. Choosing Extreme does not automatically create a ban. Deer Lake's **Average** is not mapped to a modern class, and Surrey's unresolved fifth label remains blank.

## Sources and sharing

- [MECHANICAL_EVIDENCE.md](MECHANICAL_EVIDENCE.md) gives the construction audit.
- [OVERLAP_REVIEW.md](OVERLAP_REVIEW.md) and [comparison-manifest.json](overlay-review/comparison-manifest.json) record final visual corrections, registrations and source-relative dimensions.
- [data/mechanics-historical.json](data/mechanics-historical.json) records photographic observations for all 15 specimens.
- [data/mechanics-modern.json](data/mechanics-modern.json) adds original Migration production evidence and qualifications for five modern specimens. Its production evidence supersedes the earlier photo-only uncertainty for Migration.
- Evidence dates are photograph, publication or artwork dates, not automatically manufacturing or introduction dates.
- **Migration Design © 2021: shared free; the design is not to be sold.** Preserve the original editable-file notes and printer specifications. Other photographs, logos and artwork retain their source-specific rights; inclusion here grants no blanket reuse licence.

## Rebuild

The included generated data is sufficient for a normal application build:

```sh
npm ci
npm run build
```

`build.mjs` writes the standalone application to `dist/BC_Fire_Danger_3D_Installations.html` and the embedded preview to `dist/bc-fire-danger-3d-preview.html`. Set `BC_3D_INLINE_PATH` to override the preview destination. The preview uses the pinned CDN runtime; the standalone application embeds it.

To reproduce artwork extraction, all 15 in-app overlays and the comparison from the included source artwork and registered analysis images, install **Python 3 with Pillow, Node and Inkscape**, then run:

```sh
python3 prepare_svg_assets.py
python3 overlay-review/build_comparison_report.py --manifest-only
python3 build_overlay_data.py
npm run build
python3 overlay-review/build_comparison_report.py
```

`prepare_svg_assets.py` reads `source-artwork/svg-outlined/`, separates fixed faces, danger markers, the water marker and independent panels, and preserves source coordinate systems. It also outlines the two optional ban-panel renderings with Inkscape. It checks that extraction leaves input SVGs unchanged. Use `--source` and `--output` to override its local input and data directories.

The comparison builder normalizes the 15 supplied registrations into `overlay-review/comparison-manifest.json`. `build_overlay_data.py` creates compact, alpha-preserving display images in `data/overlays.json`; it does not modify originals or full-size registered PNGs. The report builder embeds original references, before/after artwork and full-size aligned images in `dist/BC_Fire_Danger_Source_Comparison.html`. These commands reuse recorded corner selections rather than silently fitting new registrations.

Verification commands are:

```sh
node test-mechanics.mjs
node check-browser.mjs
node check-roundtrip.mjs
node overlay-review/check_comparison_report.mjs
python3 overlay-review/write_overlap_review.py
```

The browser gate regenerates individual GLBs before reimport checks. Set `BC_3D_SOURCE_ARTWORK` to override the mechanics test's default `source-artwork/` calibration input.

`src/installations.js` defines scale and part locations; `src/scene.js` builds geometry and export clips; `src/mechanics.js` defines operation sequencing; `src/main.js` connects the interface. `source-artwork/` contains drawings and photographs, `overlay-review/` contains the visual audit, and `data/` contains application-ready artwork and evidence.

## Verification

The consolidated build passed the following recorded checks:

| Check | Recorded result |
|---|---|
| Browser models and ratings | **15 installations and 61 rating positions**; no invalid geometry, artwork textures, JavaScript/WebGL errors or lost context. |
| Constrained motion and source calibration | **269 ordered start/end combinations** and **625,264 trajectory checks**, with independent source-SVG calibration and historical label sets retained. |
| Independent controls | Water stages, separate ban/closure boards and the 1938 notice operated without changing unrelated fire-rating states. |
| Actual interface input | Migration, Vernon and FireSmart passed release, manual-position and securing controls. Migration mouse dragging was blocked while secured, worked after release, and reseated correctly. |
| GLB set | **15 files totalling 34,210,908 bytes**, with **14 rating-animation clips** and one 1938 notice without a rating clip. No embedded images/textures or non-increasing keyframe-time accessors were found. |
| GLB reimport and playback | Migration, Vernon and FireSmart were loaded through `GLTFLoader` and played with `AnimationMixer`. Transfer, fixed-centre rotation, and FireSmart's retained opaque pointer fill/outline and captive engagement passed. This is three-model reimport coverage. |
| In-app Source overlay | All **15 variants**, reference dimensions and opacity endpoints passed; Golden Ears' missing source area remained transparent. |
| Standalone comparison | All **15 variants**, both versions, four views, 0/50/100% source opacity, keyboard slider and evidence download passed. |
| Golden Ears clearance | Chains follow the closure-panel joint. The detached assembly stayed above the model ground at −10°, 0° and +10°; smallest checked clearance **0.052917 m**. |
| Layout and standalone use | No horizontal overflow at recorded 1200 px / 390 px application widths or 1280 px / 390 px comparison widths. The standalone runs made no external requests. |

Results are in [mechanics-checks.json](review/mechanics-checks.json), [browser-checks.json](review/browser-checks.json), [roundtrip-checks.json](review/roundtrip-checks.json) and [comparison-browser-checks.json](overlay-review/comparison-browser-checks.json). The browser and reimport reports have empty error and failure lists. Normal-vector normalization notices did not indicate export failure.

These checks verify software behaviour, geometry and **constrained kinematics**. They do not establish the historical accuracy of inferred hardware, certify fabrication, simulate forces or demonstrate compatibility with every third-party GLB viewer.
