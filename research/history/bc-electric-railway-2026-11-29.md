# BC Electric Railway: identity and ownership integration

Reviewed 29 November 2026 against repository base `bbc92b8e64bb67c206508a672323a0a666b869ea`.

## What was missing

The existing `bc-electric-company-crown` record correctly covers the provincially owned **British Columbia Electric Company Limited**, with a Crown-period start of 1 August 1961 and amalgamation into BC Hydro on 20 August 1965. Its formal dissolution order was approved on 23 August 1965. These dates belong to that parent company.

The English-incorporated **British Columbia Electric Railway Company Limited** was already known in the research, but its 1897 events still had `subject_id: null`. The 14 November subsidiary audit explicitly listed it as a missing, wholly owned subsidiary. Its early private-company artwork had also been withheld from the narrowly scoped Crown-parent identity. Those were different issues: the early artifact was valid historical material, but was not evidence for a Crown identity in 1898.

## Primary identity boundary

The [1960 Act](https://www.bclaws.gov.bc.ca/civix/document/id/lc/psl/60065_01), first three preamble paragraphs, distinguishes the Railway company incorporated under the Imperial Companies Acts from the provincial company incorporated as British Columbia Electric Power & Gas Company, Limited and renamed British Columbia Electric Company Limited. They are separate legal corporations, not two interchangeable names.

[OIC 2789/1960](https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2789_1960), approved 6 December 1960, approves the Public Utilities Commission's 1 December order for the proposed sale of the Railway company's provincial undertaking. The authorization is recorded as an authorization. It does not prove the closing date, commencement of the 1960 Act or dissolution of the Railway company. The order's shareholding recital is also not silently enlarged into a statement that every class of shares was already wholly owned.

[BC Power's annual report 1960](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637383.pdf#page=5), printed p. 3 (PDF p. 5), resolves the subsequent sequence: the English Railway company entered voluntary liquidation in **December 1960**, and its assets were sold to the separate Electric company in **January 1961**. Both events preserve month precision. Commencing liquidation is not dissolution, and selling assets is not a rename or merger of the legal companies. The exact closing day remains untraced.

[BC Hydro's 1963/64 annual report](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632603.pdf#page=26), printed p. 24 (PDF p. 26), Note 7 to the accounts as at **31 March 1964**, already identifies the Railway company as the Electric company's wholly owned subsidiary. This earlier Crown-period observation was found in the follow-up prompted by the user's 1954 five-company report.

[BC Hydro's 1964/65 annual report](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632604.pdf#page=26), printed p. 24 (PDF p. 26), Note 5 to the financial statements as at 31 March 1965, expressly identifies British Columbia Electric Railway Company Limited as British Columbia Electric Company Limited's wholly owned subsidiary. The parent was provincially owned, so this establishes indirect Crown ownership at that observation. It supplies neither the exact beginning of wholly owned status nor the Railway company's later legal end.

The logo investigation also recovered an earlier private-period statement: printed p. 2 of [BC Power's Annual Report 1951, with the president's report dated 27 March 1952](https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637392.pdf#page=4), calls the Railway Company a wholly owned subsidiary of the Electric Company. The [held context page](../identity/bc-electric-railway-2026-11-29/bc-power-report-1951-principal-companies-page-2.png) supports that earlier relationship. It does not establish continuous unchanged ownership across every intervening date or move the first documented Crown-period observation back into the private period.

## One Railway company, two dated views

| Record | Meaning | Dates shown |
| --- | --- | --- |
| `bc-electric-railway-company` | Canonical identity and private-history view of the English Railway company, outside the provincial government structure | 1897 origin, preserving year precision; private-period evidence last observed in January 1961 (asset sale, not dissolution) |
| `bc-electric-railway-company-crown` | The same Railway company's observed Crown-owned period; `identityFacetOf` points to the canonical Railway identity | Dated ownership observations on 31 March 1964 and 31 March 1965; legal end untraced |
| `bc-electric-company-crown` | The separate provincial Electric parent | Existing 1961–1965 Crown period retained |

The two Railway records are **period views of one legal entity**, not two corporations or a merger. The separate records fit the current atlas's fixed-kind records without presenting the private Railway as a Crown corporation in 1897. They are explicitly related in the typed events, and the build retains `identityFacet` / `identityFacetOf`. No `becameId` or predecessor edge is used between the period views, because that would assert succession between legal bodies.

The Crown-view first sighting is not an incorporation or takeover date. The private-history view's last sighting is not a dissolution date or a finding that private ownership ended precisely then. Both use the atlas's established `endStatus: untraced` and attestation machinery, so neither is carried forward as a confirmed body to 2026. Later years show only an explicitly uncertain record when the user enables unconfirmed bodies. Once the later Crown observation is reached, the snapshot carries its same-entity metadata and suppresses the earlier private-history view, so the unconfirmed layer cannot draw the same Railway company twice.

The two ownership links are **observations at 31 March 1964 and 31 March 1965**, from the Electric parent to the Railway Crown-period view. Each appears in the relationship details, without implying a ministry-accountability path or an undocumented acquisition date. A year is normally displayed at 31 December; therefore the parent, which amalgamated in August 1965, may not be drawn at the end of that year even though the March ownership observation remains available. That is a date-resolution distinction, not a missing ownership claim.

The 1897 origin events now resolve to the canonical Railway identity and are available from the Crown-period view as earlier context. BC Transit's shorthand account of the 1961 purchase is retained with an explicit note that the legal acquisition concerned the separate Electric parent.

## The 1898 artifact

The supplied Vancouver–Westminster reduced-fare notice is dated 12 September 1898 and names B. C. Electric Railway Co. It belongs with the private-history identity and its associated artifact collection. It must not be labelled a Crown-period notice, used as proof of a Crown logo, or confused with Pacific Great Eastern / British Columbia Railway. The printed date is an artifact sighting, not a logo-adoption date.

## Audit preservation and remaining work

The 14 November audit keeps its original `asOf` date. Its Railway row now records the integrated Crown-period node, `integratedOn: 2026-11-29`, and `inRepoAtAudit: null`. The original missing status remains recoverable.

Still open: the exact day and underlying closing instrument for the asset sale now established to January 1961, exact changes in share ownership, and primary documentation of the Railway company's later legal end. The parent's 1965 amalgamation and dissolution orders do not resolve the subsidiary's end. No secondary 1983 end date is promoted into the atlas as an established legal fact.

## Focused verification

`src/government/bcElectricRailway.test.js` checks the material historical risks: private and Crown dates remain separate; the same-entity facet survives generation; the 1964/1965 observations cannot become an 1897 Crown founding or a current Crown body; the ownership link is not extrapolated or used as accountability; the original 1897 events now resolve; and the 1960 approval, December 1960 liquidation and January 1961 completed asset sale remain distinct events without an invented day or legal end.

Run on 29 November 2026:

```sh
node --test src/government/bcElectricRailway.test.js src/government/lifecycle.test.js src/government/bodyLinks.test.js
```

The initial integration passed **26 tests**, including seven focused BC Electric Railway cases. Both history and event data were regenerated from the complete tracked input families. Its comparison with the base, resolving numeric source indices back to their URLs, found five added events and two intentionally clarified existing BCER events, two dated Railway views, and one ownership link; no existing event or body was removed. Existing sub-agencies, local bodies, ministers and office-holders were unchanged.

The five-company follow-up adds three events (the two month-precision 1960/61 events and the 1964 ownership observation) and one additional dated ownership link. It preserves the existing 1965 observation and the unknown legal end. See [the five-company audit](bc-power-five-company-audit-2026-11-29.md) for the private holding company, Engineering and Motor Transportation boundaries.
