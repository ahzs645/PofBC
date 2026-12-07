# Bowen Island municipal vertical mark: source verification

PofBC already has the [horizontal logo, dark lettering](https://bowenislandmunicipality.ca/wp-content/uploads/2022/04/Bowen-Island-Community-Brand-Standards.pdf#page=17) and the [horizontal reversed logo](https://bowenisland.civicweb.net/document/227102/#page=1). This pass verifies two issuer-documented vertical variants (dark lettering/green trees, and white lettering/green trees). They are separate municipal layouts, not the community-mark layouts and not a reconstruction by rearranging the horizontal mark.

| Issuer source | PDF location | Result |
| --- | --- | --- |
| [2017 graphic standards, website copy](https://bowenislandmunicipality.ca/wp-content/uploads/2022/04/Bowen-Island-Community-Brand-Standards.pdf#page=16) | PDF p. 16, §3.3 | Both vertical specimens are native vector, including the lettering. |
| [2017 standards, council copy](https://bowenisland.civicweb.net/document/120253/#page=20) | PDF p. 20, §3.6 | Same outline geometry in both specimens; colour values may differ by PDF colour space/export. |
| [2017 standards, council copy: files](https://bowenisland.civicweb.net/document/120253/#page=22) | PDF p. 22, §3.8 | Repeats both vertical specimens in spot-colour and process-colour examples; the listed Illustrator filenames are references, not downloadable masters. |

### Object proof

- Website PDF SHA-256: `51cfd3a5f9c05258ad3ee57d02bf3da5ddc6648219644a5180885b117cd74474`; 30 pages. In PDF p. 16's PyMuPDF top-left coordinates (pt), the approximate tight bounds are `[250.1, 228.4, 409.9, 331.1]` for dark and `[250.1, 395.2, 409.9, 497.9]` for reverse.
- On p. 16, painting sequence records 5–6 (dark) and 7–8 (reverse) each contain two filled compound outlines. The two trees contribute 148 cubic segments in one fill record; the lettering contributes 1,866 cubic and 386 line segments in another. There are no embedded image placements or live text inside either mark. Record 4 is the reverse specimen's separate background and not part of the mark.
- Council PDF SHA-256: `9984c359287a468e63f66a944fff039d27dd92cc34e7dec523c5eb09efc0d3ba`; 46 pages. On p. 20, records 4–7 have exactly the same extracted outline coordinates as website p. 16 records 5–8. On p. 22, vertical specimens are records 15–22 (two fills per specimen); horizontal examples appear lower down and are not additional vertical designs.

### Other leads screened

- [Belcarra council package, PDF p. 66](https://belcarra.ca/assets/media/2025/03/2.0-2025-03-31-Regular-Council-Meeting-Agenda-Package.pdf#page=66), SHA-256 `dda2a3de9e80dd43f7ff18f3be6d22714fbc40b77c319433033d8d9f79f03799`: the freestanding arch is an embedded 100×151 bitmap (object 21), and the full arms are a 156×200 bitmap (object 20). The surrounding policy lines and table are vector; neither emblem is. The arch's visible 1979 is part of the artwork, not an adoption date. This check does not concern the existing native website lockup.
- [Courtenay crest refresh staff report, PDF p. 2](https://pub-courtenay.escribemeetings.com/FileStream.ashx?DocumentId=5243#page=2): file request returned HTTP 403 HTML. Old-crest artwork not classified; keep this source open for a later retrieval attempt.

No downloadable artwork is added and no gallery artwork or timeline is changed. The 2017 documents establish the appearance of these variants in the standards, not their individual first-use dates or permission to redistribute them.
