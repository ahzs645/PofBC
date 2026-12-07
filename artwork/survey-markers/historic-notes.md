# Historical British Columbia survey-cap reconstructions

These are manually reconstructed specimen faces, not original manufacturer artwork or authoritative surveying records. Each specimen has a monochrome SVG and a flat bronze interpretation. Every letter and number is an outlined path. Crowns were drawn for the cited photographs; no generic crown, automatic raster trace, or embedded photograph is used.

## Deliverables

| File stem | Observed specimen | Reconstructed fixed face | Specimen marks retained |
| --- | --- | --- | --- |
| `bc-survey-branch-flora-1948` | Flora Peak, marked 1948 | Small rounded crown; BRITISH COLUMBIA / SURVEY BRANCH; IMPRISONMENT FOR / REMOVAL – 7 YEARS | 1948; 543; 272 |
| `bc-legal-survey-1951` | User-supplied photograph, marked 1951 | Elaborate crown; BRITISH COLUMBIA / LEGAL SURVEY; PENALTY FOR / REMOVAL – 7 YEARS | 1951; 2301; square position mark |
| `bc-legal-survey-angular-1963` | Chuwhels Mountain, marked 1963 | Angular crown and legal-survey warning face | 1963; 1; 407; position mark |
| `bc-legal-survey-angular-1971` | Grand Forks Airport, marked 1971 | The same reconstructed angular crown and fixed legal-survey wording | 1971; 534; L.1; two R. stamps; 272; position mark and observed boundary strokes |

Each stem has `-mono.svg` and `-bronze.svg` versions. The monochrome face has a transparent background, native transparent crown recesses, black artwork, and a thin circular outline. The bronze version uses an interpretive flat palette, not a sampled or measured metal colour. Surface corrosion, relief lighting, scratches, machining rings, grass, and shadows are omitted.

`historic-manifest.json` supplies machine-readable sources, limitations, font hashes, SVG hashes, and selectable part bounds. All files use `viewBox="0 0 1000 1000"`; the face circle is centred at `(500, 500)` with radius 460. Bounds are approximate visual rectangles in these coordinates, written as `[x, y, width, height]`.

## Dates and status

The years describe marks visible on photographed specimens. They are **not adoption dates**, dates of crown changes, dates of manufacture, or dates of the reference photographs. The original lettering font has not been identified. Outlined Liberation Sans is an explicitly disclosed approximation, horizontally adjusted and spaced around the face. The two angular specimens share reconstructed manufactured artwork; their surveyor-added stamps remain separate groups.

## Reference record

### Flora Peak, marked 1948

- Page: <https://ubc-library-rc.github.io/map-projections/content/datum.html>
- Reference image: <https://ubc-library-rc.github.io/map-projections/images/surveyMon.jpg>
- Credit: Maya Daurio, captioned as a survey monument on Flora Peak in Chilliwack Lake Provincial Park.
- The reference is small and oblique. Small crown recesses, numeric stamp forms, and perspective-corrected proportions remain approximate. The centre reads 543 and lower number reads 272; their administrative meanings are not asserted. No additional precise-position symbol is invented where the photograph is unclear.

### Elaborate crown, marked 1951

- User-supplied file: `857984854_10166051621546882_592787025068481056_n.jpg`.
- Original photographer and location have not been established. The photograph itself is not included in the SVGs or public asset bundle.
- The smaller lower number is obscured by pine needles and shadows and is deliberately omitted. The visible 1951 and 2301 are retained. Needle shadows are not reconstructed as surveyed boundary lines. Fine crown details are interpretations of an oblique, weathered casting.

### Chuwhels Mountain, marked 1963

- Page: <https://www.peakbagger.com/peak.aspx?pid=30333>
- Reference image: <https://peakbaggerblobs.blob.core.windows.net/pbphoto/p21269L.jpg>
- Credit: Andy Martin, photo dated 30 July 2022, captioned “Don’t mess with BC survey markers!”
- The distinct broad lower crown band, four small open cells, split upper windows, cross, and sloping beaded arches were interpreted from this reference. The stamps 1 and 407 are transcribed without assigning their administrative meanings.

### Grand Forks Airport, marked 1971

- Page: <https://www.waymarking.com/waymarks/WM12KA5_British_Columbia_Legal_Survey_Marker_272_Grand_Forks_BC>
- Reference image: <https://s3.amazonaws.com/gs-waymarking-images/4511dc74-00a5-4faa-97a5-64be8b926f1e_d.jpg>
- Credit: ScroogieII, published 9 June 2020.
- The field record identifies the location and transcribes the principal marks. Small punctuation and line endpoints are interpreted from the photograph. The two visible line segments are kept separate; unobserved extensions are not supplied. The same reconstructed angular crown is used as for 1963, with separate specimen stamps.

## Selectable groups

The stable ID prefix is `flora-1948`, `legal-1951`, `angular-1963`, or `angular-1971`. Groups include `-body`, `-crown`, `-outer-name`, `-outer-service`, `-penalty-ring`, `-year`, and whichever field marks occur on that specimen. The year group contains `-year-cast-prefix` and `-year-stamped-suffix`. Specific field groups and bounds are listed in the manifest. Numbers, the crown, the wording, and the body can be selected independently without rebuilding the geometry.

## Reproduction

From the repository root, use Python 3 with the pinned `fonttools` dependency and bundled fonts identified in `source/FONT-NOTICE.md`:

```sh
python3 -m pip install -r artwork/survey-markers/source/requirements.txt
node scripts/build-survey-markers.mjs
node scripts/build-survey-markers.mjs --check
```

Optional previews use `pymupdf`:

```sh
python3 artwork/survey-markers/source/generate_historic.py --output tmp/survey-historic --render
```

The generator does not download anything or read the reference photographs. It emits deterministic geometry from the manual path definitions and disclosed fonts. The exact font hashes are recorded so a future rebuild can distinguish a font-version change from an artwork change.

## Visual inspection

All eight SVGs were rendered and inspected. Comparison with the references led to a fuller angular crown band with transparent open cells, connected beaded tips, a more detailed 1951 crown cross and lower fleurs, wider spacing in 2301, and separated Grand Forks boundary strokes with visible punctuation retained. The upper and lower outer legends are spaced to leave clearance around the legal-cap separator dots and at the Flora face's junctions without inventing additional dots. The clean geometric circles and lettering are reconstructions of intended layouts, not a photogrammetric recovery of the worn objects. Reference-photo comparison sheets remain in `inspection/` for review and are not intended as public assets.

The historical aluminum cap is not included because no sufficiently clear face reference was verified for this subtask. No exact aluminum-cap artwork has been invented from the material or date range alone.
