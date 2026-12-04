# Registration and body-type refinement from a whole-page overlay

## What the overlay showed

A whole-page ink overlay of each drawing on its rectified archive scan matched poorly. Intersection over union (IoU) was **0.41** for Paul and **0.41** for Hold, and only **0.22** in Hold's body text. Word-by-word registration showed three separate causes:

1. **The page was not flat.** The four-corner homography holds the printed frame, but the text block of both advertisements bows away from it by up to about seven working units. It is highest towards the right-hand side and the middle of the page. A straight-baselined reconstruction cannot follow that, and the comparison reference showed every line drifting.
2. **Justification placed words away from the print.** Body lines were justified evenly between measured ends. The substitute's word widths are not the original face's, so middle words drifted by several units, and short last lines were stretched across their whole measured width.
3. **Paul's later paragraphs were drawn about 7.5% too tall.** Their recorded cap heights, 12.5 and 12.6 supplied pixels, came from single letters. Averaged row profiles of every line give the same type size as the opening paragraph.

The body font itself was not the main problem. With heights measured from x-height and ascender edges, which do not depend on stroke weight, the source's two proportions agree with Nimbus Roman Bold's within 1%. The best-fitting width for each paragraph is then within 2.5% of Nimbus's natural width. The earlier 24-instance font study (`font-refinement.md`) therefore stands: no tested face was closer.

## What changed

`refine_registration.py` measures, and `build.py` applies:

- **`working_refinement` in `<slug>-registration.json`.** This is a smooth polynomial displacement applied after the homography: dx is cubic and dy quartic in normalised working coordinates. It was fitted to every typeset word's registration and to the frame's perpendicular registration, with the frame weighted three times and outliers rejected. The rectified reference (`src/posters/forest-service/<slug>.reference.webp`) is resampled through it. Its 10 and 15 terms correct page and scan distortion; they are too smooth to absorb individual words.
- **`<slug>-word-registration.json`.** For each body paragraph this records:
  - one type height (`height_scale` on the layout cap height), from row profiles;
  - one horizontal scale, the scale of largest mean word Dice;
  - per line, each word's registered ink start and one baseline shift, so every line keeps a single straight baseline and every word keeps its natural shape.

  Display lines and the headline move by one registered shift each. The drop capitals keep their independently measured and audited boxes. Hold's ON’T, beside its D, is anchored at its ink start on the native scan (`first_word_x` in the layout).

The measurement is made against a build without any registered positions, so rerunning it reproduces the same files instead of feeding on its own output.

## Resulting body type

| Notice and paragraph | Cap height, supplied px | Horizontal scale | Words registered |
| --- | ---: | ---: | ---: |
| Paul, opening | 11.71 (was 11.8) | 1.015 | 29 / 29 |
| Paul, timber | 11.59 (was 12.5) | 1.02 | 43 / 43 |
| Paul, precautions | 11.58 (was 12.6) | 1.02 | 36 / 36 |
| Hold, opening | 12.30 (was 12.8) | 1.01 (was 0.948) | 28 / 29, ON’T anchored |
| Hold, timber | 12.44 (was 12.5) | 1.01 (was 1.0) | 38 / 38 |
| Hold, rangers | 12.73 (was 13.3) | 0.99 (was 0.942) | 40 / 40 |

Paul's three paragraphs now share one size, as a compositor would have set them. Hold's earlier narrow factors 0.948 and 0.942 were compensating for type drawn about 4% too tall. Each value comes from `<slug>-word-registration.json`.

## Overlap, whole page and body text

Scores were measured at twice working scale: IoU, and F1 with a half-unit tolerance.

| | Paul page IoU | Paul body F1 | Hold page IoU | Hold body F1 |
| --- | ---: | ---: | ---: | ---: |
| Before | 0.410 | 0.675 | 0.405 | 0.500 |
| Refined reference, old drawing | 0.470 | 0.757 | 0.471 | 0.645 |
| Refined reference, new drawing | **0.596** | **0.899** | **0.620** | **0.906** |

`../review/registration-refinement.png` shows representative paragraphs before and after. Black is shared ink, cyan is scan only and magenta is drawing only.

## Remaining differences

- Nimbus is a little heavier than the worn print.
- Its em dash, in Paul's `—timber`, is longer than the source's.
- Individual serifs and counters differ.
- The crest is a related engraving, and its tiny captions are not registered.
- The frame's hatching is regularised.

These differences are character, not placement. They remain visible in the viewer's Compare overlay.

## Audits

- Both drop-cap audits pass.
- Two Hold intervals were corrected from a native-scan measurement. `you’re` starts 17.9 units from the D: the stray dot before it is not a letter. `improperly` starts 6.85 units right of the D, which is an indent, not flush.
- The border validation passes.
