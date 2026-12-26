# Adding a pin or button

For a local SVG, put the drawing in the series directory and add one record to that series’ `pins.js`. The same record supplies the shelf, drawing, 3D model, story and exports. For a new series, register its records once in `catalogue.js`. The shelf discovers local SVGs by series ID and filename.

Pins redrawn from the photograph archive are made another way, in bulk: one module each in [`artwork/pins/archive`](../../artwork/pins/archive/README.md), drawn by `npm run build:pin-archive`. The collector's own photographed pins come from `public/pins/catalogue.json`, and what a visitor reads about them is in `photoPinCopy.js`. All three open in the same viewer. Research, measurements and outline checks stay in `research/pins`, the catalogue and the offline document (`npm run export:pins`), not on the site.

## Choose the construction

| Helper in `construction.js` | Default interpretation | Supply for this piece |
| --- | --- | --- |
| `roundButton` | Round, shallow printed face, rolled edge, tin back | SVG filename and ground colour |
| `recessedButton` | Round, glossy face, recessed metal back | Face and details of the visible fastener |
| `ovalButton` | Glossy oval with a rolled edge | Face, drawing bounds and elliptical rim. The rim determines the aspect ratio. |
| `enamelPin` | Die-cut blank with soft enamel and a post | Face, drawing bounds, outline path and metal colour |

Each helper takes a single object with `face`, `evidence` and any overrides. A new record starts with illustrative dimensions and a generic fitting. Use `fittingStatus: 'seen'` only with evidence of the fitting. The model and GLB use the exact `dome` fraction or `enamel` value from the recipe. These are editorial choices.

## Say how the back is made

A struck back is always built in the same four steps, and `backing` in the recipe names a choice for each. Leave one out for the usual: smooth metal, no box, no text, a butterfly clutch. [`src/backs/backOptions.js`](../backs/backOptions.js) lists every choice. Pins, badges, the GLB script and the viewer’s **Back options** panel all use that list.

1. `pattern` covers the whole back: `stippled`, `pebbled`, `hammered`, `waffle`, `dotted`, `ribbed`, `woven`, `brushed` or `lettered` (one word repeated, in `repeat`). `turn` leans it and `rim` keeps it off the edge.
2. `boxes` clear the pattern from an area, with or without words in it. Place and size are shares of the back.
3. `text` goes in a box and is fitted to it, or stands at its own `x` and `y`. Use `null` for a line that is there but cannot be read. Never guess a letter.
4. `fitting` holds the pin on: a clutch of some kind, `two-clutches`, `screw-nut`, `bare-post`, `bar-pin`, `soldered-pin` or `none`.

```js
backing: {
  pattern: 'pebbled',
  boxes: [{ x: 0.02, y: -0.33, w: 0.32, h: 0.19 }],
  text: [{ lines: ['© INNOVATIVE', 'TAIWAN'] }],
  fitting: 'bar-pin', bar: { span: 0.64, offset: 0.05, angle: 0 }
}
```

A tin button has no struck back. A maker’s line printed on its wrapped edge goes in `edgeText`. To add a pattern or fitting, add it to the list and draw it in `backRelief.js` or `fittings.js`; the tests then check it with every other choice.

[`research/pins/`](../../research/pins/README.md) assesses 716 photographed listings, with `backing` choices read off the photographs.

## Write the record

Use `novelty/pins.js` for a round button or `environment-youth-team/pins.js` for enamel. Wrap the record in `definePin` and add it to the series’ `pinSeries(...)` call.

- Give the piece an ID, title, blurb and construction. Omit `when` for an undated object.
- Start `parts` with `overview`. Add the remaining parts in reading order. The overview inherits the drawing bounds. Supply `regions` only when overlapping artwork needs a different hit order.
- Give each part a panel and a short `story` of one to three sentences. Use `storySources` on the opening and where a chapter draws on another source. Use a part’s SVG `layer` and `box` for highlighting. A chapter about a documented reverse can use `storyCamera: 'back'`.
- For original photographs, add the front and back URLs to `REFERENCES` in `PinsView.jsx`. A registered overlay for the drawing is optional.

Run `node --test src/pins/*.test.js src/pins/forest-service/*.test.js` and check the card at `?view=pins&pin=ID`. Use `&story=1` to open the story, `&part=KEY` to select a chapter, and `&3d=0` to open the drawing.
