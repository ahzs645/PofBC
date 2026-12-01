# Coat of arms - historical right ribbon variant

Separate variant created 1 December 2026. This version uses a slimmer right
ribbon tail guided by the historical reference, retains the corrected ram leg
and hoof, and restores the top lion's original eyes, brows and pupils. The
earlier hatched-flag and mirrored-ribbon versions remain separate deliverables.

## Main files

- **artwork/coat-of-arms-recreated.svg** - editable vector master.
- **artwork/coat-of-arms-outlined.svg** - strokes and primitives expanded to paths.
- **artwork/coat-of-arms-vector.pdf** - one-page vector print export.
- **artwork/coat-of-arms-preview.png** - full white-background preview.
- **artwork/coat-of-arms-transparent.png** - PNG with transparent exterior.
- **review/detail-variant-before-after.png** - comparison of the edited details.
- **review/ribbon-leg-detail.png** and **review/lion-eyes-detail.png** - close views.
- **components/** - separate editable vector components, including the revised rear scroll and ram, and the restored original lion crest.

## Changes in this variant

### Right ribbon

The far-right end follows the historical image's slimmer, flatter silhouette.
Two narrow pointed tips frame a deep V-shaped notch, replacing the fuller,
curled tips of the earlier mirrored-left version. The existing attachment and
curl behind the ram are retained. The free-end engraving is clipped to the
ribbon silhouette, keeping strokes out of the open notch.

The finishing pass replaces the copied split engraving with continuous vertical
strokes authored for this right-hand ribbon. The columns are evenly spaced and
split only around the fork, with clear margins inside the heavy outline. Tiny
floating fragments near the tips have been removed. This pass retains the
ribbon outline, fold, corrected leg and restored original lion crest.

The small fold behind the hoof is narrower and has a white interior with a
black outline. The previous broad black fold merged with the hoof and made it
look like a large dark lump.

### Grounded ram/goat leg

The lower leg now has a continuous, tapered shin interior and a smoother ankle.
Fur details end at the hock instead of creating jagged cutouts along the shin.
The hoof has two grounded toes with a clear cloven split. Edits to the ram are
confined to the lower leg and hoof; the body, horns, face and other legs retain
the previous geometry.

### Original lion crest eyes restored

The top lion's eyes, brows and pupils are restored exactly to the original
geometry from the preceding hatched-flag version. The attempted eye adjustment
has been undone; the rest of the crest also retains its original geometry.

### Retained flag treatment

The central cross and diagonal bands remain solid black. Vertical hatching is
confined to the eight triangular fields. The exact three-part source crown
remains white in the centre. These flag paths are identical to the preceding
corrected version.

## Checks

The current checks are recorded in **review/detail-variant-validation.json**,
with the current visual comparison in **review/detail-variant-before-after.png**.
The enlarged ribbon/leg and lion-eye views show the resulting details.

**review/ram-leg-work/** documents the retained leg correction.
**review/ribbon-hatch-before-after.png** shows the final engraving refinement;
its checks are in **review/ribbon-hatch-validation.json**. The preceding state
is retained in **previous-version/before-ribbon-hatch-refinement/**.
**review/lion-eyes-work/** is a superseded, rejected eye-adjustment experiment;
its altered-eye images and notes do not describe the active artwork. Older flag
and initial reconstruction reports are retained as prior work.

The SVG exterior is transparent; internal white shapes remain opaque. The
outlined export is layered artwork, not a single unioned cutting stencil.

## Rebuild

With Python 3 and Inkscape installed, run from the package directory:

```bash
python source/ram/build_ram.py
python source/crest/build_crest.py
python source/assemble.py detail-variant
```

The ribbon is authored in **source/central_build.py**; the leg in
**source/ram/build_ram.py**; the restored crest in **source/crest/build_crest.py**. The
export helper refreshes the revised components and output formats. The
finished SVG is self-contained. No raster tracing is used by the builders.

## References and previous version

The user's alternate historical image and selected ribbon/hoof detail are in
**reference/**. They guide this interpretive variant; no claim is made that the
entire illustration is a facsimile of that different historical print.

The preceding editable master is retained as
**previous-version/coat-of-arms-before-detail-variant.svg**. The rejected
eye-adjustment state is archived as
**previous-version/detail-variant-before-eye-undo.svg**; it is not the current
artwork.
