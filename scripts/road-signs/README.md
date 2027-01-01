# Road and street sign scripts

Road signs, with their artwork, scores, overlap maps and history, are in [SignForge](https://github.com/ahzs645/signforge)
(`vendor/signforge`). [Its scripts](../../vendor/signforge/scripts/README.md) extract, redraw and measure them. To change a road
sign, change it there and move the submodule forward here.

- `overlap-maps.mjs` is the Vite plugin that serves SignForge's overlap maps at `road-signs/overlaps/`.
- `export.mjs` writes an offline report of every sign, with the street-name signs added to SignForge's:

```sh
node vendor/signforge/scripts/crops.mjs /path/to/review     # optional: the ministry's pictures beside the drawings
node scripts/road-signs/export.mjs /path/to/review
```

Run `npm ci` in `vendor/signforge` first. Use an empty destination so earlier reference crops cannot be reused.

## Street names

The material in `research/road-signs` records the street audit. Street overlaps are binary foreground comparisons at equal
height on a centred 1,400-pixel canvas. The separate letters measure aligns matching connected components by translation.
Photographs can contain mounts, shadows and perspective errors. Eight published ministry samples use traced lettering for the
original words. Custom wording uses the library fonts. For six designs the image evidence was insufficient for a score.
The historical Stawamus River example in Street names is dated by its manual.
