# Optional rebuild layout

Place `reconstruct.py`, `lettering.py`, and `package_artwork.py` in a `work/`
folder. Place `PDP05348.jpeg` in a sibling `upload/` folder. From their parent
directory, run:

```sh
python work/reconstruct.py
python work/package_artwork.py
```

The scripts write `output/fire-kills/` and the complete ZIP package. Python
dependencies: fonttools, Pillow, numpy, scipy, lxml, pymupdf. Inkscape and
NimbusSans-Regular.otf / NimbusSans-Bold.otf in
`/usr/share/fonts/opentype/urw-base35/` are required for rebuilding only.
The delivered SVG/PDF do not require the scripts or fonts.
