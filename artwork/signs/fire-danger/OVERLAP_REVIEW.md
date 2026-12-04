# Source-overlap review: BC fire-danger sign reconstructions

All fifteen specimens were compared with their supplied photograph or production proof. Thirteen faces received source-supported refinements. The 1938 fire-day notice retained its existing fitted reconstruction. Migration retained its supplied original print-master artwork; a corrected photographic registration resolved the apparent header mismatch.

The interactive companion is **dist/BC_Fire_Danger_Source_Comparison.html**. It includes every source image, both artwork versions, adjustable source opacity, a paired view, a source-only view and per-specimen evidence. It is self-contained and requires no online image, script or font dependency.

## Method

1. Preserve the supplied reference image and record its file hash.
2. Select visible panel or compartment corners and map them to the reconstruction with a planar homography. Where separate boards require separate planes, record each transform.
3. Apply the same final registration to both the before and after artwork. Mask unreferenced scenery, cropped regions and occlusions transparently.
4. Inspect displaced outlines, category boundaries, marker locations and text footprints. Correct only features that the source resolves.
5. Preserve unresolved lettering, original-vector provenance, historical date qualifications and independent ban or water controls.

The homography aligns a photographed plane to an existing SVG canvas. It does not independently establish a metric aspect ratio, original physical dimensions or camera calibration. Font fitting can reproduce a visible text footprint without identifying the original typeface. Blur, halftone patterns, perspective, paint wear and lighting limit pixel-level comparisons.

## Outcomes

