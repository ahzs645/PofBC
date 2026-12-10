# BC RCMP directory and jurisdiction source audit

Research checked 2026-12-08. This source audit supports the PofBC police collection. Access Only spatial geometry is not included in the repository.

## Current directory inventory

Primary roster: <https://rcmp.ca/en/bc/contact/detachments>.

- 132 rows in the official directory snapshot.
- 128 rows have a linked RCMP homepage; all 128 were fetched successfully.
- 5 rows display a “see” referral: Elk Valley, Fort Nelson, Gibsons, Granisle, Vancouver International Airport.
- Elk Valley additionally has a substantive regional-detachment homepage, so it remains a regional record with a referral note; the other 4 rows are pure locality referrals.
- Rows include regional organizations, subordinate local offices and satellite offices. Neither 132 nor 128 is an autonomous police-department count.
- Directory source row snapshot: `rcmp-directory-roster.json`.
- Normalized integration input: `src/police/data/rcmp.json` (`records`, `coverage`, `interpretationNotes`).
- Source HTML pages were inspected during research; the repository retains factual records, their URLs and the review notes rather than full-page copies.

Normalized record kinds: 104 detachment directory entries; 17 regional subunits; 4 satellite offices; 3 regional detachments; 4 pure referrals.

### Coverage and missing extents

All records have source URLs and a jurisdiction summary. Every record has `exactBoundaryVerified:false`: a published list of communities is not a legal service boundary.

Eleven current RCMP homepages use only a generic tagline: Atlin, Castlegar, Hudson’s Hope, Kaslo, Lake Country, Langley, Revelstoke, Salmon Arm, Salt Spring Island, Summerland and White Rock. Each retains `homepageServiceListMissing:true`. Ten now have supplementary municipal/territorial primary sources. Atlin’s full community service list remains unverified. Several of the supplemented cases establish municipal service without establishing a full rural territory.

The current source lists can be non-exhaustive: for example, Dawson Creek’s page lists surrounding settlements without repeating Dawson Creek itself. Do not silently infer complete geography from the title. Source spellings also include older Nation names and apparent typos. Store source wording separately from any future reviewed canonical place identifiers.

Municipal/provincial roles can exist within the same RCMP detachment. A municipality contract, regional detachment, subordinate office, funding agreement, or statistical reporting unit is not necessarily a distinct police organization.

### Verified current changes and exceptions

- Ridge Meadows de-integrated into Maple Ridge and Pitt Meadows RCMP on **2026-04-01**. RCMP primary announcement: <https://rcmp.ca/en/bc/pitt-meadows/news/2026/04/4351667>. The two current pages are <https://rcmp.ca/en/bc/maple-ridge> and <https://rcmp.ca/en/bc/pitt-meadows>. Pitt Meadows identifies q̓ic̓əy̓ (Katzie) First Nation in its service list. Ridge Meadows should be a historical predecessor.
- Langley needs an administrative-review note. The Township’s May 10, 2025 statement describes de-integration and ending the shared capital/operations agreement: <https://www.tol.ca/en/news/joint-policing-agreement-terminated-rcmp-service-delivery-continues.aspx>. The City’s May 12 response distinguishes the facilities/staff agreement from provincial approval of policing de-integration: <https://www.langleycity.ca/news/city-langley-responds-termination-shared-policing-agreement>. The current RCMP directory retains one Langley entry. Represent confirmed community service, not two asserted autonomous detachments or an unchanged joint agreement.
- The Township’s 2024 report says Langley took on Barnston Island policing in 2024: <https://web-docs.tol.ca/docs/2024-annual-report-with.pdf>, printed p.25. This is a dated service change, not a boundary file.
- Nelson RCMP’s current published communities are outside the independent City of Nelson police service. Do not conflate Nelson RCMP with Nelson Police Department.
- BC E Division’s roster is not sufficient to prove all BC communities are served from a BC-based detachment. M Division (Yukon) has a documented cross-border frontline arrangement, including Lower Post. See the supplemental section below.

## RCMP district sources

The four official organizational district pages:

- Island: <https://rcmp.ca/en/bc/corporate-information/districts/island>
- Lower Mainland: <https://rcmp.ca/en/bc/corporate-information/districts/lower-mainland>
- North: <https://rcmp.ca/en/bc/corporate-information/districts/north>
- Southeast: <https://rcmp.ca/en/bc/corporate-information/districts/southeast>

District source URLs are retained with the normalized records. District associations are matched from these lists, or from an explicitly stated parent-office relationship. 131 of 132 normalized rows have verified district associations. Nelson’s current homepage and current Southeast community list do not independently establish its district; the old 2023 concordance does, but it is deliberately not promoted to a current district assertion. The default values should not be used as a polygon partition.

The “About BC RCMP” quick-facts page is last modified **2024-09-24**, despite recent search crawls, and still gives figures from before Surrey’s policing transfer. Do not use its “144 detachments” or “all but 11 communities” to validate the 2026 directory count.

## Public police boundary layer: accessible, restricted, stale

