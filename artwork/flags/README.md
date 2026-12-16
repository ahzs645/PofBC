# Reconstructing the flag drawings

Run `python3 artwork/flags/flags.py` from the repository root, followed by
`npm run build:flags` and `npm run check:flags`. The site uses committed SVGs.
The drawing script only needs to run when changing the artwork.

The drawings were generated offline with Python 3.12, lxml 6.1.1, fontTools
4.61.1, fontconfig, Liberation Serif, Liberation Sans and DejaVu Sans.
Font files determine the outlined letter shapes. Check fontconfig matches
before rebuilding on a different system.

## How the files are made

- `IDS` binds drawings to permanent catalogue IDs. The source records remain
  unchanged. The generated `src/flags/data/rebuilt.json` records the original
  file hash, the output hash and a description of each interpretation.
- The source review compared held art, Canadian Heraldic Authority grants,
  Wikimedia Commons flag categories and individual municipality results.
  The collection already included the matching complete vectors found in the
  review. Alternate designs for the same municipality remain separate.
- Each drawing constructs the cloth rectangle and its divisions, charges
  and lettering. Drawing coordinates exclude surrounding paper, flagpoles,
  finials and photographic scenery. The SVG viewport is the flag boundary.
- `PARTS` locates the existing vector sources. The script reuses selected
  paths or full badges, retains local drawing definitions and credits the
  source inside the SVG. `college.py` records path selections and coordinate
  bounds for Kwantlen and UNBC. Review these selections if either source changes.
- Quesnel and both Spirit of BC flags share named groups from the pin SVGs.
  The flag drawings leave out pin borders and hardware. Prince Rupert uses the
  city logo’s red arch from the cover of the 2024 Complete Community Assessment
  & Plan and the wordmark from page 118. The letters are rearranged in one line.
  Recheck the group and path selections if a source changes. Each shared input
  has a SHA-256 in the generated drawing record.
- No bitmap is traced or embedded. Text is composed with glyph outlines or
  custom lettering. The originals and references keep their own terms.
  See the [catalogue documentation](../../research/flags/README.md) for the
  source import process.

## Interpretation limits

The files are independent illustrations for study. They are unsuitable as
authoritative manufacturing specifications. Proportions and colours are
estimated from depictions. Compare the heraldic details, foliage, crests,
lettering and Indigenous designs with the source illustrations. Some forms are
simplified, especially on Belcarra, White Rock, Victoria, Quesnel and the
police flags. The Powell River, BC150 and Travel InfoCentre photographs leave
parts of the flags obscured. Replacing an estimate with a verified matching
vector should preserve the evidence record and its stable URL.
