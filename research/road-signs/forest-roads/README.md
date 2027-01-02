# Forest signs of British Columbia, 1977–2026

Open **Objects → Road Signs → Forest roads** at `?view=road-signs&section=forest-roads`. The directory searches the panel text, names, district road numbers, dates and catalogue references. Choose a design family or open the timeline, order drawings and field records. A card opens the same record in **Signs**. Individual boards have their own links, such as `?view=signs&sign=putnam-creek&part=channel`.

The [register](BC-Forest-Sign-Register.csv) is a reconstruction from the research brief and independent sources. The original register and the original set of six images were unavailable. The six studies contain 16 components, including the numbered board on a stake at Putnam Creek. Three earlier Harrison East panels are a separate comparison. Their inclusion does not establish a one-to-one match with the original list of 19.

| Study | Components | Reading of the evidence |
| --- | ---: | --- |
| A Managed Forest | 1 | The low divider matches the information format within about one percentage point. The model uses the largest standard blank as an example. |
| Putnam Creek | 5 | The name and warning use the older grid. The district sign includes a telephone number documented in 1996. The RR-28 plate bridges two panels. The stake has an unidentified marker. |
| Soo River | 3 | The arrangement and reported rule position come from the brief. The district map supports RR-12. The ministry name and comparison warning are illustrative. |
| Mabel Lake | 1 | The district list supports RR-24. The Fi-008-3B layout and example call still need photographic confirmation. |
| Harrison East, 70 km | 4 | The change notice gives 15 January 2018 for RR-18. The former RR-19 assignment remains unconfirmed. |
| Gorge | 2 | The association describes when the rule applies. The photograph establishes the relationship between the entry sign and the district notice. |
| Harrison East, 0 km | 3 | The date in photo 9 is 19 July 2011. The name, distance marker and company radio sign show an earlier arrangement at a different location. |

[Manual comparisons](manual.md) give the grid, measurement method, paint and construction references. [Order drawings](forms.md) compare the two catalogue editions, the order forms and the dimensions recovered from five embedded Illustrator files. The [source list and chronology](../../../src/signs/forest-roads/evidence.js) supply the references for the directory and the guide.

## Reading the drawings and models

On older drawings, **1977 grid** shows twelve columns of cyan squares. The dashed red rule marks the position prescribed by the manual. Select the panel to read the approximate position in the photograph, or the reported position for Soo River. The drawings use millimetres. Model geometry and GLB exports use metres. **Apart** separates the posts, panels, lettering and hardware.

The [assembly records](../../../src/signs/forest-roads/records.js) distinguish a manual edition, a sighting and an administrative date. Each board, post and bolt has its own `installed` field. The artwork has its own `applied` field. Unknown dates stay null in the model and read “Unknown” in the register. A replacement plate is a separate board with its own mount. Sizes, substrates, unseen fixings, clearance, colours and lettering can be estimates. These are historical examples. For travel, consult current road postings and district notices.

## Rebuild

From the repository root with the submodules and npm dependencies installed, run the following commands.

```sh
node scripts/forest-roads/build.mjs
node --test src/signs/forest-roads/forestRoads.test.js
npm run brandkit:pack -- bc-province-1977
```

The SVGs use outlined substitutions for Helvetica and ClearviewHwy. The BrandKit pack includes the editable horizontal warning from figure 6 alongside the primary identification, information and portrait warning templates. To rebuild the fixed Illustrator paths, install Python’s `olefile`, download the five DOCX files linked in [forms.md](forms.md) into one folder under their original filenames, then run the extractor. Compare its output before replacing the checked-in file. The extractor verifies each embedded drawing’s digest.

```sh
python scripts/forest-roads/extract_fi008.py /path/to/forms > /tmp/fi008Paths.js
cmp /tmp/fi008Paths.js scripts/forest-roads/fi008Paths.js
```

## Illustrated guide

The offline edition accepts five images supplied separately. Use the input filenames below for JPEG, WebP or PNG downloads. The web collection links to the photographers and publishers. The report uses these photographs and the BrandKit edition of the September 1977 manual. Rights in the photographs, drawings and marks remain with their respective owners.

| Input | Source and locator |
| --- | --- |
| `managed.jpg` | [Xaxli’p Community Forest](https://www.xaxlipcommunityforest.ca/history), [A Managed Forest](https://images.squarespace-cdn.com/content/v1/5af5d75b3917ee712841ab87/1527869533835-7CB2NDXKGUZAYGY3XT18/A%2BManaged%2BForest.JPG), 2500 × 1875 |
| `putnam.jpg` | [onX Offroad, Wilson Creek](https://www.onxmaps.com/offroad/trails/ca/british-columbia/wilson-creek), [Putnam Creek photograph](https://photos.production.onxmaps.com/rc-daily-onxmaps/image/upload/q_auto%2Cf_auto%2Cw_1500%2Ch_1500%2Cc_limit/v1652143593/edit-store/ed5a2d6f-78db-449a-9a09-506a651164f4.png), 1125 × 1500 |
| `harrison.jpg` | [iHikeBC, trip 049](https://www.ihikebc.com/trips/2011/trip049-01HarrisonEastFSR.htm), [photo 9](https://www.ihikebc.com/trips/picsnew/2011/1704.JPG), 840 × 630 |
| `harrison_shovel.jpg` | [Francis Bailey, Backroad Status](https://backroadstatus.com/road/ften-1169736#bulletin-b9de2492-d1af-471a-8f5f-e005a693f6e6), [Shovel approach](https://static.backroadstatus.com/prod/images/735cc45903171be0c663fd122df04adb4b4eac4a.jpg), 1066 × 800. The guide crops the view around the sign. Click to see the full photograph. |
| `gorge.jpg` | [Gorge Ski Touring Association](https://www.gorgeskitouringassoc.ca/tour.html), [road entrance](https://www.gorgeskitouringassoc.ca/uploads/1/4/0/5/140562091/gorge-radio-requirements_orig.jpg), 720 × 540 |

```sh
mkdir -p /tmp/forest-guide
node scripts/forest-roads/guide.mjs /path/to/photos /tmp/forest-guide
```

Open the HTML locally to select a board, switch on the grid, enlarge a reference or save a drawing. Print with Chromium at 100% in landscape A4 with backgrounds on, no margins and browser headers and footers off. The print rules generate eight pages with linked references. The expanded source index stays in the HTML edition.
