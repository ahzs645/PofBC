# PofBC project instructions

## Gallery artwork

- Prefer verified source vector artwork for collection covers and default logo previews at `/dev/data?view=gallery`. Before using a raster, check the entry's source versions, the local artwork holdings, and the cited brand kits or publications for a matching vector.
- Verify that the vector preserves the same symbol, lettering, layout, and historical treatment. Use the matching source colourway on the light gallery and the project's display pipeline for a legible dark-theme copy. Keep separately documented colourways selectable.
- When a matching vector is held, make it the default preview and download for that design. Use `preferredVector` to select a verified `variantOf` asset while keeping the existing design ID and raster source. Record the vector's publisher, source URL, page or file locator, and extraction or conversion method.
- For PDF or EPS artwork, preserve the native paths when making a browser-ready SVG. Verify that the logo itself contains vector geometry. An SVG that embeds a bitmap is still bitmap-containing artwork. Keep reconstructions identified as reconstructions.
- When no matching source vector is held but a verified redraw is, the redraw opens first: point to it with `preferredReconstruction`, keep the raster it was drawn from selectable beside it, and label it as a reconstruction. Say it is a third party's only when its `provenance` credits one. A source vector always comes before a redraw.
- When neither is held, show the best documented raster and record the open lead where applicable. Keep different layouts and historical designs as separate entries.
- Generate display copies with `scripts/build_collected_display.py` and verify the actual gallery card, mark details, and downloads in light and dark mode.

## Logo dates

- Date a design by its adoption only from a cited record of the adoption: a council or board decision, a guide or report that records one, or the body's own announcement of the new logo. The record must give an exact day and a source link, and goes on the file as `adoption: { date, note, source: { title, url } }` (announcements from school districts use `adoptionDate`, `adoptionDatePrecision: 'announcement'` and `adoptionSource`). The gallery shows it as "Adopted" or "Announced" and dates the design by it; `adoptionOf` in `src/gallery/collectedCollections.js` is the only reader.
- Everything else is a sighting: a publication that shows the logo, a website capture, a file's metadata or upload date, or a year in a file name. A sighting dates its file ("Seen 2013"), never the design's adoption. A year or month without a day is not an adoption record; keep it in `dateNote`.
- Hand-written collections and timeline eras (`src/gallery/collections.js`, `timelines.js`, `railwayHistoryData.js`) follow the same rule through `applicability.kind`: `documented_adoption` needs an exact `date` and a `source` with a link; `sighting` ("Dates seen") is a year the design is shown in use; `reported` ("Dates reported") is a year a source gives without a dated example. When a record with the day turns up, change the kind and add both fields. `src/gallery/timelines.test.js` checks this.

## Shared parts of every view

- Write every date through `formatDate`, `formatDateRange` or `datesInText` in `src/site/dates.js`. Store dates as `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. The site's date style is `DATE_ORDER` there ("2 December 1996"); never format one in a view.
- A view with records names the open one with `usePageTitle`, reports an address that matches nothing with `RecordNotFound`, and keeps its search in the address with `useAddressText`.
- Directories and shelves (posters, pins, patches, plates, publications) take their toolbar, count and "Show more" from `src/site/ui/Directory.jsx`, and dropdowns from `src/site/ui/Select.jsx`.
- A record's name uses `--title-size` and a section heading `--section-size` (both in `src/site/site.css`), tabs use `src/site/ui/TabList.jsx`, and a view runs the full width of the page.
- `src/site/viewStandards.test.js` checks these. Add a new view to its lists; change the shared part rather than making an exception.
- Run `npm test` and `npm run check:views` before pushing. After changing government, gallery or salary data, also run `npm run check:government` and `npm run check:opencompensation`, and commit the files the first one rewrites; `node scripts/audit-opencompensation.mjs` rewrites the second.
