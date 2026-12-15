# Police Services interface review

**15 December 2026** · [Published directory](https://projects.ahmadjalil.com/PofBC/?view=police) · [Health Maps reference](https://projects.ahmadjalil.com/PofBC/?view=health-map)

An independent interface review covered the published directory in Chromium at desktop and phone sizes. The verification column describes the subsequent production build tested locally.

## Findings and changes

| Published experience | Local change | Verification |
| --- | --- | --- |
| On a 390 × 844 screen the artwork heading appeared 1,929 to 5,318 pixels down the four sampled pages. | Status appears on every service card. The directory has a desktop gallery, inline phone previews and an artwork filter. Downloads and provenance are near the service heading. | Checked 15 linked files in both themes, including the Vancouver city guide and Saanich wordmark. All 30 source downloads matched their SHA-256 checksums. |
| Map information was inside a collapsed note under the directory. | Added Service map beside Directory and History, with a labelled place list, two layers, zoom, province and selection controls, and links between services and places. | Checked the Surrey round trip at 1360 and 390 pixels and the shared Cayoosh Creek reserve entry. Health Maps still loaded. Blocking the police map files left the selector usable and Retry restored the map. |
| The provincial layer retained superseded assignments. | Kept the official viewer external and added dated evidence, source links and five explicit gaps on the local map. | Checked all 161 municipalities against the service references and all 76 reserve numbers against the regulation. |
| Keyboard focus skipped newly revealed records. | Focus moves to the first new service or history event. | Used Enter on both lists and checked the focused element on desktop and phone layouts. |
| Returning from Hope RCMP dropped users at Abbotsford, sometimes with only 30 entries. | Preserve the expanded batch and focus on the return link. | Both Back to directory and browser Back returned to record 60 at both sizes. |
| AbbyPD and UBC returned no results. | Added both aliases. | Each returned its intended record. Filtered CSV and JSON exports contained seven vector records. |
| Vancouver repeated its two amalgamation links. Saanich displayed an editorial instruction. | Deduplicate reciprocal links when their event identifiers agree and use a public caption. | Confirmed the Vancouver gallery has one Point Grey link and checked the caption change. |

## Coverage and remaining work

- The review package contains 23 sourced gallery files across 17 organizations. Four municipal departments have vector files and seven have official raster artwork. Delta’s [registered badge](https://www.gg.ca/en/heraldry/public-register/project/2322) is separate from the operational logo. The department’s website returned HTTP 403 during the review.
- Five current organizations have no separate verified file in the collection. They are CPKC Police, the Organized Crime Agency of BC, VIA Rail Police, Canadian Forces Military Police and BNSF Police. Two historical records have source leads and another 26 have no catalogued artwork.
- The [provincial police layer](https://catalogue.data.gov.bc.ca/dataset/police-jurisdiction-boundaries) is Access Only. The source dates its last data update to November 5, 2019. Municipal boundaries and scheduled reserves provide context only. They cannot establish exclusive jurisdiction or tell someone which service to call.
- Five municipalities remain unassigned pending evidence of coverage. They are Bowen Island, Greenwood, Northern Rockies, Princeton and Williams Lake. Oliver’s municipal statement is from March 2022.
- The production build passed. The police checks passed 57 tests plus rendering of 183 records, 89 event links and 27 connected histories. A separate gallery and health run passed 312 tests. The runs overlap in gallery coverage. Browser checks used Chromium with emulated phone dimensions and the project’s Linux font fallback. Native phone browsers and the licensed Helvetica build were outside this check.

## Screenshots

[Artwork directory](directory-full.png) · [Phone directory](mobile-directory.png) · [Surrey](surrey.png) · [Scheduled reserves](Cayoosh.png) · [Abbotsford vector in dark mode](abbotsford-police-dark.png)
