# Existing flags and reusable vector artwork

This accession reuses the artwork and provenance already held by PofBC. It does
not convert an SVG filename or a flag-shaped logo into evidence for a textile
flag.

## Holdings indexed

- **72 Canadian Heraldic Authority flag illustrations**, already acquired for
  the heraldry collection. They cover the Province, the Lieutenant Governor,
  municipalities, post-secondary institutions and public services. Register
  images remain the reference where an equivalent flag vector is not held.
- **Two historical Lieutenant Governor flag SVGs**, with their Commons authors,
  licences and historical-attribution notes preserved.
- **Two existing BC Ferries flag reconstructions**: the geometric dogwood house
  flag and the explicitly simplified interpretation of the 1963 brochure flag.
- The current Lieutenant Governor entry uses the **complete existing flag SVG**
  from `src/arms/images`, with its official register illustration retained as a
  separate reference. It is a community rendering, not an official source master.
- The SFU entry now includes the source-geometry reconstruction described below.

These are **76 accession records**, not a claim of 76 distinct adopted designs.
Successive grants, registrations and institutional name changes can show the same
design. Distinct illustrations within the Fernie, Creston and West Vancouver
records are retained separately. In particular, Fernie's mountain banner is not
the yellow flag with the banner in its canton and an elk badge at the fly.

The review in `same-design-registers.json` identifies six pairs suitable for
consolidation in the displayed catalogue while retaining both source events:
Langford, Pitt Meadows, Transit Police, KPU, Emily Carr and Malaspina/VIU. The
first five pairs have identical decoded RGB pixels in their held official
illustrations. The Malaspina/VIU images visually show the same composition, and
both official register pages explicitly connect the 1995 grant to the 2018
confirmation; its image encoding differs. These explicit matches do not extend
to similarly named entities or to genuinely different flag variants.

`src/flags/data/existing.json` keeps the original source URL, Canadian Heraldic
Authority project and illustration numbers, date label, author, licence,
acquisition method and file checksum. Publication and register dates do not
become adoption dates. A Commons file's modern drawing date does not become a
new historical flag era.

The original register and acquisition indices remain the source of those facts:

- `research/identity/arms-register-2026-11-16/register.json`
- `src/arms/artwork.json`
- `research/identity/bc-ferries/PACKAGE.md`
- `research/identity/bc-ferries/SOURCE-NOTES.md`

## SFU: a complete reconstruction from source pieces

The [2007 heraldic grant](https://www.gg.ca/en/heraldry/public-register/project/1393)
identifies the SFU flag as a banner of its arms and illustrates the square flag.
The existing native colour artwork in the [May 2015 official brand guidelines,
printed page 5 / PDF page 7](https://web.archive.org/web/20151031032443id_/http://www.sfu.ca/content/sfu/clf/_jcr_content/main_content/download/file.res/SFU_brand_guidelines_May2015.pdf)
contains reusable books, strawberry flowers (fraises) and antique crowns.

`scripts/build-reconstructed-flags.py` extracts five independently usable native
charge files: left, centre and right books, one strawberry flower and one crown.
Every selected path retains its source attributes, internal transform, source
fill, outline and painting order. No contour tracing or typeface substitution is
used. The script refuses to run if the source artwork checksum changes.

The new `sfu-banner-reconstruction.svg` places those charges on a square field
with the quartered border and colours taken from the held native artwork. The
field proportions and placement are reconstructed against the flag illustration;
they are **not official manufacturing dimensions**. This is a new assembled
rendering, not a recovered flag master. The painted register illustration and
the native 2015 artwork use different artistic treatments of the same charges.
Those differences remain visible and are not concealed by tracing one into the
other.

![Official register illustration beside the source-geometry reconstruction](sfu-source-comparison.png)

The reproducible source selections, source checksum and placement transforms are
recorded in `sfu-source-composition.json`. The primary raster remains attached to
the flag record under `references`; all five charge files are separately linked
under `components` and in the pieces collection.

## Other reusable pieces

The pieces collection contains **20 vector entries**. Existing provincial
shields, the Lieutenant Governor's badge, KPU colour arms, UNBC monochrome arms,
Abbotsford's shield, and Burnaby/Parksville arms are linked to relevant flag
records as possible sources of charges. A complete coat of arms is not simply
placed on a banner when the documented flag instead uses its shield charges.

The BC Ferries dogwood is the same reconstructed contour used by the geometric
house flag. The 1963 illustration has a different flower and must keep its own
interpretation and source notes.

Both BC Ferries reconstructions now carry local raster references. The 1963
brochure cover scan is held unchanged from the ExploreNorth publication page.
The geometric flag's original FOTW GIF was recovered from the actual image link
on the [BC Ferries flag page](https://www.crwflags.com/fotw/flags/ca_bcfer.html).
Its 3,787 bytes and SHA-256 match the original user-supplied `ca~bcf2.gif` in
`reference-manifest.json` exactly. The FOTW page credits that drawing to Jarig
Bakker on 13 December 2005; the drawing date is not a flag-adoption date.

The Spirit of BC waving flag, BC Transit flag-shaped logo and BC Youth signature
are included as **identity components**. Their presence in a logo does not on its
own prove a separately flown organizational flag. The Travel InfoCentre record
can reuse the held waving-flag geometry while retaining its primary raster as
evidence for the complete mark and its long stripes.

The BC150 anniversary mark retains the 102 native paths from the 2008
[Energy Efficient Buildings Strategy, back cover](https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/electricity-alternative-energy/energy-efficiency/eebs-2008-web.pdf#page=28).
Its published blue-and-gold print colourway is a component; the photographed
flag's light-on-blue treatment requires a separately documented application.

## Regeneration and verification

```sh
python3 scripts/build-reconstructed-flags.py
python3 scripts/build-existing-flags.py
python3 scripts/build-reconstructed-flags.py --check
python3 scripts/build-existing-flags.py --check
```

The two builders use Python's standard library. Raster rendering is needed only
for visual review, not for rebuilding the SVGs or catalogues. All referenced
files were checked for existence and SHA-256 agreement. All 26 SVG references in
these two data files were parsed and checked for embedded raster images, scripts
and foreign objects; none are present. The assembled SFU flag was rendered and
visually compared with the official source illustration. These checks establish
the recorded file type, unchanged charge geometry and usable composition; they
do not turn a reconstruction or community rendering into an official master.
