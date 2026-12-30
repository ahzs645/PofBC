# Street-name sign review · 30 December 2026

The [example ledger](street-examples.csv) lists **215 examples in 133 designs** and links each one to its page. This pass measured 77 examples in 50 designs, including 20 custom designs. Of the 77, 68 previous drawings changed, seven stayed in place and two were added. **138 examples still have no new foreground comparison.** Earlier whole-sign and individual icon checks are separate.

| Collection | Designs measured / total | Examples measured / total | Still open |
| --- | ---: | ---: | ---: |
| Provincial highways | 9 / 9 | 11 / 11 | 0 |
| Lower Mainland | 37 / 48 | 55 / 80 | 25 |
| Vancouver Island | 0 / 30 | 0 / 41 | 41 |
| Interior and north | 3 / 37 | 10 / 61 | 51 |
| Indigenous-language names | 1 / 9 | 1 / 22 | 21 |
| **All** | **50 / 133** | **77 / 215** | **138** |

## What changed

Across the same 75 previously available examples with measurements, median foreground overlap rose from **26.6% to 85.0%**. These examples were chosen where there was usable evidence. The median cannot be extrapolated to the entire collection. The two new Prince George examples and alternate Vancouver orientations are excluded from that statistic.

| Example and source | Area compared | Earlier | Current |
| --- | --- | ---: | ---: |
| [Kitamaat Village, Raven Crescent](https://www.terracestandard.com/2026/11/25/haisla-nation-unveils-bilingual-street-signs-in-kitamaat-village/) | Lettering and two ornaments | 33.0% | 87.6% |
| Same sign | Outer contour including blue lower strip | 77.9% | 96.6% |
| [Komagata Maru Place, Doves](https://www.jagnagra.com/) | Installed sign, white lettering only | 13.2% | 89.9% |
| [Komagata Maru Place, Passengers](https://www.jagnagra.com/) | Installed sign, white lettering only | 13.1% | 87.6% |
| [Doves, City of Vancouver drawing](https://vancouver.ca/files/cov/komagata-maru-place-punjabi-translation.pdf#page=1) | Illustration, water and lettering | 60.9% | 92.1% |
| [Passengers, City of Vancouver drawing](https://vancouver.ca/files/cov/komagata-maru-place-punjabi-translation.pdf#page=1) | Illustration, water and lettering | 69.2% | 94.7% |
| [Prince George, Dakelh Ti](https://www.myprincegeorgenow.com/182358/news/ogrady-road-officially-renamed-dakelh-ti/) | Visible name, TI and 7000 | 25.9%* | 82.1% |
| [Prince George, Southridge](https://www.myprincegeorgenow.com/182358/news/ogrady-road-officially-renamed-dakelh-ti/) | Name and 7000 | 18.4%* | 89.0% |
| [Greene Street](https://commons.wikimedia.org/wiki/File:Westwood_Street_and_Greene_Street.jpg) | Street name, type and corrected 800 block | 23.0% | 77.3% |

\* For these two additions the baseline is the earlier Prince George template with those words entered. The rest use [the prior release](https://github.com/ahzs645/PofBC/commit/3eb865421694cfa7143f62dc3428938478b52c24). Greene Street previously read 600.

Teresa Windsor designed the Haisla Nation canoe. The two supplied sizes show the same photograph and count as one observation. The reconstruction keeps the different left and right ornaments, the raised right tip, two macrons and separate blue base. An [ImageGen study](kitamaat-study.md) helped assess proportions. The photograph determined the final curves and spelling.

Jag Nagra designed the two Vancouver signs. The artist’s installation photographs show the opposite orientation from the City publication. Select **Installed** or **City drawing** on either [Doves](https://projects.ahmadjalil.com/PofBC/?view=road-signs&section=street-names&street=vancouver-maru) or [Passengers](https://projects.ahmadjalil.com/PofBC/?view=road-signs&section=street-names&street=vancouver-maru-passengers). Only the picture, ripples and shaped edge reverse. Both languages stay readable. The two City checks add two comparisons without adding catalogue examples.

## How to read the numbers

The [79 comparisons](street-comparisons.csv) give the source, method, restrictions, pixel counts and SVG digest for each check. Forty-nine use photographs and thirty use published drawings. A policy illustration can show a proposal. Its presence alone cannot confirm an installation.

1. Register the photographed plate or published detail on the comparison grid. The method column describes the alignment and where the reference ink was selected. Registration coordinates, where present, are in source order. Some signs need more than one region.
2. Use the same grid and comparison area for the earlier and current drawing. Exclude flat backgrounds, occlusions and hardware as specified. The selected area can be just a few letters or a particular panel. Small images and oblique views are especially sensitive to alignment.
3. Divide the matching foreground pixels by the pixels present in either version. Class differences count against agreement where colours are distinguished. Read the two count columns for each version to recompute the score. In the accompanying maps dark blue means shared ink, red means reference only, light blue means drawing only and violet means different ink classes. White is outside the union.
4. The drawings were fitted to these same references. The figures measure agreement with that evidence. They cannot certify lettering, language, physical dimensions, colour specifications or independent accuracy. The shared 27 earlier audit examples and the [72 icon references](reference-checks.csv) use their own methods and remain available separately.

The render digest uses SHA-256 of the exact UTF-8 catalogue SVG before adding export fonts. For a City version, draw the example with `published: true`. Measurements apply only to the recorded wording. Edits fall back to the drawing library or a live text run. The downloadable comparison package also keeps the original example SVGs, pixel maps and isolated hand-drawn Vancouver studies. Source photographs remain with their publishers.

## Where to resume

- Filter [the ledger](street-examples.csv) for **Pending** to resume with 128 examples. Start with the remaining Lower Mainland designs, then Vancouver Island, Interior and north, and the Indigenous-language collection. Keep each printed spelling and register only visible areas.
- **Text only** covers eight examples. Burnaby lists Beta and Willingdon, Chilliwack lists Yale Road and Surrey lists five additional Cloverdale names. Obtain a view of the named plate before assigning it a score. The only two individually compared Cloverdale examples are Robinson Avenue and Clover Valley Road.
- **Source unavailable** covers Point Avenue in Richmond and Marleau Road in Prince George. Seek higher-resolution alternatives. Port Moody was measured at about 34 × 10 original pixels and retained unchanged. The other six retained examples are high-agreement provincial drawings.
- Obtain clearer views of Delta’s signal sign, the City of North Vancouver, New Westminster’s Crosstown sign, the Highway 17 signal arm and the 5th Avenue pair in Prince George. Review Gurmukhi and x̄áʼisla spellings with fluent readers before treating the transcriptions as authoritative.
- The new maps are in the comparison report. The site retains its existing overlap controls for the earlier audits and icon comparisons. A future site change could display these new example-specific measurements when the original wording is selected.

Run `node --test src/road-signs/*.test.js` for the sign checks and follow [the release checks](../../AGENTS.md) before publishing further edits. Keep the existing example numbers stable. Adding a new example at the end preserves saved addresses.
