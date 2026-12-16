# School district artwork

The School districts directory and Logos share one default per design. At this review, 48 of the 126 designs have matching source vectors. Of the other 78, this batch adds 37 reconstructions, refines two Cowichan Valley drawings, and selects the previously supplied Sea to Sky drawing. Every original remains selectable. No mark was inferred for the 26 historical districts that have no documented artwork.

## Construction

The working method follows the pin reconstruction notes in [Environment Youth Team](../pins/environment-youth-team/reconstruction-notes.md). The district catalogue retains the archived specimens, dates, publishers, links and rights information. The drawings are independent studies. Font matches and illustrative details are approximate.

* The numeric keys in `build.py` identify the reviewed specimens. Each recipe uses its source image dimensions as the artboard. The generator reads SVG components and fonts only. It has no raster tracing stage.
* The `MASTERS` table identifies the related artwork behind each reused component. Native paths preserve details such as the Arrow Lakes tree, the North Vancouver leaf and the Vancouver Island West landscape. The Stikine lettering uses the archived numbered signature with the number sign and its counter removed.
* The lighthouse, Prince George branches and waves, Okanagan figures, Campbell River curves, inlet, wheat ears and other missing components use explicitly drawn shapes. The typesetting helper outlines fitted glyphs, including inscriptions on a radius. The illustrations for the two Campbell River layouts and the twelve Cowichan Valley variants share geometry. The Cowichan lettering file retains the earlier reconstruction’s outlined Roboto lettering.
* The downloadable SVGs preserve the chosen inks. The gallery display builder crops margins and makes separate theme copies. Where the archive has a verified reverse, it takes priority on dark cards. Originals and overlays retain their specimen canvas. Only drawings registered as aligned show the overlay control.

## Rebuild and review

Run from the repository root with the project dependencies, Python 3, fontTools, lxml, fontconfig, Liberation Sans, Liberation Serif and DejaVu Sans installed. Chromium and the dependencies of the collected display script are needed for the previews. Set `CHROMIUM_EXECUTABLE_PATH` if using a system browser.

```sh
python3 artwork/school-districts/build.py --display
npm run check:school-districts
node --test src/gallery/districtLogos.test.js src/gallery/rasterReconstructions.test.js src/gallery/collectedDisplay.test.js
```

Omit `--display` to regenerate just the master files and their records in `src/gallery/rasterReconstructions.json`. The other colour changes to existing source artwork can be refreshed with `python3 scripts/build_collected_display.py school-district-23-partners-inclusive-education school-district-68-accessibility-plan-2026 vancouver-police-badge-monochrome-native`.

Review the directory at `?view=school-districts`. Open a district, compare the vector with the published image and inspect the link to Logos. Check the ink, corners, counters, small inscriptions and downloads in both themes. A dated sighting or reconstruction date is separate from the date a district adopted a design.