Catalogue record: <https://catalogue.data.gov.bc.ca/dataset/police-jurisdiction-boundaries>.
Catalogue UUID: `d6745d11-b323-44c0-a447-754e84c624f9`.
Primary metadata API: <https://catalogue.data.gov.bc.ca/api/3/action/package_show?id=police-jurisdiction-boundaries>.
Layer: <https://delivery.maps.gov.bc.ca/arcgis/rest/services/whse/bcgw_pub_whse_admin_boundaries/MapServer/24>.
Warehouse object: `WHSE_ADMIN_BOUNDARIES.ADM_POLICE_JRSDCTN_BNDRY_SP`.

The catalogue states **Access Only**, licence ID `22`, rather than Open Government Licence. Official DataBC terms explain that reproduction or distribution needs written permission: <https://bcgov.github.io/data-publication/pages/dps_licences.html>. Do not commit the downloaded geometry or advertise it as open licensed data. Official catalogue/service preview links remain useful.

The layer supports GeoJSON queries, is stored in BC Albers (`EPSG:3005`), and exposes `JURISDICTION_ID`, `JURISDICTION_CODE`, `JURISDICTION_LABEL`, `DISTRICT_NAME`, and `DISTRICT_TYPE`. A read-only inspection retrieved **119 features**, with 107 labelled `RCMP` and 12 labelled `Independant` (source spelling). The classification is not a current inventory:

- Surrey is still labelled RCMP.
- Ridge Meadows is still one feature.
- Queen Charlotte retains its old name.
- Two Stl’atl’imx features are labelled RCMP.
- The 12 “independent” entries include DND, and therefore are not 12 municipal departments.

The catalogue metadata and resource `last_modified` timestamps are **2026-12-05**, but no effective date for the geometry is established. These timestamps cannot be promoted to “current boundary verified.” No geometry is included in this change.

## Open 2023 statistical concordance

Dataset: <https://catalogue.data.gov.bc.ca/dataset/policing-jurisdictions-and-regions-in-bc>.
Source XLSX: <https://catalogue.data.gov.bc.ca/dataset/35ca3bca-5cb2-49fc-b83a-1e8ef4b1c6e4/resource/2ca9f344-1cab-43ee-af7d-390362b00b19/download/policing-jurisdictions-and-regions-in-bc-2023.xlsx>.

This dataset is licensed **Open Government Licence – British Columbia**. It has **200 rows**: 11 municipal police department reporting jurisdictions, 67 RCMP municipal, 120 RCMP provincial, 1 policing model in transition (Surrey), and 1 First Nations self-administered (Stl’atl’imx). These are **2023 reporting units**, not 200 current police departments. The source metadata was modified 2024-11-12; the federal portal’s 2026 syndication date does not change the data vintage.

The dated concordance is linked for future historical research; it is not used as a current inventory and is not duplicated in this change.

## M Division / northern BC exception

Primary federal report: <https://rcaanc-cirnac.gc.ca/eng/1769702884123/1769702903464>, section “Royal Canadian Mounted Police, M Division.” The page is modified **2026-10-08**, but its reporting period is **2017–2022**. It documents an E Division/M Division arrangement under which Yukon-based detachments deliver frontline policing to northern BC areas difficult to serve from BC North District or Atlin. It gives the community of Daylu Dene Council in **Lower Post, BC**, as an example.

BC Hansard, **2023-05-02**, independently discusses Lower Post working with Yukon M Division: <https://api.lims.leg.bc.ca/hdms/file/Debates/42nd4th/20230502am-Hansard-n319.html>. The minister initially says “H division”; the next member explicitly identifies M Division as Yukon. Use the explicit federal report, not the transcript slip.

Watson Lake’s involvement in Lower Post is documented by the constituency MLA in the Yukon Legislative Assembly in fall 2023: <https://yukonassembly.ca/sites/default/files/2024-01/Fall%202023%20Hansard%20Volume%2010.pdf>, PDF p.162. This supports a **documented Watson Lake relationship**, not a newly verified 2026 legal boundary. A 2024 newspaper also reports Watson Lake responding in Lower Post, but is not needed as the sole authority.

The current RCMP Yukon detachment directory identifies Watson Lake and Teslin: <https://rcmp.ca/en/yukon/detachments>. No current primary service-area description establishing Teslin’s specific BC jurisdiction was found. Do not map Teslin to a BC polygon on the strength of isolated historic incidents or its proximity to the border.

The BC RCMP organization record carries this dated northern-service caveat and its federal and legislative sources. It does not create an extra independent police department or inflate the 132-row directory count.

## Reproducibility and validation

The checked directory row snapshot is committed beside this audit. The reviewed factual source inputs are under `src/police/data/`; all source URLs are preserved there. Revisit those pages when refreshing the inventory, keep dates and uncertainty on the fields they describe, and regenerate the normalized exports with `node scripts/export-police-directory.mjs`.

Validated: 132 unique directory record IDs; 128 linked source homepages retrieved; all records have summaries and source URLs; 11 homepage-gap flags; four pure referrals have known destination IDs; all exact geometry-verification flags remain false. Parent organizations absent from the directory remain named relationships, without dangling internal record links.
