# District of Kent: confirmed white OCP logo

**Source:** District of Kent, [2025 Official Community Plan, PDF p. 1](https://www.kentbc.ca/media/2m3dsbwb/official-community-plan_2025-update.pdf#page=1), lower-right corner. Retrieved December 6, 2026. Full file SHA-256: `ce4626fd3ed30beda1439c11725ca0d91856ae7b09db7a1d29b77178ab70c2a3`.

The white vertical signature has the same field symbol and lettering arrangement as PofBC’s [colour website PNG](https://media-003-ca.cdn.govstack.com/kentbc-ca/media/ysbbm3yv/kentlogo_color_transparent.png): “District of” above KENT, with AGASSIZ below. This is the official **white** variant, not a native vector of the colour artwork. Neither the PDF title year nor this sighting establishes an adoption date.

- In top-left page coordinates, inspect (470, 660, 548, 732) pt on the 612 × 792 pt cover. PyMuPDF lists five white fill records (sequence 13–17; 296 line or curve records total) and no live text for the mark. In the source content stream, an RGB white fill setting at operation 42 is followed by the five filled paths (operations 93, 236, 358, 367, 389).
- A photo does overlap the same region. It is inside the page’s `/Fm0 Do` call, not inside the logo. Removing that call from a working copy removes every image paint in the crop and leaves all five outline paths. Temporarily changing only the common white paint to black in the working copy makes the outline visible against the now-light background. This is a diagnostic only, not a new logo variant.
- The colour logo on [PDF p. 2](https://www.kentbc.ca/media/2m3dsbwb/official-community-plan_2025-update.pdf#page=2) is one 251 × 237 image (object 8); the map title block on [PDF p. 94](https://www.kentbc.ca/media/2m3dsbwb/official-community-plan_2025-update.pdf#page=94) uses a 127 × 120 image (object 1377). These colour instances do not inherit the white variant’s vector status.

## Other checks from this pass

| Source | Checked mark or result |
| --- | --- |
| [Port Edward 2025 annual report](https://www.portedward.ca/uploads/_reports/_annual/2025_Annual_Report.pdf#page=1) | Cover coat of arms is a 140 × 172 bitmap, object 1688; p. 2 uses a 112 × 138 bitmap, object 377. |
| [Port Edward Emergency Management Plan](https://www.portedward.ca/uploads/_reports/_general/Emergency_Management_Plan_2025.pdf#page=1) | Alternate arms-plus-name cover signature is raster, 160 × 51, object 11067. |
| [Sayward 2023 Strategic Plan](https://www.sayward.ca/sites/1/files/2023-05/Village%20of%20Sayward%202023%20Strategic%20Plan.pdf#page=1) | Cover coat of arms is an embedded 311 × 349 bitmap, object 11. |
| [Montrose 2024 annual report](https://www.montrose.ca/wp-content/uploads/2026/04/2024-Annual-Report.pdf#page=1) | No separate municipal emblem on the inspected cover; masthead is text, and the landscape is a photo. |
| [Port Clements 2025 annual report](https://portclements.ca/wp-content/uploads/2026/08/Annual-Report-2025.pdf#page=1) | No separate municipal emblem on the first three pages. In the [July 15, 2024 council packet, p. 35](https://portclements.ca/wp-content/uploads/2025/01/16-July-15-2024-Regular-Council-Meeting-Agenda.pdf#page=35), the report header and its emblem are raster. |
| [Harrison Hot Springs 2024 annual report](https://www.harrisonhotsprings.ca/sites/default/files/2025-06/Annual-Report-2024_0.pdf#page=1) | White cover signature is an embedded bitmap; no vector drawing records on the cover. |

These findings apply to the named specimens and pages only. No source files or artwork are rehosted.
