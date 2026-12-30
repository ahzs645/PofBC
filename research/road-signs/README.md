# British Columbia street-name signs

Updated on 30 December 2026. See the [street-name comparison checkpoint](street-checkpoint.md) and [example ledger](street-examples.csv) for the new measurements and remaining work.

Open **Objects → Road Signs → Street names** to see the drawings, notes and place register.
The guide brings the 33 designs from the pinned [sheetmetalsigns](../../vendor/sheetmetalsigns) library together with 100 additional
designs. Nine of the 133 are provincial examples. The rest concern streets, campuses and community signage. The 215 selectable
examples include diagram wording and placeholders such as “Sample Road”. Several examples can use the same design.

## How far the review reached

The [place register](../../src/road-signs/streets/places.js) follows all 162 entries in the project's
[31 October 2026 snapshot](../salaries/municipal-audit/roster.json) of the [CivicInfo BC directory](https://www.civicinfo.bc.ca/municipalities).
This is a list of authorities to check. It includes Northern Rockies Regional Municipality, shíshálh Nation Government District
and Okanagan Falls, which was pending on the snapshot date. Langley's city and township have separate entries, as do the city
and district of North Vancouver.

| Outcome | Directory entries | What an entry establishes |
| --- | ---: | --- |
| Local example | 50 | A photograph, published drawing or written specification supports at least one illustration. |
| Shared location only | 1 | Westwood Street appears under Port Coquitlam and Coquitlam. Only Coquitlam has an additional local example. Responsibility for the boundary signs remains open. |
| Other findings | 45 | A practice, installation, policy or named location is documented. The sign face still needs evidence. |
| Source lead | 66 | An avenue for research is recorded. A municipal sign design remains unverified. |

These counts concern authorities. UBC Vancouver, UBC Okanagan, Bonaparte and community-specific findings such as the
[Haisla Nation's project](../../src/road-signs/streets/records.js) extend beyond the directory. Individual examples can be
historic, proposed, private, commemorative or specific to a single junction. The review does not establish the current
appearance of every street in BC or cover every First Nation.

## Reading the evidence

The review covered municipal websites, subdivision and servicing bylaws, engineering details, council reports, community
and university publications, and dated photographs in local reporting and Wikimedia Commons. A further search used locations in all 162 directory
entries to look for signs visible in the background of street scenes. The review included text recognition
on 5,318 pages selected for low text coverage or relevant drawings. Search results and OCR were used to locate evidence.
Check the cited source for a layout or inscription. Page references in URLs count from the start of the PDF.

- **Photograph** means a visible example at a particular location. The 84 photograph-based designs estimate proportions,
  type and colour. A sighting dates the source. It does not give the date of adoption.
- **Drawing** means a source illustrates a design. The 37 drawing-based records include proposals, with their status
  explained individually. A dimensioned detail can establish a size without proving where a sign was installed.
- **Written specification** identifies the 12 illustrative layouts based on written requirements. Unspecified aspects
  are assumptions. A post or footing detail alone stays in the notes.
- **Custom** is a browsing filter. The 54 designs include bilingual lettering, district and heritage treatments, route
  markers, unusual shapes, commemorative signs, campus schemes and a documented souvenir. There are 26 research notes
  without drawings, including eight under this filter. A note can describe a proposal or an unresolved report.

## Prince George

Compare the named street, numbered avenue and paired signs by searching for `Prince George`. The two 2015 photographs give
four paired examples. The Gurmukhi is a visual transcription and needs review by a fluent reader.

| Intersection | Visible details | Source |
| --- | --- | --- |
| 3rd Avenue and Lyon Street | 300 on 3rd, 200 on Lyon. The numbered avenue uses a raised ordinal and full-height AVE. | [CKPG News, 10 December 2015](https://cfjctoday.com/2015/12/10/punjabi-street-signs-erected-in-prince-george/) |
| 5th Avenue and Kelly Street | 400 on Kelly. No block number is visible on the photographed 5th Avenue sign. | [My Prince George Now, 9 December 2015](https://www.myprincegeorgenow.com/24302/news/city-installs-first-multi-lingual-street-signs/) |

The second report anticipated more signs on Davis Road. Their installation and wording still need confirmation.
[CKPG's report on Dakelh Ti](https://ckpgtoday.ca/2023/06/24/ogrady-road-to-be-officially-changed-to-dakelh-ti-in-august/)
and the [city's notice of 24 June 2025](https://www.princegeorge.ca/city-hall/news-notices/section-dakelh-ti-closed-service-connections)
establish the name chosen by Lheidli T’enneh for the former O’Grady Road and its use by the city. A [photograph by Will Peters](https://www.myprincegeorgenow.com/182358/news/ogrady-road-officially-renamed-dakelh-ti/)
shows both Dakelh Ti and Southridge with 7000 at right. The crossing blade obscures the bottom left of Dakelh Ti.

Three earlier news references could not be reopened during this review. The Richmond News photograph for Point Avenue
and Prince George Citizen photograph for Marleau Road remain credited to the earlier catalogue. For UBC Vancouver,
Global News, UBC's account and a campus photograph supplement the inaccessible CBC reference. A working alternate source
for one claim need not confirm every detail of an older example.

## Victoria and New Westminster

Two signs in Victoria show a bastion. The [Yates Street photograph](https://commons.wikimedia.org/wiki/File:Bank_of_Toronto_Building,_Victoria,_British_Columbia,_Canada_31.jpg)
resolves the roof, two unequal openings and a broad pale strip. The [Broad Street photograph](https://commons.wikimedia.org/wiki/File:Weiler_Brothers_Warerooms,_Victoria,_British_Columbia,_Canada_09.jpg)
shows the same features. The area overlap between the two images is 74.9%. Langley Street provides a more oblique view.
The small illustration at Douglas and Broughton has a diagonal and a round end. Its subject remains open.

New Westminster's [Sixth Street in 2016](https://commons.wikimedia.org/wiki/File:Royal_City_Centre_Mall_(33112433390).jpg)
has a folded Uptown badge, with TOWN on blue. Compare the plain blue [2011 signs at the junction](https://commons.wikimedia.org/wiki/File:New_Westminster_6th_Ave,_Royal_City_-_panoramio.jpg)
and the [association's later version](https://www.uptownnewwest.ca/) with TOWN on yellow. The sign drawing follows the 2016 view.

## Lytton

[Elinruby’s photograph of Fifth Street](https://commons.wikimedia.org/wiki/File:Street_sign_in_Lytton.jpg) shows
a train on the lower blade and three baskets on the upper one. The basket outline overlaps the project’s
[Lytton First Nation study](../../public/first-nations/reconstructions/lytton-logo.svg) by 92.6%. The photograph
does not resolve the weave. The train’s lettering is editable. The comparison fills in the word area to measure the
illustration alone. The upper spelling “cheeyksht” is a transcription of this historical sign and needs a speaker’s review.

## Street-sign icons

The [icon catalogue](../../src/road-signs/streets/icons/catalogue.json) links the 49 files to their sign examples,
sources, credits, methods and limits. Look for 93 placements in 65 examples across 45 layouts, 32 of them custom.
Thirteen drawings occur more than once, accounting for 57 placements. Six serve several layouts. Only three drawings
span places or campuses in this collection. The university shield serves both UBC campuses. The two provincial arrows
also serve Mission and stand in for the blurred arrows in Saanich. [Reuse by place](reuse.csv) lists every assignment.

The survey counts printed or painted illustrations, crests, route symbols and arrows. Lettering, borders, shaped blades,
tabs and hardware stay with the sign.
The count includes a tiny white fragment in Cranbrook that could be lettering.

| Comparison | Evidence |
| --- | --- |
| S. Dogwood and S. Alder | The two Campbell River emblems on CR-R19 overlap by 97.7%. The adapted city mark serves both. |
| Lakewood and Ridgeway | Vancouver’s manual shows the same left-facing bike in two sizes. The outlines share 81.6% of their area and 99.5% of edges at four pixels of tolerance. |
| Lakewood and Yukon | Area overlap rises from 50.8% to 80.5% on reflection. The overhead design keeps its thicker strokes. |
| Richmond and Clinton | Both Richmond flowers have narrower white rims. Richmond, Clinton, Chilliwack, Sooke and Surrey have separate drawings. The Kamloops list leaves the flower outline open. |
| University shields | All 66 pairs among the 12 UBC Okanagan illustrations have matching shield masks. Visible Alliance artwork overlaps by 99.7–100% after excluding white type. Point Grey has a different second mark. |
| Raven Crescent | The two canoe ornaments overlap by 26.5% after reflection. They remain separate. |
| Sooke and Victoria | A filled poppy and a baseball share 94.2% of their area. The subjects and interior lines differ. |

The 72 reference details include 66 sign details, two native arrow extractions, three supporting emblems and one
unidentified fragment. Supporting emblems are labelled separately because a report cover cannot verify placement.
The reference was cropped, rectified where needed and separated by channel or colour threshold. The SVG was rendered
against transparency. Both masks were centred by their bounds and scaled proportionally to a 480-pixel long edge on
a 512-pixel square. No subsequent alignment search was used. Overlap is the number of pixels in both divided by the
number in either. The mirror option flips only the second mask. Percentages are rounded to one decimal place.

A second score measures agreement along the edges. Each ink pixel touching an empty pixel in its eight-neighbourhood
is an edge pixel. Find the proportion of each edge within four pixels of the other edge, using Euclidean distance.
The score is the harmonic mean of the two proportions. The [24 reviewed pairs](findings.csv) include the two
scores in both orientations. The [source checks](reference-checks.csv) also include threshold sensitivity,
earlier diagrams where available, and detail checks of the red petals.

To recalculate all 7,260 pairs from the stored masks, run this command from the project root with Node.

```sh
node research/road-signs/compare.mjs > comparisons.csv
```

The two type columns distinguish source details from vector drawings. A reference ID names a row in
[reference-checks.csv](reference-checks.csv). A vector ID names a file in [reuse.csv](reuse.csv).

The [stored masks](../../src/road-signs/streets/icons/outlines.json) use alternating gap and ink run lengths in
row order, base64 encoded. A byte of 255 continues the run. [overlap.js](../../src/road-signs/streets/icons/overlap.js)
unpacks a pair on demand. The street tests recompute every source-to-drawing score and check the placement list
against the rendered SVG of every example. A repeated file records an editorial choice. It cannot establish a common
supplier or identical production artwork. In particular, Saanich’s arrows and the Rotary wheel are proxies.

For 32 drawings, the [pin ImageGen workflow](../../scripts/pins/imagegen.md) supplied 11 study sheets.
The [generation and review log](imagegen.json) records the prompts, reference order and findings for each position.
The original references determined the final shapes. The SVGs contain editable paths. The other 17 draw on existing artwork,
the guide library or source drawings. The analysis package includes the prompts, position reviews, aligned references,
overlay proofs, transparent PNGs and all scores, including 2,556 reference pairs, 1,176 SVG pairs and 3,528 cross-checks.
The initial icon comparison covered 22 earlier diagrams. The [current checks](reference-checks.csv) also track both canoe ends and both Vancouver illustrations against the prior release.

The Komagata Maru Place illustrations are studies of Jag Nagra’s artwork. Teresa Windsor designed the Haisla Nation canoe sign.
Credit and licence links for photographs appear with the source records. Consult the communities, creators and issuers
before reusing their marks. The studies do not establish permission, adoption, installation or fabrication specifications.

## Maintaining the collection

The [local additions](../../src/road-signs/streets) use the pinned drawing library. The library's existing IDs and links stay valid.

1. Start with a source in [sources.js](../../src/road-signs/streets/sources.js) or an entry in the place register.
   Record a page, figure, clause or intersection where possible. Each register entry has a finding and at least one link.
2. Put partial findings in [notes.js](../../src/road-signs/streets/notes.js). Use [records.js](../../src/road-signs/streets/records.js)
   for illustrated designs. Its `updates` object adds evidence and examples to existing library records.
   Keep examples in a stable order because `example=3`, for instance, addresses the third example.
3. Add a new layout in the appropriate module under `streets/` and register its ID in that module's exported map.
   [render.js](../../src/road-signs/streets/render.js) uses the library's measurement, text escaping and font collection.
   The local Noto Sans Gurmukhi Regular 2.001 WOFF2 is accompanied by its
   [SIL Open Font License](../../src/road-signs/fonts/noto-sans-gurmukhi-OFL.txt). Other sign fonts come from the library.
4. Keep supplied spellings, punctuation and meanings with the source. Editing a name does not translate the other lines.
   For an icon, check the held vectors first. Document the source, the visible version, any changes and uncertainty.
   Register the file in `streets/icons/assets.js`, use `mark` in the sign layout and update the placement and measured masks together.
5. Run `node --test src/road-signs/roadSigns.test.js`, then the site checks in [AGENTS.md](../../AGENTS.md).
   Compare the cards, selected examples and exported files with the source, including the alternate scripts and any curved text.
