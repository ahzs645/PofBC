# E-Comm 9-1-1: earlier designs from the annual reports (28 November 2026)

Until now the gallery held only E-Comm's current logo: the website PNG and the vector from the 2019
(a)SPIRE plan. The Legislative Library's run of E-Comm annual reports shows three earlier designs.
Seven assets were added to `e-comm` in `../assets-manifest.json`, all native PDF vectors:

| Asset | Design | Source |
| --- | --- | --- |
| `e-comm-2001-name-reversed` | italic E-Comm wordmark (no 9-1-1) beside the corporate name | 2001/02 report, front cover (PDF p. 2) |
| `e-comm-2001-wordmark-reversed` | the italic E-Comm wordmark alone | 2001/02 report, back cover (p. 37) |
| `e-comm-2002-wordmark-colour` | italic E-Comm with red outline 9-1-1, black and red | 2002/03 report, "How 9-1-1 Works" diagram (p. 15) |
| `e-comm-2002-wordmark-reversed` | version: white and red | 2002/03 report, front cover (p. 2); back cover p. 37 identical |
| `e-comm-2002-name-reversed` | the same mark over the corporate name in small capitals | 2002/03 report, inside front cover (p. 3) |
| `e-comm-2002-name-white-grey` | version: white and light grey | 2002/03 report, back page (p. 36) |
| `e-comm-2008-name-reversed` | current upright E-Comm 9-1-1 over the corporate name, before the tagline | 2008 report (marked June 2009), back page (p. 5) |

The italic lockup with the corporate name is also on the covers of the 2004, 2005 and 2006 reports
and the back page of the 2007 report (recorded as `alsoSeen`). The 2009 and 2010 reports carry the
current design with "Helping to Save Lives and Protect Property". All dates are sightings in
publications, not adoption records. The 2003 report (3 pages) shows no logo.

## Sources

Legislative Library of British Columbia digital collections, author facet "E-Comm (Firm)", 142 items:

- 2001/02: handle `123456789/284724`, bitstream `eb09357f-b2b7-4e4c-b085-94d35f95c42d`
- 2002/03: handle `123456789/284737`, bitstream `3bc0f7a7-b318-48aa-8328-c7f0e0199a46`. The copy the
  user supplied (826,684 bytes) matches the Library's download in size and differs only in the
  trailer's document ID, which the repository rewrites on each download.
- 2008: handle `123456789/284742`, bitstream `823b8625-44b3-4c7a-9b1a-ca9c31262509`
- Sightings: 2004 `284743`, 2005 `284723`, 2006 `284736`, 2007 `284730`

## Method

`scripts/pdf_vector_region.py` (`produce`) on PyMuPDF 1.28.2's page SVG, glyphs as outlines. The
regions, in PDF points from the top left, are recorded in each asset's `fidelityNote`. Each logo is
drawn as plain filled paths: 17 for the wordmark alone, 74 to 79 with the corporate name. There are
no images, no text elements and nothing traced. The outline numerals are filled rings, so whatever
lies behind them shows through, as it does on the printed covers.

Display copies: MuPDF draws each letter as its own path, so the automatic redraw left the white
marks white on the light page and the black mark black on the dark one. The overrides in
`scripts/collected-display-overrides.json` therefore use E-Comm's own colourways. On the light page
white becomes the black (#231f20) of the report's positive copy (p. 15) or, for the 2008 design, of
the 2019 plan. On the dark page the p. 15 black becomes the white of the cover copy. The 2001 marks
and the white-and-grey version use `"all"`.

## Why these were missed

- E-Comm entered the gallery in the 15 November expansion, from its website logo. The 16 November
  `current-bodies-vector` search looked for a vector of that current logo and found the 2019 plan.
  The 27 November vector review checked the designs already held for vector sources. Each pass
  started from artwork already held, and none asked whether earlier designs were missing.
- The body has no founding year (`from: null`), so date-based gap checks cannot flag it. The gallery
  card reads "Dates unestablished".
- The Legislative Library has been used one body at a time (liquor, BCHRC, PHSA, UFV), never swept
  by author. Its author facet lists a body's whole publication run in one query, which is how these
  reports were found.

The same pattern probably affects other active bodies. Of 595 gallery collections, 113 are active,
were founded before 2005, and hold nothing seen within 15 years of their founding. That count is
rough: it reads only the card's own dates, misses bodies with no founding year (such as E-Comm), and
can include bodies whose earlier eras sit in other collections. Non-municipal examples: Legal Aid BC,
BCLC, FPCC, BCSC, Columbia Basin Trust, BCI, Royal BC Museum, the four regional health authorities
(2001), Islands Trust, ARDCorp, the regional tourism associations, Capilano University, Coast Mountain
College, UFV and TRU. The 23 regional districts and many municipalities match too, but their
Library holdings are mostly financial statements without artwork.
