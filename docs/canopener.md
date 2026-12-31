# Following a federal grant from CanOpener to PofBC

Start with one question. **Did Ottawa disclose $120 million or $240 million for B.C.’s flood recovery program?**

The [federal disclosure](https://search.open.canada.ca/grants/record/aafc-aac%2C235-2021-2022-Q4-00107%2Ccurrent) gives an **agreement value of $120 million**. It covers 31 March 2022 to 31 March 2025. The amount actually paid would need a payment record. Here is how to check it yourself and see why a search can return twice that amount.

## Try it in CanOpener

[CanOpener](https://github.com/ShreddyBear/CanOpener) brings Canadian federal public records into a searchable database on your computer. The steps below use the [31 December 2026 release](https://github.com/shreddybear/CanOpener/releases/tag/data-2026-12-31).

1. Open **Sources → Data setup**. Choose **Local · Prebuilt** for **Proactive Disclosure — Grants and Contributions** and click **Start**. You can leave the other sources uninstalled. The grant download is about 393 MB and expands to about 1.35 GB before the working database.
2. In **Search**, clear **auto-live** for a local search. With auto-live enabled, a keyword or entity can also go to selected official portals with no local data. The **Sources** picker can abbreviate the name to **Proactive Disclosure**. Select the grant source and check that the button reads **Sources: grants**.
3. Paste `235-2021-2022-Q4-00107` into **Reference no.** and press **Search**. Check both the department and full reference because this field also accepts partial matches.
4. Open each result. The two records have the same department, reference, start date and reported value. One holds the original filing and one holds amendments 1 through 3. The search adds the two matching records and displays **$240 million**. The [four federal rows](https://open.canada.ca/data/api/3/action/datastore_search?resource_id=1d15a62f-5656-49ad-8c88-f40ce689d831&filters=%7B%22ref_number%22%3A%22235-2021-2022-Q4-00107%22%7D) show a change of recipient business number between the original filing and the three amendments.
5. Open the [federal amendment history](https://search.open.canada.ca/grants/record/aafc-aac%2C235-2021-2022-Q4-00107%2Ccurrent?amendments). Amendment 3 extended the end date from 30 June 2024 to 31 March 2025. The reported value stayed at $120 million.

For a wider search, clear the reference. Try **Keyword** `Flood Recovery Program for Food Security` and **Entity** `Province of British Columbia`. Keyword searches the title and the extra fields. Entity searches people and organizations the connector extracted. Spelling variants and merged names can broaden results. Always check the role, source and full reference before attributing a record to someone.

### Run the same example from source

These commands use a Python 3.12 virtual environment on macOS or Linux. The commit pins the code and its release manifest.

```sh
git clone https://github.com/ShreddyBear/CanOpener.git
cd CanOpener
git checkout c65e7df3209ee975df3c84a6bf990f4f6064f827
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements/requirements.txt
python app.py --server --host 127.0.0.1
```

Open [the local app](http://127.0.0.1:8321/) and install the grant source as above. The explicit host limits access to this computer. Stop the app before using the same database from the command line. DuckDB permits a single writer.

```sh
python canopy.py sources
python canopy.py search 'Flood Recovery Program for Food Security' \
  --entity 'Province of British Columbia' --source grants --limit 4
```

This example yielded two records and `240000000.00` in the pinned release. The CLI prints a total for the matches even if the display limit is smaller.

## Follow the record in PofBC

Choose **Federal Grants → Flood recovery**. The directory shows one result for the department and reference. **Reported versions** keeps the four filings together. **Data source and record IDs** identifies both CanOpener rows. **Copy citation** includes the capture date and a link to the government page. **Download JSON** preserves the full version table in cents.

To find more examples, return to the directory. Open **More filters → Sources** and select **Multiple CanOpener records**. This finds 641 references. Of these, 568 have two CanOpener records and 73 have three or more. Those counts describe how records are grouped. They cannot tell you whether anyone received a duplicate payment. The **Two federal publishers** option shows 297 filings that appeared under two departments.

Try these two searches.

- Choose **UBC**, open **Matched names** and check the spellings. Select **Start year** or a bar in the chart. The chart counts references by agreement start year, even when the agreement lasts for years. **Download CSV** exports all matching references, including those below **Show more**.
- Search for `2324-HQ-000049` and choose **Health Canada**. Three references share this agreement number. Open one and follow the link to the others. Adding their reported values could overstate the funding.

A link to Salaries or First Nations follows a published name. It gives a route to another source. It cannot establish a recipient’s identity, trace money to employees or prove that the project took place in B.C.

## Read the CanOpener code

| Question | Where to look in the reviewed revision |
| --- | --- |
| What is available to download? | [The release manifest](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/pieces.json) lists 24 downloadable sources, 12,528,488 records and 33,519,077 mentions. Use this dated inventory when the README gives different figures. |
| How does data get in? | [Prebuilt downloads](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/pieces.py) check the compressed file before import. [Official setup](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/setup.py) downloads source files. [Live search](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/live.py) queries supported portals on demand. |
| Why do the two grant records exist? | [The grant connector](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/connectors/grants.py#L63-L119) groups by reference, agreement number and recipient key. The key uses a business number when available and otherwise uses the legal name. In this case the reference and agreement number stayed the same, while the business number changed. Each group kept its own latest value. |
| How does it search? | [The DuckDB schema](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/schema.sql) separates a record from its mentions. [The search code](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/core/search.py) builds filters, counts matches and sums record amounts. A record can have several mentions. |
| What reaches the screen? | [The local Flask service](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/app/server.py#L571-L617) serves search and record details. [The browser client](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/app/static/app.js#L369-L447) adds live results when enabled. [Known issues](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/KNOWN_ISSUES.md) describes coverage and verification by source. |

## Other B.C. leads

These counts come from two other files verified against the release checksums. Both sit outside the grant directory.

**CanadaBuys contract history** is a good next candidate. The `contracts` file contains 15,656 distinct references with a supplier province of `British Columbia` (15,628), `BC` (16) or `Colombie-Britannique` (12). Of these, 11,733 have multiple supplier mentions, which can include a legal and standardized name. Count once per reference. Distinguish the supplier address from the place of delivery, and the contract total from an amendment amount. The separate `contracts_pd` file can overlap with CanadaBuys.

**Federal election results** need a correction first. The `elections_results` file contains 850 B.C. rows across 2015, 2019 and 2021. Those are 724 candidate entries and 126 district summaries. The [connector](https://github.com/ShreddyBear/CanOpener/blob/c65e7df3209ee975df3c84a6bf990f4f6064f827/connectors/elections_results.py#L12) assigns 2 October 2015 to the 42nd general election. [Elections Canada](https://www.elections.ca/content.aspx?section=ele&dir=pas/42ge&document=index&lang=e) gives 19 October 2015. That affects 263 B.C. rows in this release. Keep federal contests distinct from PofBC’s provincial party histories.

See [how the grant directory was built and checked](../research/grants/README.md) for the exact inclusion rule, known gaps and refresh commands.
