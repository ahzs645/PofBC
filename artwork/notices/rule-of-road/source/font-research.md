# Rule of the Road notices — font research

These findings distinguish a visual classification, a reconstruction font, and an authenticated typeface identification. **No exact original foundry/typeface identification was established.** The original scan surfaces, ink loss and photographic distortion make a confident automated ID inappropriate.

## Actual tool run

Ran `gpu-font` **0.4.2** locally on CPU using its bundled model and catalog files. No images were uploaded. Compared eight independent word/line crops against the Google Fonts, Adobe Fonts, DaFont and GitHub catalogs. Also compared four 1920 crops after binarization/closing as a sensitivity check. The prepared binary images were only diagnostic matching inputs, not vector geometry.

Files: `gpu-font-results.json`, `gpu-font-clean-results.json`, `crops.json`, `crops-clean.json`, `run.mjs`, `run-clean.mjs`.

The score is a similarity, **not the probability that a font is correct**. gpu-font's own documentation states that the closest font is still returned when the original is absent and that its current absence threshold is null. Source: https://github.com/dy/gpu-font .

## Findings by notice and element

| Element | Classification and useful candidates | Confidence |
|---|---|---|
| 1920 RULE / ROAD | Condensed display Roman with large bracketed/wedge serifs. Automated outputs were unstable: raw RULE returned Amarante/Smythe/BIZ UDMincho, raw ROAD Libre Caslon Condensed; cleaned inputs shifted to BIZ UDMincho/Girassol. This supports a custom letter construction, not declaring any of these the original. | Class clear; exact identity unconfirmed. |
| 1920 ordinary serif copy | Compare C059 Roman (Century Schoolbook-style), Old Standard TT and Nimbus Roman. Texture and spacing dominate full-line scores; generic Times substitution should not be presented as an identified period font. | Approximate reconstruction fonts. |
| 1920 bold district/date text | URW Bookman Demi is the strongest of the tested exact-text shape fits for “In Traffic District No. 1.”; it captures the heavy rounded lower-case and substantial bracketed serifs better than C059 Bold in this crop. | Useful close substitute; not authenticated. |
| 1921 RULE / ROAD | Extra-condensed heavy gothic, narrow slot in O, unusual R leg. gpu-font Google shortlist included Mohave Bold, Anton SC, Advent Pro Black, Barlow Condensed ExtraBold and Oswald Bold. Adobe returned Anzeigen Grotesk and ATF Railroad Gothic as relevant candidates. Custom geometry is justified for fidelity. | Class clear; exact identity unconfirmed. |
| 1921 central announcement | Distinct broader heavy sans serif; raw KEEP returned SN Pro Black as Google top (0.899 similarity), followed by several rounded display faces. Libre Franklin Black, Archivo Black, SN Pro Black and Nunito Black are practical comparison candidates. Blur and ink spread round the scan's corners. | Approximate modern substitutes. |
| 1921 ordinary body | Google top result was Old Standard TT Regular (0.751 similarity); Adobe shortlist includes SchoolBook. Old Standard TT is explicitly a revival of late-19th/early-20th-century Modern serif styles, but that does not identify this printer's face. | Useful type-class evidence and substitute. |

## Actual rendered comparisons

Rendered identical words in font candidates, fitted each to the scan's observed ink box, and compared the resulting foreground at the same size. The `*-font-comparison.png` sheets and `body-font-results.json` preserve those experiments. The metric combines a one-pixel-tolerant foreground F score (60%) and strict foreground overlap (40%); this is a candidate screening metric, not an identification accuracy.

For the 1920 district line, URW Bookman Demi scored 0.700, Old Standard Bold 0.627, and C059 Bold 0.573 under that setup. Different spacing, uncertain small-type bounds and scan skew influence this metric. Short body snippets were too ambiguous for a strong ranking.

## Downloaded font candidates

`../fonts/` contains the original open font binaries and their OFL files for the Google Fonts candidates. The URW OTF files copied from this system include `URW-base35-copyright.txt`. Some variable font instances used during screening are derived local build intermediates; the original variable fonts should be preserved as the reproducible sources.

Primary sources:

- gpu-font code, model interface, limitation and MIT license: https://github.com/dy/gpu-font
- Google Fonts Anton description: https://github.com/google/fonts/blob/main/ofl/anton/DESCRIPTION.en_us.html
- Google Fonts Oswald description (Alternate Gothic reworking): https://github.com/google/fonts/blob/main/ofl/oswald/DESCRIPTION.en_us.html
- Google Fonts Old Standard description (Modern serif revival): https://github.com/google/fonts/blob/main/ofl/oldstandardtt/DESCRIPTION.en_us.html
- URW base35 fonts: https://github.com/ArtifexSoftware/urw-base35-fonts
- ATF Railroad Gothic specimen/catalog entry: https://fonts.adobe.com/fonts/atf-railroad-gothic
- Original historic wood-type specimen context, Hamilton 1901: https://asset.library.wisc.edu/1711.dl/WBUL5X3AYXB7I8Q/E/file-9a9f1.pdf?dl=

Do not treat modern Google font family names as names of the 1920 or 1921 printer's original metal/wood type.

## Revision, 29 November 2026: true-proportion fitting

The first build stretched each word on its own to fill its measured box. That hid how far each substitute's width was from the scan: Bookman Demi was squeezed to 76–94% on the 1920 traffic lines, Archivo Black to 81–95% on the 1921 announcement, and Old Standard Bold was widened up to 181% in the 1921 date.

Candidates were re-tested at their true proportions. Each was set at the line's ink height, letter-spaced to each measured word width, and scored with a 1 px tolerant foreground F1 and an ink ratio (vector/scan). Heavy faces score well on blobby scans, so choices were made within the visible type class: serif for serif lines, gothic for gothic lines.

| Line(s) | Previous | Now | Evidence |
|---|---|---|---|
| 1921 announcement | Archivo Black (14–22% too wide) | Libre Franklin Black | Natural width 0.99–1.04 of the scan; KEEP TO THE RIGHT 0.947 → 0.965. Franklin Gothic's R, G and J match the scan. The face dates from ATF's 1902 release. |
| 1921 imprint (office, address, date) | Old Standard Bold (ink 0.43–0.53, 17% narrow) | Besley Black | The scan is a wide bold Clarendon-style serif; ink 0.86–0.99. |
| 1920 traffic instructions, effective date | URW Bookman Demi (25–31% too wide, ink 1.3–1.5) | Libre Caslon Text Bold | Ink 0.94–1.09; district lines 0.81 → 0.91 in the true-proportion build. |
| 1920 department heading | URW Bookman Light (too light, 12% wide) | C059 Bold | 0.817 → 0.892 in trials; ink 1.09. |
| 1920 body | C059 Roman | unchanged | C059 Bold scored higher only by being heavier (ink 1.06–1.26). The scan shows regular-weight type with print gain. C059 Roman sits about 10% narrower than the scan, so these lines take the 1.10 line set width. |

**Unconfirmed lead:** the 1920 traffic lines and department heading look like the Cheltenham family, especially Cheltenham Bold. It was the standard display face of 1910s–20s jobbing print, and it is narrower than Bookman with low contrast. No licensed Cheltenham has been tested, and none is on Google Fonts. If one is obtained, keep it out of version control, as with the ministry Garamond.

The 1921 department line stays URW Bookman Demi. It still scores 0.91, though it sits at the 0.90 line-width limit, which means the scan's face is narrower.

