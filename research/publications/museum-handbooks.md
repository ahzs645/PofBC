# British Columbia Provincial Museum handbooks

The museum lists Nos. 1–44 on [page 101 of Handbook 45](https://archive.org/details/micro_IA40243512_2428/page/n110/mode/1up).
Including the book containing that list gives 45 numbers. All have a front in the
[publications catalogue](../../src/publications/books/). The 86 records describe the
printings or distinct designs seen so far. Further variants may exist.

The 1942 guide to edible plants appears with and without its price. No. 11 changes from
a bear to a study of antlers. The change from Provincial to Royal in the museum imprint is visible
on Nos. 38 and 45. Keep these differences with the copy, even when the text of the book
stayed the same. Short codes such as HB11B identify the copy in this review. The suffix
does not establish a printing date. The permanent key is the folder name in `books/`.

## Evidence by surface

| Surface | Copies | What the pictures establish |
| --- | ---: | --- |
| Front | 86 | The illustration or typographic layout and the principal inscriptions. |
| Printed spine | 8 | Nos. 11, 32, 33, 34, 35, 36, 38 and 41 have legible printed type. |
| Handwritten spine | 1 | A reader added a red title to the April 1960 copy of No. 11. |
| Spine without legible type | 6 | Nos. 5, 12, 21, 24, 27 and 28 show card in the visible area. |
| Back | 4 | The 1968 No. 3 shows plain card. Microfilm gives the designs for Nos. 14, 29 and 30. |

The other 71 spines and 82 backs lack a usable view. A browsing label carries no
evidential weight. Missing surfaces have no downloadable drawing. A written description
of the 1972 No. 20 places a mark on the back but gives too little detail to draw it.
The three illustrated backs use the photographed front colours and may come from
different printings. See each book's `sources`, `dateNote` and `surfaces` for the evidence.

Most drawings share a 5∶7 frame. Twenty-one records have estimated dimensions and
65 use relative dimensions. Thickness often follows the page count. A monochrome
microfilm can establish the layout while leaving the ink and paper colours unknown.
The only located picture of [No. 31](https://www.librarything.com/work/433265) measures
99 × 140 pixels. Its branches, byline and marks need a clearer reference.

## Drawing and review

The work follows [From pin photographs to flat artwork](../../scripts/pins/imagegen.md).

1. Match each photograph or scan to its printing. Record alternate copies and views
   separately. Correct perspective using the four corners of the card. Check printed
   rules independently of the trim.
2. Use the [27 ImageGen studies](handbook-studies.json) to compare type, layout and
   ink fields. The log records the submitted wording, input order, copy, surface,
   position and review notes. The source images and generated sheets stay in the
   separate review material. The six edges with no legible type use the card directly.
3. Resolve differences against the original. The rose back shows the BCPM square
   opposite its sprig. The blue and yellow bird series use several different emblems.
   On No. 22 the 1964 cover reads “Pipits” and two photographs of the yellow one read
   “Pippits”. The searchable catalogue uses the usual spelling.
4. Draw separate paths for the stock, rules, lettering, emblems and illustrations.
   Retain the earlier 24 title and imprint studies as selectable branding panels.
   Review the SVG render at 50% opacity against its registered source, then compare
   lettering at normal and enlarged sizes. Check front, angled, spine and rear views.
5. Check the [first-line measurements](handbook-lettering.csv) in the shared
   1,000 × 1,400 proof frame. The gap runs from the guide to the top of the first line.
   Delta is the vector gap less the reference gap. Across 86 fronts the median absolute
   difference is 1 px and the largest is 3 px. Blur and curvature affect this sample.
   It describes just one vertical distance per cover.

Codex reviewed the drawings. They have no independent museum or artist sign-off.
Illustration details, outlines and colours remain approximate. The [export instructions](../../src/publications/README.md#exporting-the-museum-handbooks)
reproduce the 105 SVGs, 105 full PNGs and 98 PNGs with the outer paper removed.
Keep these reconstructions labelled and retain the credits for the original work.
