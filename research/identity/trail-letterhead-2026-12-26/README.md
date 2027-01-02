# City of Trail — dated letterhead identity evidence

Reviewed December 26, 2026 (UTC). Subject: `municipality-trail`; current design: `source-recovered-municipal-trail-website-logo`. This is historical and context-of-use evidence, not a replacement for the current primary gallery mark. The three SVG entries in [trailVectorRecovery.json](../../../src/gallery/trailVectorRecovery.json) already cover the website-colour adaptation and the native blue and white variants. None documents the distinct orange-script/green-TRAIL palette on municipal letterhead.

## Verified source records

| Issuer and document | Physical PDF page | Observation | Artwork type |
| --- | --- | --- | --- |
| City of Trail, [letter to Village of Warfield dated June 2, 2014](https://warfield.ca/wp-content/documents/agendas/2014/regular/June-09-2014-Regular-Meeting-Agenda.pdf#page=32) (Warfield regular meeting agenda, June 9) | 32 | Signed Corporate Administrator letter, received June 5; formal arms above and Explore your TRAIL wordmark at foot. | Entire grayscale page scanned (xref 124, 2552 × 3300); no paint paths. Dates observed use, not artwork adoption or colour. |
| City of Trail, [mayoral letter to Recycle BC dated December 22, 2022](https://recyclebc.ca/wp-content/uploads/2025/09/Recycle-BC-ConsulationReport-2022.pdf#page=117) | 117 | Orange script above green TRAIL; formal arms at top. | Footer xref 452, 1952 × 358 raster including contact text, no overlapping logo paths. |
| City of Trail, [National Drowning Prevention Week 2025 proclamation](https://www.lifesaving.bc.ca/wp-content/uploads/2025/06/National-Drowning-Prevention-Week-2025-City-of-Trail.pdf#page=1) | 1 | Same orange/green artwork. | Footer xref 13, 1952 × 358 raster including contact text; zero page paint paths. |
| City of Trail, [January 13, 2026 mayoral letter in January 26 council packet](https://trail.civicweb.net/document/125497/Regular%20Council%20-%2026%20Jan%202026.pdf?handle=A9F4A705B791493597E96CFF5FAEB688#page=48) | 48 | Orange/green artwork still present in municipal correspondence. | Footer image strips xrefs 288–290; unrelated paths are present on the page but the footer design is raster. |
| City of Trail, [Official Community Plan, Bylaw 2966](https://trail.ca/wp-content/uploads/2026/12/OCP-final.pdf#page=3) | 3 | Blue TRAIL and lime script; remains a separate colour treatment from the letterhead. | Xref 15, 253 × 106 raster; zero page drawing paths. [Signature page](https://trail.ca/wp-content/uploads/2026/12/OCP-final.pdf#page=2) dates OCP adoption to December 14, 2026; it does not date logo adoption. |

The 2022 letter and 2025 proclamation contain identical decoded RGB footer pixels (SHA-256 `0098542a883ab0dcab34b28dd58c58639a33b27eca205cafb3e87c5918151662`). The dominant solid-looking green within the logo crop is RGB (1, 131, 87); this is a sampled image value, not an official palette specification. The OCP logo has dominant blue (46, 114, 185) and lime (151, 191, 38), while the [current official website PNG](https://trail.ca/wp-content/uploads/2026/03/trail_logo-blue.png) is 1000 × 366 with blue (46, 114, 185), green (137, 175, 0), and a dark script shadow. The OCP bitmap is not an improved website master.

The [Canadian Heraldic Authority register](https://www.gg.ca/en/heraldry/public-register/project/195) records the arms and supporters grant on April 3, 2001 (Volume IV, page 93); it is distinct from the Explore wordmark. Neither the grant nor the 2014 correspondence proves the wordmark adoption date.

## Reproducibility

Downloaded PDFs were rendered and visually inspected; PyMuPDF drawing lists and image placements were inspected at the logo region. The following digests identify the inspected copies:

| PDF | SHA-256 |
| --- | --- |
| 2022 Recycle BC submission | `8a5022742bdafea94e772c5210684a1e430e82d4caba55bd8b9e5744898f7336` |
| 2025 proclamation | `6d004abd1852699540b75329cc706880700126e171820610f7a03fca6900fe43` |
| January 26, 2026 council packet | `ef8826e674f57a854a872c2eefbd48ca0b5c201fde01f649d0c433c900f4fa82` |
| 2026 OCP | `ff5b041122a668fced2f4240a81e7268c394ad9e8476758a0ced2e6aa39023e4` |

## Classification and remaining work

- Existing Trail native-vector holdings are retained; no new exact native vector was recovered.
- The orange/green letterhead should be searched as its own dated palette. Do not use it to mark a current logo gap resolved. A future colour adaptation from the existing native outline must be validated for geometry, ordering and colour against the published reference and labeled as an adaptation rather than a native extraction.
- No documented reuse clearance, artwork upload, or gallery default change is part of this research note.
