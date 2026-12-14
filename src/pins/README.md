# Adding a pin or button

For a local SVG, put the drawing in the series directory and add one record to that series’ `pins.js`. The same record supplies the shelf, drawing, 3D model, story and exports. For a new series, register its records once in `catalogue.js`. The shelf discovers local SVGs by series ID and filename.

## Choose the construction

| Helper in `construction.js` | Default interpretation | Supply for this piece |
| --- | --- | --- |
| `roundButton` | Round, shallow printed face, rolled edge, tin back | SVG filename and ground colour |
| `recessedButton` | Round, glossy face, recessed metal back | Face and details of the visible fastener |
| `ovalButton` | Glossy oval with a rolled edge | Face, drawing bounds and elliptical rim. The rim determines the aspect ratio. |
| `enamelPin` | Die-cut blank with soft enamel and a post | Face, drawing bounds, outline path and metal colour |

Each helper takes a single object with `face`, `evidence` and any overrides. A new record starts with illustrative dimensions and a generic fitting. Use `fittingStatus: 'seen'` only with evidence of the fitting. The model and GLB use the exact `dome` fraction or `enamel` value from the recipe. These are editorial choices.

## Write the record

Use `novelty/pins.js` for a round button or `environment-youth-team/pins.js` for enamel. Wrap the record in `definePin` and add it to the series’ `pinSeries(...)` call.

- Give the piece an ID, title, blurb and construction. Omit `when` for an undated object.
- Start `parts` with `overview`. Add the remaining parts in reading order. The overview inherits the drawing bounds. Supply `regions` only when overlapping artwork needs a different hit order.
- Give each part a panel and a short `story` of one to three sentences. Use `storySources` on the opening and where a chapter draws on another source. Use a part’s SVG `layer` and `box` for highlighting. A chapter about a documented reverse can use `storyCamera: 'back'`.
- For original photographs, add the front and back URLs to `REFERENCES` in `PinsView.jsx`. A registered overlay for the drawing is optional.

Run `node --test src/pins/*.test.js src/pins/forest-service/*.test.js` and check the card at `?view=pins&pin=ID`. Use `&story=1` to open the story, `&part=KEY` to select a chapter, and `&3d=0` to open the drawing.
