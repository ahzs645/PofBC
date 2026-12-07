# Town of Comox: website sailboat source and approval

The held [website GIF](https://www.comox.ca/sites/default/files/logo.gif), the public PofBC image and the base checkout's image are byte-identical (527 × 199; SHA-256 `94b1aa80c05056377d630ab46dba2fd65fe4c86f7d8c19fec73e1f93213bfca3`). The stable design is `source-recovered-municipal-comox-website-logo` under `municipality-comox`.

[UpanUp’s Comox Logo & Branding Update](https://www.comox.ca/sites/default/files/2022-04/2202-02Feb-09%20SPC%20Agenda.pdf#page=181), dated January 20, 2022 and included in the Town's February 9 committee agenda, presents the stylized sailboat as **Option C**. The lower-right horizontal lockup on physical p. 181 (crop `585,338,881,452` from top left in PDF points) contains 22 filled drawing records and 402 drawing items, no bitmap and no live text. The boat and waves account for 11 of those drawing records. The lower-left stacked lockup (crop `327,341,508,473`) has the same counts. Physical p. 180 also shows a white reverse horizontal layout (crop `645,425,868,511`): 22 logo fills over a separate background; the page label is not part of the art. Agenda SHA-256: `5428a2d606bc5b35528dd6c618b09193b27348841f749d37643b72ef04a27523`.

The pennant, sails, hull and wave contours match the live website boat. Comparing only the boat after trimming and normalizing to the GIF size gave **92.0% strict foreground-mask overlap and at least 99.97% coverage in each direction within two pixels** (render at 3×, threshold at luminance 170, resize nearest-neighbour). The complete current lockup differs in lettering and spacing; separately normalized text lines gave below 50% strict foreground intersection over union. Record the boat and the Town's Option C variants as native vectors, but do not use these layouts as exact substitutes for the current GIF. Keep that lockup search open.

[Signed council minutes, February 16, 2022, p. 2](https://www.comox.ca/sites/default/files/2022-04/2022-02Feb-16%20RCM%20Minutes-signed.pdf#page=2) record approval of **Option C for the website (2022.061)** and **Option A for other visual assets (2022.060)**. This explains why the Town uses the detailed square-rigged ship and stylized sailboat in different contexts. The minutes date the design decision, not the exact GIF export, and do not establish a municipality-wide rollout of Option C. Minutes SHA-256: `a934fe6916220e534aefb97aa51d66c61cf59b500b57bf3af7965b6344f2347a`.

No source artwork is rehosted. The committee report's comment about the earlier logo does not clear reuse of the new artwork.

## Additional checks

- [Comox draft 2023 financial statements, p. 33 in the May 2024 packet](https://www.comox.ca/sites/default/files/2024-05/2024-05May-08_Special%20Council%20Meeting%20Agenda%20AMENDED.pdf#page=33): different ship treatment, a 261 × 202 bitmap.
- [Slocan January 2020 correspondence, p. 23 in an Alberni-Clayoquot packet](https://www.acrd.bc.ca/dms/documents/agendas/2020-board-of-directors-meetings/agenda_feb_12_2020_board_.pdf#page=23): full-page 3300 × 2550 scan; `source-recovered-municipal-slocan-website-emblem` remains open.
- [Silverton staff document #15424](https://silverton.civicweb.net/document/15424/) has a literal image placeholder. The New Denver July 2019 agenda packet could not be retrieved. Neither clears its open primary-logo row.
