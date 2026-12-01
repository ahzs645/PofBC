# Fonts for the 1946 Forest Service newspaper reconstructions

The exact original typefaces have not been identified. The artwork combines a newly constructed partial display alphabet with fitted licensed substitutes. Install these files to edit the live-text SVGs; the outlined masters require no fonts.

| File | Family and role | Scope and terms |
| --- | --- | --- |
| `PofBC-Forest-Newspaper-Display.ttf` / `.woff` | **PofBC Forest Newspaper Display** — the two heavy headlines | 18 observed characters plus space; manually constructed geometry. Existing repository terms, described in `NOTICE-display.txt`. |
| `PofBC-Forest-Display-Serif-Black.ttf` / `.woff` | **PofBC Forest Display Serif Black** — subtitle, large slogan and department line | Renamed Besley 900 derivative with lower lowercase and wider i dots; partial repertoire. SIL OFL 1.1 in `OFL-Besley.txt`. |
| `NimbusRoman-Bold.otf` | **Nimbus Roman Bold** — paragraph body | Unmodified URW font, selected by controlled native-scale overlap; local size and measured horizontal fitting are documented. Same URW notice below. |
| `PofBC-Forest-Newspaper-Text.ttf` | **PofBC Forest Newspaper Text** — address lettering | Renamed Latin/punctuation subset of Old Standard TT Bold, 342 mapped characters. Retained for the address after the body-font refinement. SIL OFL 1.1 in `OFL-Old-Standard.txt`. |
| `PofBC-Forest-Newspaper-Caption.ttf` | **PofBC Forest Newspaper Caption** — tiny government caption | Renamed Latin/punctuation subset of Libre Franklin Bold, 345 mapped characters. SIL OFL 1.1 in `OFL-Libre-Franklin.txt`. |
| `C059-Bold.otf` | **C059 Bold** — service identification and large H/D drop capitals | Unmodified URW font; 854 mapped characters. `URW-base35-copyright.txt` retains the copyright, AGPL-3 and font-exception text. |
| `NimbusRoman-BoldItalic.otf` | **Nimbus Roman Bold Italic** — Hold's small italic slogan | Unmodified URW font; 854 mapped characters. Same URW notice. |

The custom headline character set is:

`! A B H L M N P T U Y a c d h l o t` plus space.

The custom font has generic spacing for convenience. The notice layouts use the measured character placements rather than relying on those generic advances. The serif derivative is also a partial font; it is not intended as a complete general-purpose family.

The paragraph update replaces the earlier Old Standard body choice with Nimbus Roman Bold. The large H and D were tested separately at their original footprints and use C059 Bold. These are source-fitted choices, not proof of the historical typefaces. Nimbus Roman Bold and Bold Italic share a family name but have distinct normal/italic font faces in the editable SVGs.

Upstream sources:

- [Old Standard](https://github.com/akryukov/oldstand) and [Google Fonts distribution](https://github.com/google/fonts/tree/main/ofl/oldstandardtt).
- [Besley](https://github.com/indestructible-type/Besley) and [Google Fonts distribution](https://github.com/google/fonts/tree/main/ofl/besley).
- [Libre Franklin](https://github.com/impallari/Libre-Franklin).
- [URW base 35](https://github.com/ArtifexSoftware/urw-base35-fonts).

Retain the relevant notices when redistributing font files. The package does not rename an approximation as a recovered historical foundry face. See `../source/font-config.json`, `../source/display-serif-notes.json` and the build scripts for the exact sources and modifications.