| Specimen and source | Evidence date | Outcome | Main finding |
|---|---|---|---|
| [Fire-day notice](https://qathetmuseum.ca/wp-content/uploads/2024/01/digester-1938-prhma__exoptmed_.pdf) | July 1938 publication | Reconstruction retained | Existing fitted reconstruction retained; original paint colours remain unknown. |
| [Deer Lake ranger station](https://localhistory.vpl.ca/link/photos22574) | 1960s | Face refined | Station lettering, moulded frame and oval footprint refined; AVERAGE is preserved. |
| [Surrey Hall 13](https://foresthistory.org/wp-content/uploads/2017/01/SBC_26_Sept_1962.pdf#page=8) | Documented September 1962 | Face refined | Lighter lettering and measured word gaps; fifth category remains unresolved. |
| [Queen Charlotte Forest District](https://static1.squarespace.com/static/66a42eb6e157224ea438eb79/t/67c80f6ab3e00960dfbde2fc/1741164400105/apr.08.pdf) | Published April 2008 | Face refined | Rating topper, triangle and white backing strip corrected; district-board artwork retained. |
| [Lantzville fire and water board](https://www.lantzville.ca/cms/wpattachments/wpID813atID5174.pdf#page=83) | Documented November 2010 | Face refined | Water-bar positions and text footprints corrected; fire danger and water controls remain independent. |
| [Lower Seymour / Metro Vancouver](https://bowenisland.civicweb.net/document/108547/) | Published July 2016 | Face refined | Reserve-title typography aligned to measured source bounds. |
| [BC Forest Service · flame header](https://www.kelowna.ca/sites/files/1/docs/related/kelowna_cwppupdate_2016_final_1.pdf) | Published February 2017 · McKinley Landing | Face refined | Broad flame silhouette, mixed-size telephone number and both board layouts corrected. |
| [BC Forest Service · Smokey header](https://dspace.library.uvic.ca/items/16f6792d-e55b-4723-860d-bcd72bde381d) | Published in 2017 · capture date unknown | Face refined | Cropped torso replaces an invented full figure; lettering, marker and unsupported bolt dots corrected. |
| [Lake Cowichan production proof](https://town.lakecowichan.bc.ca/dl/REG19-11-26.pdf) | 24 September 2019 production proof | Face refined | Proof text, coloured boxes, offset bracket positions and marker fitted; installation remains a prototype. |
| [Port Renfrew · Migration Design](https://www.dropbox.com/scl/fo/ibdly0cllj0ml5ftnex3n/AHlgz2vtq6702J71Ns95maw?rlkey=nufcbzda2u5dr148of71r094v&dl=1) | © 2021; source files exported March 2022 | Original artwork retained | Original artwork retained; registration corrected around the partly obscured upper edge. |
| [FireSmart BC dial](https://firesmartbc.ca/what-we-talk-about-when-we-talk-about-the-fire-danger-rating-sign/) | 2022 explanatory campaign image | Face refined | Dial outline and headline corrected; colour-region overlap improved under one fixed registration. |
| [Kamloops Fire Centre](https://cfjctoday.com/2023/07/06/high-fire-danger-throughout-kamloops-fire-centre-as-campfire-ban-begins/) | Published 6 July 2023 | Face refined | Taller headlines and source-shaped compartments and marker corrected. |
| [Golden Ears Park](https://vancouver.citynews.ca/2024/07/12/bc-open-fire-ban-begins/) | Photographed 12 July 2024 | Face refined | Heading narrowed, marker row raised and visible fastener positions fitted; cropped Low area stays unobserved. |
| [Vernon municipal dial](https://vernonmatters.ca/2025/06/05/vernons-fire-danger-rating-increases/) | Photographed June 5, 2025; design also documented in 2024 | Face refined | Curved labels, pivot and radius corrected; faded colours and small footer logos remain approximate. |
| [BC Archives I-19233 · ranger station](https://www.delta.ca/sites/default/files/2023-09/2023%20Summer_AABC%20newsletter.pdf) | Undated photograph · BC Archives I-19233 | Face refined | Unequal compartment widths, lettering and the separate station panel checked against the undated source. |

## Specimen corrections

### Fire-day notice

July 1938 publication. [Cited source](https://qathetmuseum.ca/wp-content/uploads/2024/01/digester-1938-prhma__exoptmed_.pdf).

- Retained the pre-existing registered notice artwork. Before and after SVG bytes are identical.

**Registration:** Previously registered PofBC photograph and existing outlined reconstruction. No original paint colours are established.

**Limits:** This is a binary fire-day notice, not a five-level rating sign. The image used here is an already-registered archival reference, so this pass checks that existing registration rather than claiming a new perspective reconstruction. The notice reference does not establish a particular post or rear-mounting installation. Existing PofBC constructed vector recreation, reused with its fitted lettering and tree artwork. It remains a reconstruction from a monochrome photograph. The photograph does not establish the original paint colours. The notice was displayed on extreme-danger days; the display toggle is independent of the modern class selector.

**Review files:** overlay-review/rectangular/fire-day-1938/; original supplied image: source-artwork/reference/fire-day-1938.png.

### Deer Lake ranger station

1960s. [Cited source](https://localhistory.vpl.ca/link/photos22574).

- Fitted RANGER and STATION to measured visible-ink bounds using a heavier approximate sans face and source-relative interletter spacing.
- Added the broader moulded frame inset seen in the photograph.
- Adjusted the interpretive Forest Service oval to the visible badge footprint; its internal design remains approximate.
- Kept all five original level centres and the downward triangle unchanged.

**Registration:** Outer edges are estimated to approximately 1–2 source pixels. The upper panel is extrapolated from the lower panel plane. The photographs do not establish original metric aspect ratio or physical dimensions.

**Limits:** Monochrome photograph: original paint colours cannot be recovered. Reused Forest Service oval is an interpretive reconstruction, not a facsimile of this particular stamp. Date is the 1960s, not specifically 1960.

**Review files:** overlay-review/historical/deer-lake-1960s/; original supplied image: source-artwork/reference/deer-lake-1960s.jpg.

### Surrey Hall 13

Documented September 1962. [Cited source](https://foresthistory.org/wp-content/uploads/2017/01/SBC_26_Sept_1962.pdf#page=8).

- Replaced the overly heavy condensed lettering with outlined regular and light narrow approximations fitted to individual visible words.
- Preserved the low triangle, rating compartments and all five danger slot positions.
- Kept the fifth compartment blank, with Unresolved in metadata.

**Registration:** Outer edges are approximate in a degraded halftone scan. Main-board corners may vary by roughly 3–5 source pixels. The upper panel is extrapolated from the lower plane; the original painted lettering is irregular.

**Limits:** Fifth category lettering remains unresolved. Municipal crest details and small telephone text remain omitted because the scan does not resolve them reliably. Original colours are unknown. Surrounding Smokey hut and animal cutouts are omitted from the sign face.

**Review files:** overlay-review/historical/surrey-1962/; original supplied image: source-artwork/reference/surrey-1962.png.

### Queen Charlotte Forest District

Published April 2008. [Cited source](https://static1.squarespace.com/static/66a42eb6e157224ea438eb79/t/67c80f6ab3e00960dfbde2fc/1741164400105/apr.08.pdf).

- Repositioned and widened the rating topper, shortened and raised the four fill boxes, and fitted the heading and labels to the grayscale source.
- Reduced the triangle from 60 to 50 SVG units high and moved its baseline from 249 to 232; removed an unsupported silver dot.
- Added the visible white backing strip between the topper and district board. The district-board artwork and interpretive oval were retained.

**Registration:** Wooden district-board corners; rating topper extrapolated in the same plane. Source is low resolution and grayscale; panel angle may differ. Estimated corner uncertainty: about 2 source pixels.

**Limits:** Grayscale source does not establish paint colours. Photograph is only317×351px; wood grain, font microdetail and the dense original emblem remain approximations. The rating board is extrapolated from the wooden-panel plane; a slight separate board angle is possible. The published photograph is grayscale, so original category colours are unknown. Type, wood grain and the Forest Service oval are interpretive reconstructions; the oval reuses a separately documented historical reconstruction, not an original insignia master. Publication does not establish installation date.

**Review files:** overlay-review/modern/queen-charlotte-2008/; original supplied image: source-artwork/reference/queen-charlotte-2008.png.

### Lantzville fire and water board

Documented November 2010. [Cited source](https://www.lantzville.ca/cms/wpattachments/wpID813atID5174.pdf#page=83).

- Corrected the photographic lower-left registration corner from source y=333 to y=328. Both BEFORE and AFTER overlays in the final comparison use this corrected homography.
- Fitted the headings and mixed-case lettering to observed ink bounds rather than font advance widths.
- Moved the second divider and the water panel downward to the visible boundary.
- Matched four unequal water bar positions and widths, reduced their labels and reduced the water droplet.
- Updated independent water-marker anchors to [121,368.5,627,885] at y=858. Fire-danger triangle positions remain unchanged.

**Registration:** Outer corners are estimated to roughly 1–2 source pixels; at this resolution that is about 4–8 SVG units. The corrected lower-left y=328 follows the bottom edge of the actual sign face. The earlier y=333 included background below it.

**Limits:** The small raster source cannot establish exact fonts, paint colour values, physical dimensions or hidden mounting details. The separately movable ban insert and water stages represent the historical image and illustrative states, not current restrictions. Image is documented by the November 2010 plan; the later PDF wrapper date is not a photograph date.

**Review files:** overlay-review/historical/lantzville-2010/; original supplied image: source-artwork/reference/lantzville-2010.png.

### Lower Seymour / Metro Vancouver

Published July 2016. [Cited source](https://bowenisland.civicweb.net/document/108547/).

- Corrected the reserve title width, horizontal placement and height to measured source ink bounds.
- Increased the main heading height, lowered the category headings and instructions, reduced excessive letter spacing, and corrected the small wordmark position.
- Preserved the historical instruction wording, continuous gradient and orange triangle. Those printed instructions are not current rules.

**Registration:** Four outer corners of the pale rectangular sign, including blue header band. Estimated corner uncertainty: about 2 source pixels.

**Limits:** Colours are interpreted from the shaded photograph, not official paint or print standards. Small Metro logo remains a simplified reconstruction. 2016 local restriction wording is historical; hidden marker attachments are unresolved. This reconstruction preserves the historical local wording, including “No Restrictions”, “Stay on Path / No Smoking” and “Possible Closures”. These are not current provincial rules. Typography, production colours and the small Metro Vancouver logo are approximations from the photograph. Installation date is unknown.

**Review files:** overlay-review/modern/metro-vancouver-2016/; original supplied image: source-artwork/reference/metro-vancouver-2016.png.

### BC Forest Service · flame header

Published February 2017 · McKinley Landing. [Cited source](https://www.kelowna.ca/sites/files/1/docs/related/kelowna_cwppupdate_2016_final_1.pdf).

- Reduced and moved Wildfires to the source lettering bounds.
- Separated the small 1-800- prefix from the larger bold 663-5555 suffix and fitted their different baselines.
- Moved the divider, Forest Service emblem and service lettering to their observed positions.
- Redrew the broad yellow flame lobes and negative cut-out by hand to the registered source silhouette; the old flame was too narrow and had different lobes.
- Fitted the lower heading, compartment edges and triangular pointer.

**Registration:** Manual perspective alignment: the photographed boards are aligned separately to their corresponding vector panels. Fine lettering and emblem details remain reconstructed.

**Limits:** The flame silhouette is hand-drawn from the photograph; fine weathered edges and the small Forest Service oval remain interpretive. The two physical panels are independently registered. Their precise relative depth and mounting hardware are not documented. Photographic paint colours are observations, not an asserted official colour standard. The report publication date is verified; photo capture and sign installation dates are not. This source has four categories. It cannot display a separate Very Low category. A requested very-low value is shown at Low and disclosed in the SVG description. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface. The yellow flame is a manually constructed visual approximation. The oval reuses the existing PofBC interpretation of a small 1960 Forest Service sign emblem. Its fine tree forms and micro-lettering are approximate; it is not an original insignia master.

**Review files:** overlay-review/rectangular/bcfs-flame/; original supplied image: source-artwork/reference/bcfs-flame.png.

### BC Forest Service · Smokey header

Published in 2017 · capture date unknown. [Cited source](https://dspace.library.uvic.ca/items/16f6792d-e55b-4723-860d-bcd72bde381d).

- Moved the right-hand reporting block to its observed position and narrowed PREVENT substantially.
- Fitted the heights, widths and spacing of the heading, telephone text and lower Forest Fire Danger title.
- Matched the four compartment edges and smaller triangular marker.
- Corrected the mascot from an invented full-body figure with boots to the pictured torso cropped at the divider; lowered its hat/head/body, widened the torso and lengthened the shovel blade.
- Removed the regular grid of invented face-bolt dots; the small source does not support that grid.

**Registration:** Manual four-corner planar registration; source photo edges constrain the face. Marker and lettering are compared after that fixed registration.

**Limits:** Only about 215×165 source pixels cover the entire sign. Fine fur, face, hand, logo and letterform details cannot be recovered exactly. The mascot remains a clearly disclosed hand-drawn approximation, even after its broad silhouette and crop were corrected. The rating label colours and small fixing points are affected by the dark, low-resolution photograph. The 2017 thesis identifies the photograph as British Columbia; its capture date and exact location are unknown. This source has four categories. It cannot display a separate Very Low category. A requested very-low value is shown at Low and disclosed in the SVG description. Smokey is a new simplified illustration based on the pose, not an exact recreation of the copyrighted mascot master. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface. The oval reuses the existing PofBC interpretation of a small 1960 Forest Service sign emblem. Its fine tree forms and micro-lettering are approximate; it is not an original insignia master.

**Review files:** overlay-review/rectangular/bcfs-smokey/; original supplied image: source-artwork/reference/bcfs-smokey.jpg.

### Lake Cowichan production proof

24 September 2019 production proof. [Cited source](https://town.lakecowichan.bc.ca/dl/REG19-11-26.pdf).

- Fitted all five main text lines to the production-proof bounds.
- Moved and resized the five coloured compartments, including their lower edges.
- Moved the brackets to their individually observed centres instead of assuming they are exactly centred beneath each colour box.
- Fitted the upward Low marker to the proof and shortened its vertical extent.

**Registration:** Manual four-corner planar registration; source photo edges constrain the face. Marker and lettering are compared after that fixed registration.

**Limits:** This source is a sign-production proof, not a photograph of a completed installation. Posts, panel depth and rear hardware are consequently illustrative. The three small emblems/logos remain hand-drawn approximations. The actual marker fixing point is hidden; mountY=714 is a mechanical design recommendation inside the source-shaped plate, not a claimed measured bolt location. This is a production proposal; it does not prove that this exact sign was installed. The three logos are deliberately simplified constructions. The low-resolution proof is insufficient to certify their fine artwork. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface. Production dimensions are documented; flat layout is inferred from the slightly skewed proof.

**Review files:** overlay-review/rectangular/lake-cowichan-2019/; original supplied image: source-artwork/reference/lake-cowichan-2019.png.

### Port Renfrew · Migration Design

© 2021; source files exported March 2022. [Cited source](https://www.dropbox.com/scl/fo/ibdly0cllj0ml5ftnex3n/AHlgz2vtq6702J71Ns95maw?rlkey=nufcbzda2u5dr148of71r094v&dl=1).

- Retained the supplied original print-master artwork and pointer paths.
- Corrected the photograph registration using the native colour-band corners. The previously apparent header mismatch came from an upper panel edge partly obscured by another sign.
- Masked the occluded top rather than inventing missing reference pixels or distorting the native artwork.

**Registration:** Colour-band corners registered to exact native artwork. This recovers the partly occluded upper edge and fixes the earlier false assumption that the visible top beneath the direction sign was the artwork boundary. No native artwork deformation. Estimated corner uncertainty: about 1 source pixels.

**Source restriction:** © 2021 Migration Design. The supplied original design is shared for free and must not be sold. It is an independent community design, not a Ministry of Forests master.

**Limits:** The upper edge is partly hidden and is extrapolated from native printed features; masked out where not visible. Photographed pointer fabrication/hardware may vary from supplied production master; retain documented original contour and drill specification. Post sections, rear construction and ban-board dimensions remain inferred. This is not a Ministry of Forests master. Main artwork and physical pointer contour come from the supplied original vectors; the optional campfire-ban board is reconstructed from the installation photograph. The source photo date is not established. © 2021 Migration Design: shared for free; the design is not to be sold.

**Review files:** overlay-review/modern/migration-2022/; original supplied image: source-artwork/reference/migration-2022.jpg.

### FireSmart BC dial

2022 explanatory campaign image. [Cited source](https://firesmartbc.ca/what-we-talk-about-when-we-talk-about-the-fire-danger-rating-sign/).

- Corrected the coloured dial contour and sector geometry against the same registered source used for the before comparison.
- Fitted the headline to the observed bounds and refined source-resolvable labels and pointer geometry.
- The companion 3D installation suppresses unsupported visible front fittings; concealed mounting remains an implementation assumption.

**Registration:** One projective registration fitted to board corners and held fixed for before/after. Colour-area metrics use the same simple saturation mask and include pointer occlusion; they do not establish font identity or official paint colours. Perspective corners are manually selected. Selected corners are uncertain by approximately 1.5 source pixels.

**Limits:** The campaign context and image date are evidence for this particular depiction, not a province-wide rollout date. This source has four categories. It cannot display a separate Very Low category. A requested very-low value is shown at Low and disclosed in the SVG description. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface. Sector geometry is constructed; colours are estimates from a shaded outdoor photograph.

**Review files:** overlay-review/firesmart/; original supplied image: source-artwork/reference/firesmart-dial-2022.jpg.

### Kamloops Fire Centre

Published 6 July 2023. [Cited source](https://cfjctoday.com/2023/07/06/high-fire-danger-throughout-kamloops-fire-centre-as-campfire-ban-begins/).

- Made the three large text lines taller while fitting their observed widths.
- Matched the four compartment edges and labels to the registered source.
- Moved the marker tip down and slightly left and reduced its width to match the photo.

**Registration:** Manual four-corner planar registration; source photo edges constrain the face. Marker and lettering are compared after that fixed registration.

**Limits:** The original typeface is not identified; fitted outlined lettering remains a reconstruction. The source shows an external timber installation and another park-name board above it. That wider site sign is outside the reconstructed fire-danger face. The precise slider/fastener construction is not visible from this frontal photograph. The article publication date is known; capture and installation dates are unstated. This source has four categories. It cannot display a separate Very Low category. A requested very-low value is shown at Low and disclosed in the SVG description. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface. The photographed panel is oblique; its flattened proportions are an estimate. The cropped timber site-name frame is outside the recreation.

**Review files:** overlay-review/rectangular/kamloops-2023/; original supplied image: source-artwork/reference/kamloops-2023.jpg.

### Golden Ears Park

Photographed 12 July 2024. [Cited source](https://vancouver.citynews.ca/2024/07/12/bc-open-fire-ban-begins/).

- Narrowed and centred the main heading on the observed text.
- Fitted the four compartment edges and label widths using the Moderate compartment as the fixed registration anchor.
- Moved the marker mounting row upward from y=281 to y=265 and fitted the marker height.
- Replaced the invented regular bolt grid with the few visible fastener positions.

**Registration:** Aligned using the Moderate compartment. The original photograph crops most of Low; that missing area is left without invented reference pixels. The full Low compartment is reconstructed.

**Limits:** The left part of the photo is cropped. The aligned reference remains transparent there; the Low label and left board edge cannot be verified from this photograph. The photographed Extreme marker is slightly tilted. The interactive marker keeps a consistent upright geometry, so a small rotation residual is disclosed rather than imposed on every class. Only the upper part of the hanging FIRE CLOSURE board is photographed. Its complete lower message/layout, hardware depth and ground clearance remain uncertain. The source crops most of the Low cell. Its width and label placement are reconstructed from the repeated grid. The lower closure panel is partly outside the supplied photograph; NO CAMPFIRES is recorded in the earlier source catalogue, and its placement is illustrative. A closure/campfire panel does not itself establish that the entire park is closed to access. This source has four categories. It cannot display a separate Very Low category. A requested very-low value is shown at Low and disclosed in the SVG description. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface.

**Review files:** overlay-review/rectangular/golden-ears-2024/; original supplied image: source-artwork/reference/golden-ears-2024.jpg.

### Vernon municipal dial

Photographed June 5, 2025; design also documented in 2024. [Cited source](https://vernonmatters.ca/2025/06/05/vernons-fire-danger-rating-increases/).

- Corrected the category labels to follow the visible arcs rather than straight angled baselines.
- Moved the dial and pivot from [490,518] to [498,528], increased the radius from 380 to 384, and shortened the needle tip from 294 to 282 SVG units.
- Refined the headline, website, footer divider and small visible mounting dots. Footer logos remain simplified.

**Registration:** Approximate intersections of outer panel edges at rounded corners. Estimated corner uncertainty: about 2 source pixels.

**Limits:** Colours reflect a faded, shaded photograph, not certified production values. Footer logos are simplified reconstructions. Corner picks and marker details have photographic uncertainty. Hidden hardware remains inferred. The faded photograph does not establish exact production colours. Lettering is reconstructed and footer logos are simplified vector approximations, not official logo masters. Vernon’s municipal numbering must not be equated to the provincial operational Danger Class scale. The 2025 date documents the photograph, not adoption of this design.

**Review files:** overlay-review/modern/vernon-2025/; original supplied image: source-artwork/reference/vernon-2025.jpg.

### BC Archives I-19233 · ranger station

Undated photograph · BC Archives I-19233. [Cited source](https://www.delta.ca/sites/default/files/2023-09/2023%20Summer_AABC%20newsletter.pdf).

- Fitted the header and five unequal compartment widths to the fixed photographic registration.
- Made the compartment labels taller and more condensed, preserving NIL / LOW / MODERATE / HIGH / EXTREME.
- Enlarged and lowered RANGER / STATION and adjusted their centres to the observed lettering bounds.
- Adjusted the downward marker to the observed width and depth.

**Registration:** Manual perspective alignment: the photographed boards are aligned separately to their corresponding vector panels. Fine lettering and emblem details remain reconstructed.

**Limits:** The registered upper board occupies about 267×112 source pixels; individual glyph edges and exact typeface are uncertain. The Forest Service oval remains an interpretive pre-existing vector, not an original insignia master. The two sign boards are registered separately; the photograph is not evidence of a single perfectly coplanar assembly. The original photograph date and station location remain unresolved. The 2023 newsletter date is not the sign date. Box widths, station-board proportions and colours are interpreted from the oblique reproduction. Lettering uses editable sans-serif type fitted to the reference. It is not an identified original typeface. The oval reuses the existing PofBC interpretation of a small 1960 Forest Service sign emblem. Its fine tree forms and micro-lettering are approximate; it is not an original insignia master.

**Review files:** overlay-review/rectangular/archival-five-class/; original supplied image: source-artwork/reference/archival-five-class.jpg.

## FireSmart measurements

Using the same fixed corner registration and the same saturation mask, the coloured-region intersection-over-union changed from **0.904 to 0.974**. The symmetric mean colour-edge distance changed from **4.33 to 1.21 target pixels**. The mask includes pointer occlusion.

These measurements apply to the coloured dial region. They are not a whole-sign fidelity score, an identification of the original font or paint specification, or a test of the 3D installation. The manually selected source corners have an estimated uncertainty of approximately 1.5 source pixels. The full calculation is in overlay-review/firesmart/registration-and-measurements.json and its reproducible analysis script.

The historical text measurements in overlay-review/historical/landmarks.json distinguish manually estimated source ink bounds from calculated vector-path bounds. Closer agreement with a fitted bound is a fitting result, not independent proof of letter-shape accuracy.

## Registration corrections and missing evidence

- **Lantzville:** the earlier lower-left source corner at [55,333] included pixels below the board. The corrected corner is approximately [55,328]. The final before and after comparisons both use that corrected transform.
- **Migration:** the exact native colour band provides a more reliable reference than the visible top edge beneath an overlapping direction sign. The corrected alignment preserves the original vector artwork and masks the obscured top.
- **Golden Ears:** the source crops most of the Low compartment. Missing source pixels remain transparent; a complete reconstructed Low box is not presented as photographed evidence.
- **Deer Lake, Surrey and Queen Charlotte:** the upper rating panel is extrapolated from the registered lower board. Any difference in board angle makes that region less certain.

## Relationship to the 3D installations

This review concerns face geometry and source-supported mounting proportions. The 3D models use constrained kinematics, not force, wind, torque, fatigue or structural simulation. A photograph may show a pointer, track, pivot or hanging chain without documenting its concealed carriage, bearing, end stop, fastener or foundation.

The historical photographs support light-painted uprights ending near the Deer Lake station-board top, narrow Surrey uprights, and a smaller Lantzville board-to-ground gap. Their approximate image-relative proportions are recorded in the historical registrations. No concrete plinth is visible in those three sources. These are source-derived installation recommendations, not field measurements.

The companion 3D integration preserves the strokes of moving SVG plates and represents overlapping face colours as ordered opaque paint geometry in GLB exports. Generic front-corner bolts were removed where the source did not document them; rear studs and concealed marker attachment details remain construction assumptions. Migration’s documented artwork, hole geometry and hardware were retained.

The flame-header installation now includes the photographed dark external timber posts and top crossbar. Golden Ears uses the visible white-painted support finish. The revised installations omit invented above-ground concrete plinths. These mounting changes follow the visible evidence without treating hidden supports or foundations as documented.

Lake Cowichan is a production proof; the corresponding installation is a prototype. The FireSmart campaign image supports the face depiction but does not establish a specific roadside mounting design. Migration is an independent community design rather than a Ministry of Forests master. Its © 2021 supplied design is shared for free and must not be sold.

Historical wording and category count are preserved. A new colour arrangement or visual style does not by itself establish a new scientific danger scale. Fire-danger indicators, campfire-ban or closure boards, and water stages remain separate states. Nothing in this report communicates current restrictions.

## Reproducibility and verification

- overlay-review/build_comparison_report.py builds the normalized manifest and standalone HTML from the existing review artifacts. The --manifest-only option refreshes just the manifest.
- overlay-review/comparison_report.template.html contains the interface without embedded assets.
- overlay-review/comparison-manifest.json records all fifteen source paths, fixed registrations, before/after paths, file hashes, source qualifications and correction notes.
- overlay-review/comparison-build.json records output size, hash, embedded assets and the absence of external dependencies.
- overlay-review/check_comparison_report.mjs checks the interface through actual browser controls.
- overlay-review/write_overlap_review.py rebuilds this human-readable report from the normalized manifest.

The standalone report passed browser checks across **all fifteen variants**, both artwork versions, all four viewing modes, and 0%, 50% and 100% source opacity. Keyboard slider control, mobile width and evidence-file download also passed. The check recorded **zero JavaScript errors and zero external network requests**. Results are in overlay-review/comparison-browser-checks.json.

SVG-state, mechanical-transition and GLB-export checks are separate from the comparison interface. The parent project records the rebuilt 3D validation in its own review files; this document does not substitute a visual overlap for those tests.
