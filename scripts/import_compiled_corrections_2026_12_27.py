#!/usr/bin/env python3
"""Replace five wrong compiled employer-years with the employers' own filings.

Reads the Legislative Library of B.C. copies of six Financial Information Act filings (one PDF per
bitstream, named <bitstream>.pdf), extracts the named employee schedules, reconciles them to the
printed totals, compares each compiled group with the schedule it really came from, and writes
research/salaries/compiled-corrections-2026-12-27. Needs PyMuPDF; run with python3 -I.

  python3 -I scripts/import_compiled_corrections_2026_12_27.py PDF_DIR [--second-reader BINARY] [--check]

--second-reader is scripts/pdfkit_page_text.swift compiled (macOS); it renews second-reader.json.
"""
import argparse
import gzip
import json
import re
import subprocess
from collections import Counter
from hashlib import sha256
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
RESEARCH = ROOT / "research/salaries"
NAME = "compiled-corrections-2026-12-27"
OUT = RESEARCH / NAME
REVIEWED = "2026-12-27"
COMPILED = "pssdb-2026-10-22"
FILES = "https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/{}/content"
ITEMS = "https://digitalcollections.llbc.leg.bc.ca/handle/123456789/{}"
AMOUNT = re.compile(r"\d{1,3}(?:,\d{3})*")

# columns: left edges of name, position, remuneration and expenses; `ignore` is a span of other columns.
FILINGS = {
    "columbia-basin-trust-2020-21": dict(
        slug="columbia-basin-trust", employer="Columbia Basin Trust", sector="Crown corporations", year="2020/21",
        bitstream="e5876074-d8ec-48ff-89b1-dd8a550bf047", item=302094, pages=(50, 50), bytes=1580067,
        sha256="74aff6e170ec45c68542265af2ff48b81fe5bb53013168b0cd824b01f5e14545",
        columns=dict(name=(50, 235), pay=(395, 474), expenses=(474, 560)), comparison=">",
        approval=dict(page=5, date="2021-07-23"),
        controls=dict(remuneration=4853605, expenses=62823), basis="Printed total for employees over $75,000",
        notes=["Remuneration is the schedule’s Total Remuneration column: salaries (which include taxable benefits) plus the allowance paid in lieu of benefits. The $75,000 threshold applies to that column.",
               "The filing prints a separate $4,613,120 total for the salaries column alone; the two are not interchangeable."]),
    "columbia-power-2019-20": dict(
        slug="columbia-power", employer="Columbia Power Corporation", sector="Crown corporations", year="2019/20",
        bitstream="a729d1db-1d19-4e97-b153-a4b8c7c00a5c", item=296840, pages=(51, 51), bytes=686366,
        sha256="23496093a739ed0deb63e0b0c27068fc83ae1aae74cfd5de90f94124743b40fe",
        columns=dict(name=(60, 290), pay=(394, 474), expenses=(486, 545)), comparison=">", after=r"EMPLOYEES REMUNERATION",
        approval=dict(page=5, date="2020-07-15"),
        controls=dict(remuneration=943948, expenses=3648), basis="Printed total for employees over $75,000",
        warning="Columbia Power staff moved to Columbia Basin Trust on January 1, 2020, so most amounts cover part of the fiscal year. The chief executive’s total compensation is disclosed by both corporations and must not be added together.",
        notes=["The filing says Columbia Power staff were employed directly by Columbia Basin Trust from January 1, 2020.",
               "The chief executive served both corporations. The filing says each paid half and both disclose the total."]),
    "innovate-bc-2023-24": dict(
        slug="innovate-bc", employer="Innovate BC", sector="Crown corporations", year="2023/24",
        bitstream="085c92cc-7f99-43bc-8a65-6b2e4c020669", item=227055, pages=(28, 28), bytes=630373,
        sha256="e061c1f1b4ec3c4abd04e4122dcd57d6c8a448b4c8fdf33681a187d2d9a845b2",
        columns=dict(name=(60, 440), pay=(440, 515), expenses=(515, 565)), comparison=">", after=r"2\. Other Employees",
        approval=dict(page=4, date="2024-09-18"),
        controls=dict(remuneration=1635999, expenses=100637), basis="Printed total for employees with remuneration greater than $75,000",
        notes=["Names are printed given name first and are kept as published."]),
    "royal-roads-university-2020-21": dict(
        slug="royal-roads-university", employer="Royal Roads University", sector="Universities and colleges", year="2020/21",
        bitstream="c904935a-b915-4f21-b671-3e42a043cf16", item=239589, pages=(34, 38), bytes=1022728,
        sha256="37480b3e9b950c1158f34120193b23ed301dbe8c7cdf9632b7c5b37efcb3eb06",
        columns=dict(name=(70, 190), position=(190, 425), pay=(425, 500), expenses=(500, 560)), comparison=">=", after=r"Employees Position",
        approval=dict(page=9, date=None),
        controls=dict(remuneration=40934865 - 17395895, expenses=476254 - 214101),
        basis="Printed total for all employees (40,934,865 and 476,254) minus the printed total for employees earning less than $75,000 (17,395,895 and 214,101); the schedule prints no separate total for the named employees",
        notes=["Board members are listed separately with no remuneration or expenses and are not imported."]),
    "camosun-college-2023-24": dict(
        slug="camosun-college", employer="Camosun College", sector="Universities and colleges", year="2023/24",
        bitstream="e49632aa-8a5d-46c2-a30f-8a2b127a9e3c", item=238899, pages=(41, 53), bytes=838114,
        sha256="b349d2446bba88c6a646ce9f07cfedffba7172d80d8b18697b996a6c31b46895",
        columns=dict(name=(100, 360), pay=(360, 440), expenses=(440, 560)), comparison=">", after=r"Employee Name",
        approval=dict(page=34, date="2024-09-23"), complete=False,
        controls=dict(remuneration=64382428, expenses=1445305), basis="Printed total over $75,000",
        warning="This employee schedule excludes employees who are board members and amounts paid under severance agreements. Board remuneration is a separate disclosure.",
        notes=["The schedule prints one employee with $0 remuneration and $506 in expenses; the row is kept as printed. An earlier extraction, held in continuation-education/held, skipped it, which was the whole of its $506 expenses difference."]),
}
# Read only to show where the compiled rows labelled 2023/24 came from; not imported.
INNOVATE_2022_23 = dict(
    slug="innovate-bc", bitstream="8712e491-16c4-4740-992a-622adff09f1b", item=227051, pages=(28, 29),
    sha256="a3df028fe0d70d4801f0b7a638b5ef347abb90fc266b62d5e3e048f6e03890a0", columns=dict(name=(60, 440), pay=(440, 515), expenses=(515, 565)), after=r"2\. Other Employees",
    controls=dict(remuneration=1414046, expenses=143070))
NIL = dict(
    id="columbia-power-2020-21-no-employees", employerSlug="columbia-power", employerName="Columbia Power Corporation",
    sector="Crown corporations", year="2020/21", slug="2020-21",
    title="Columbia Power Corporation Statement of Financial Information 2020/21: no employees",
    bitstream="6e6e390b-e749-4d2f-9ce5-ad1c1cf5fe96", item=296834, page=46, bytes=2632505,
    sha256="277311e6f765ce77552e2fd88c3ae5963d5253dbba77058c9eda5178ae0c7b20")


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def digest(value):
    return sha256(value if isinstance(value, bytes) else value.encode()).hexdigest()


def number(text):
    return int(text.replace(",", ""))


def lines(page):
    """Words grouped on a shared baseline, top to bottom."""
    groups = []
    for word in sorted(page.get_text("words"), key=lambda w: (w[3], w[0])):
        if groups and word[3] - groups[-1][0][3] < 2.5:
            groups[-1].append(word)
        else:
            groups.append([word])
    return [sorted(group, key=lambda w: w[0]) for group in groups]


def open_pdf(folder, filing):
    path = folder / f"{filing['bitstream']}.pdf"
    require(digest(path.read_bytes()) == filing["sha256"], f"{path.name}: not the reviewed PDF")
    return path


def extract(path, filing):
    """[slug, name, position, remuneration, expenses, page] for every named employee, in printed order."""
    rows, totals = [], []
    started = "after" not in filing
    with pymupdf.open(path) as doc:
        for page in range(filing["pages"][0], filing["pages"][1] + 1):
            for line in lines(doc[page - 1]):
                if not started:
                    started = bool(re.match(filing["after"], " ".join(w[4] for w in line)))
                    continue
                cell = {key: " ".join(w[4] for w in line if low <= w[0] < high and w[4] != "$")
                        for key, (low, high) in filing["columns"].items()}
                if not AMOUNT.fullmatch(cell["pay"]):
                    continue
                require(cell["expenses"] in ("", "-") or AMOUNT.fullmatch(cell["expenses"]), f"page {page}: unreadable expenses")
                values = [number(cell["pay"]), number(cell["expenses"]) if AMOUNT.fullmatch(cell["expenses"]) else None]
                # The named rows end at the first printed total; everything after is a summary.
                if re.match(r"total\b|employees earning less", cell["name"], re.I):
                    totals.append(values)
                    return rows, totals
                require(cell["name"] and ("position" not in cell or cell["position"]), f"page {page}: incomplete row")
                rows.append([filing["slug"], cell["name"], cell.get("position"), *values, page])
    raise SystemExit("No printed total closes the schedule")


def second_reader(binary, path, filing, rows):
    """Every name, title and amount must also be in PDFKit's text; count the rows it keeps on one line."""
    first, last = filing["pages"]
    pages = subprocess.run([binary, str(path), str(first), str(last)], check=True, capture_output=True, text=True).stdout.split("\f")
    intact = 0
    for page in range(first, last + 1):
        text = pages[page - first].replace("$", " ")
        words = Counter(text.split())
        printed = Counter(" ".join(line.split()) for line in text.splitlines())
        for _, name, position, pay, expenses, at in rows:
            if at != page:
                continue
            for word in f"{name} {position or ''} {pay:,} {'' if expenses is None else f'{expenses:,}'}".split():
                words[word] -= 1
                require(words[word] >= 0, f"page {page}: the second reader has no matching {word!r}")
            whole = " ".join(f"{name} {position or ''} {pay:,}".split())
            tail = ("", " -") if expenses is None else (f" {expenses:,}",)
            match = next((whole + end for end in tail if printed[whole + end] > 0), None)
            if match:
                printed[match] -= 1
                intact += 1
    return dict(rows=len(rows), everyNameTitleAndAmountPresent=True, rowsReadAsOneIdenticalLine=intact)


def compiled_groups():
    manifest = json.loads((RESEARCH / "baseline-manifest.json").read_text())
    packed = (RESEARCH / manifest["file"]).read_bytes()
    require(digest(packed) == manifest["sha256"], "The compiled snapshot changed")
    snapshot = json.loads(gzip.decompress(packed))
    published = json.loads((RESEARCH / "compiled-retention-decisions.json").read_text())["publishedCompiledBaseline"]
    packed = (RESEARCH / published["file"]).read_bytes()
    require(digest(packed) == published["sha256"], "The published compiled baseline changed")
    pins = {(g["employerSlug"], g["year"], g["sourceId"]): g for g in json.loads(gzip.decompress(packed))["groups"]}
    rows = {e["slug"]: [(snapshot["years"][r[4]], r[:4]) for r in e["rows"]] for e in snapshot["employers"]}
    return lambda slug, year: ([r for y, r in rows[slug] if y == year], pins[slug, year, COMPILED])


def accepted(collection, source_id):
    folder = RESEARCH / collection
    source = next(s for s in json.loads((folder / "sources.json").read_text())["sources"] if s["id"] == source_id)
    packed = (folder / source["file"]).read_bytes()
    require(digest(packed) == source["dataSha256"], f"{source_id}: accepted rows changed")
    data = json.loads(gzip.decompress(packed))
    return source, (data if isinstance(data, list) else data["rows"])


letters = lambda text: "".join(c for c in (text or "").lower() if c.isalnum())


def shared(left, right, key):
    return sum((Counter(map(key, left)) & Counter(map(key, right))).values())


def compare(compiled, official):
    """Counts only. Official rows are [slug, name, position, pay, expenses, page]."""
    other = [r[1:5] for r in official]
    return dict(compiledRows=len(compiled), scheduleRows=len(other),
                sameNamePayAndExpenses=shared(compiled, other, lambda r: (letters(r[0]), r[2], r[3] or 0)),
                sameNameAndPay=shared(compiled, other, lambda r: (letters(r[0]), r[2])),
                samePay=shared(compiled, other, lambda r: r[2]))


def pack(rows):
    raw = compact(rows).encode()
    packed = bytearray(gzip.compress(raw, compresslevel=9, mtime=0))
    packed[9] = 255  # no platform in the header, so every machine writes the same bytes
    return raw, bytes(packed)


def source_entry(key, filing, rows, raw, packed):
    start = filing["year"][:4]
    url = FILES.format(filing["bitstream"])
    sums = dict(remuneration=sum(r[3] for r in rows), expenses=sum(r[4] or 0 for r in rows))
    residual = {field: sums[field] - filing["controls"][field] for field in sums}
    complete = filing.get("complete", True)
    warning = [filing["warning"]] if "warning" in filing else []
    if any(residual.values()):
        warning.append("Published employee cells differ from the printed control by {:+,} CAD remuneration and {:+,} CAD expenses. The rows are whole dollars as published.".format(*residual.values()))
    return dict(
        id=f"{key}-employees", employerSlug=filing["slug"], employerName=filing["employer"], sector=filing["sector"],
        year=filing["year"], slug=filing["year"].replace("/", "-"), periodType="fiscal",
        periodStart=f"{start}-04-01", periodEnd=f"{int(start) + 1}-03-31",
        title=f"{filing['employer']} Statement of Financial Information {filing['year']}: employee remuneration and expenses",
        sourceUrl=url, sourceIndexUrl=ITEMS.format(filing["item"]), sha256=filing["sha256"], pdfBytes=filing["bytes"],
        file=f"{key}-employees.json.gzip", dataSha256=digest(packed), normalizedSha256=digest(raw),
        category="employee-remuneration", scope="employee-remuneration",
        scopeDescription="Published named employee schedule" + ("" if complete else ", excluding board-member employees and severance"),
        currency="CAD", amountUnit="dollars", amountPrecision="whole-dollars",
        nameDisclosure="published-name-as-disclosed",
        positionDisclosure="as-published" if "position" in filing["columns"] else "not-published",
        threshold=75000, thresholdComparison=filing["comparison"],
        rowCount=len(rows), totalRemuneration=sums["remuneration"], totalExpenses=sums["expenses"],
        pages=list(range(filing["pages"][0], filing["pages"][1] + 1)), status="verified", sourceKind="official-pdf",
        verifiedOn=REVIEWED, completeEmployeeSchedule=complete,
        **({"publicWarning": " ".join(warning)} if warning else {}),
        notes=["Remuneration and expenses as published in whole dollars; not base salary or a staff roster. Printed dashes and blanks are unknown expenses, not zero.",
               *filing["notes"], "Board, supplier, below-threshold and reconciliation lines are not imported."],
        validation=dict(
            originalFingerprintVerified=True, completeEmployeeSchedule=complete,
            independentReaders=["PyMuPDF positioned words", "macOS PDFKit page text"], secondReaderFile="second-reader.json",
            rowCountsByPdfPage={str(p): n for p, n in sorted(Counter(r[5] for r in rows).items())},
            printedControls=[dict(field=f, rowSum=sums[f], printedControl=filing["controls"][f], residual=residual[f], basis=filing["basis"]) for f in sums],
            nullExpenseRows=sum(r[4] is None for r in rows), zeroRemunerationRows=sum(r[3] == 0 for r in rows),
            approvalEvidence=dict(status="Signed approval page in the archived copy", sourceUrl=f"{url}#page={filing['approval']['page']}",
                                  signatoryDate=filing["approval"]["date"])))


def nil_entry(path):
    with pymupdf.open(path) as doc:
        text = " ".join(doc[NIL["page"] - 1].get_text(sort=True).split())
    require(re.search(r"FOR THE FISCAL YEAR ENDED MARCH 31, 2021", text) and re.search(r"TOTAL EMPLOYEES \$ - \$ -", text)
            and "all former Columbia Power staff are now employed directly by the Trust" in text, "The nil employee schedule changed")
    url = FILES.format(NIL["bitstream"])
    return dict({k: NIL[k] for k in ("id", "employerSlug", "employerName", "sector", "year", "slug", "title")},
                sourceUrl=url, sourceIndexUrl=ITEMS.format(NIL["item"]), sha256=NIL["sha256"], pdfBytes=NIL["bytes"],
                periodType="fiscal", periodStart="2020-04-01", periodEnd="2021-03-31",
                category="employee-remuneration", scope="aggregate-only-employee-schedule", threshold=75000, thresholdComparison=">",
                currency="CAD", amountUnit="dollars", amountPrecision="whole-dollars",
                rowCount=0, totalRemuneration=0, totalExpenses=0, pages=[NIL["page"]], verifiedOn=REVIEWED, status="verified-aggregate-only",
                notes=["Columbia Power reported no employees for 2020/21: its employee schedule totals nil. The filing says all former Columbia Power staff were employed directly by Columbia Basin Trust from January 1, 2020, and that the Trust paid all remuneration, employee expenses and payroll expenses.",
                       "Directors’ fees of $57,792 appear in a separate board schedule and are not employee pay."],
                validation=dict(originalFingerprintVerified=True, explicitNilEmployeeScheduleVerified=True, visuallyReviewedPhysicalPages=[NIL["page"]],
                                sourceControls=dict(totalEmployeeRemuneration=0, totalEmployeeExpenses=0), namedRemunerationSum=0, namedExpensesSum=0,
                                approvalEvidence=dict(status="Signed approval page in the archived copy", sourceUrl=f"{url}#page=5", signatoryDate="2021-07-21")))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("pdfs", type=Path)
    parser.add_argument("--second-reader")
    parser.add_argument("--check", action="store_true", help="compare with the saved package instead of writing it")
    args = parser.parse_args()
    outputs, sources, extracted, readings = {}, {}, {}, {}
    for key, filing in FILINGS.items():
        path = open_pdf(args.pdfs, filing)
        rows, totals = extract(path, filing)
        # Columbia Basin Trust's, Columbia Power's, Innovate BC's and Camosun's named totals close the schedule.
        if filing["slug"] == "royal-roads-university":
            with pymupdf.open(path) as doc:
                closing = " ".join(doc[filing["pages"][1] - 1].get_text(sort=True).split())
            require("Employees Earning Less Than $75,000 17,395,895 214,101 40,934,865 476,254" in closing, f"{key}: the printed totals changed")
        else:
            require(totals == [list(filing["controls"].values())], f"{key}: the printed total changed")
        raw, packed = pack(rows)
        entry = source_entry(key, filing, rows, raw, packed)
        for control in entry["validation"]["printedControls"]:
            # Each printed row is rounded to a dollar, so n rows drift from a total rounded once with a
            # standard deviation of sqrt(n / 12). Three of those is far below any one person's pay.
            require(abs(control["residual"]) <= 3 * (len(rows) / 12) ** 0.5, f"{key}: {control['field']} does not reconcile ({control['residual']})")
        outputs[entry["file"]], sources[key], extracted[key] = packed, entry, rows
        if args.second_reader:
            readings[entry["id"]] = second_reader(args.second_reader, path, filing, rows)
        print(f"{key}: {len(rows)} rows, {entry['totalRemuneration']:,} and {entry['totalExpenses']:,}, "
              f"residuals {[c['residual'] for c in entry['validation']['printedControls']]}")
    nil = nil_entry(open_pdf(args.pdfs, NIL))
    if readings:
        outputs["second-reader.json"] = (json.dumps(dict(reader="scripts/pdfkit_page_text.swift", sources=readings), indent=2) + "\n").encode()

    group = compiled_groups()
    clbc_source, clbc = accepted("follow-through-clbc", "additional-source-clbc-2020-21-employees")
    rru_source, rru = accepted("follow-through-rru", "rru-sofi-2021-22-employees")
    cam_source, cam = accepted("continuation-education", "camosun-sofi-2022-23-employees")
    museum_source, museum = accepted("continuation-crowns", "continuation-crowns-royal-bc-museum-2022-23")
    _, museum_own = accepted("continuation-crowns", "continuation-crowns-royal-bc-museum-2023-24")
    # The museum prints cents and the compilation whole dollars.
    dollars = lambda rows: [[*r[:3], round(r[3]), None if r[4] is None else round(r[4]), *r[5:]] for r in rows]
    innovate, totals = extract(open_pdf(args.pdfs, INNOVATE_2022_23), INNOVATE_2022_23)
    require(totals == [list(INNOVATE_2022_23["controls"].values())] == [[sum(r[3] for r in innovate), sum(r[4] or 0 for r in innovate)]],
            "Innovate BC 2022/23: rows do not equal the printed totals")
    ran = {}
    ran["columbia-basin-trust"] = dict(year="2020/21", rowsBelongTo=dict(employer="community-living-bc", year="2020/21", sourceId=clbc_source["id"]),
                                      match=compare(group("columbia-basin-trust", "2020/21")[0], clbc),
                                      againstOwnFiling=compare(group("columbia-basin-trust", "2020/21")[0], extracted["columbia-basin-trust-2020-21"]))
    ran["columbia-power"] = dict(year="2020/21", rowsBelongTo=dict(employer="columbia-power", year="2019/20", sourceId="columbia-power-2019-20-employees"),
                                match=compare(group("columbia-power", "2020/21")[0], extracted["columbia-power-2019-20"]),
                                againstOwnFiling="The 2020/21 filing reports no employees.")
    ran["royal-roads-university"] = dict(year="2020/21", rowsBelongTo=dict(employer="royal-roads-university", year="2021/22", sourceId=rru_source["id"]),
                                        match=compare(group("royal-roads-university", "2020/21")[0], rru),
                                        againstOwnFiling=compare(group("royal-roads-university", "2020/21")[0], extracted["royal-roads-university-2020-21"]))
    ran["camosun-college"] = dict(year="2023/24", rowsBelongTo=dict(employer="camosun-college", year="2022/23", sourceId=cam_source["id"]),
                                 match=compare(group("camosun-college", "2023/24")[0], cam),
                                 againstOwnFiling=compare(group("camosun-college", "2023/24")[0], extracted["camosun-college-2023-24"]))
    ran["innovate-bc"] = dict(year="2023/24", rowsBelongTo=dict(employer="innovate-bc", year="2022/23", imported=False,
                                                              sourceUrl=FILES.format(INNOVATE_2022_23["bitstream"]), sourceIndexUrl=ITEMS.format(INNOVATE_2022_23["item"]),
                                                              sha256=INNOVATE_2022_23["sha256"], pages=list(INNOVATE_2022_23["pages"])),
                             match=compare(group("innovate-bc", "2023/24")[0], innovate),
                             againstOwnFiling=compare(group("innovate-bc", "2023/24")[0], extracted["innovate-bc-2023-24"]))
    ran["royal-bc-museum"] = dict(year="2023/24", rowsBelongTo=dict(employer="royal-bc-museum", year="2022/23", sourceId=museum_source["id"]),
                                 comparedIn="whole dollars",
                                 match=compare(group("royal-bc-museum", "2023/24")[0], dollars(museum)),
                                 againstOwnFiling=compare(group("royal-bc-museum", "2023/24")[0], dollars(museum_own)))
    for slug in ("columbia-basin-trust", "columbia-power", "camosun-college", "innovate-bc"):
        match = ran[slug]["match"]
        require(match["compiledRows"] == match["scheduleRows"] == match["sameNamePayAndExpenses"], f"{slug}: compiled rows are not that schedule")

    reasons = {
        "columbia-basin-trust": "All 306 compiled rows are Community Living BC’s 2020/21 employee schedule, matching its official filing on every name, amount and expense. None is Columbia Basin Trust’s: its own filing names 44 employees.",
        "columbia-power": "All 8 compiled rows are Columbia Power’s 2019/20 schedule, matching on every name, amount and expense. Its 2020/21 filing reports no employees.",
        "royal-roads-university": "The 223 compiled rows are a misread copy of the university’s 223-row 2021/22 schedule: 218 pay amounts are identical and the other five differ by one misread digit. None of the 223 name and pay pairs is in the 2020/21 filing.",
        "camosun-college": "All 515 compiled rows repeat the college’s 2022/23 schedule, matching on every name, amount and expense. The 2023/24 filing lists 594 employees.",
        "innovate-bc": "All 12 compiled rows are Innovate BC’s 2022/23 schedule, matching its filing on every name, amount and expense. None is in the 2023/24 filing.",
        "royal-bc-museum": "The 33 compiled rows are the museum’s 33-row 2022/23 schedule in whole dollars. None of the 33 name and pay pairs is in the 2023/24 filing, which names 55 employees and was already published.",
    }
    evidence = f"{NAME}/comparison.json"
    replacements, retired = [], []
    targets = {"columbia-basin-trust": ("2020/21", sources["columbia-basin-trust-2020-21"], "wrong-employer"),
               "columbia-power": ("2019/20", sources["columbia-power-2019-20"], "wrong-reporting-year"),
               "royal-roads-university": ("2021/22", rru_source, "wrong-reporting-year"),
               "royal-bc-museum": ("2022/23", museum_source, "wrong-reporting-year")}
    for slug, reason in reasons.items():
        year = ran[slug]["year"]
        rows, pin = group(slug, year)
        require(len(rows) == pin["rows"], f"{slug}: published compiled count changed")
        selected = digest(compact(rows))
        retired.append(dict(employerSlug=slug, year=year, sourceId=COMPILED, rows=len(rows), rowMultisetSha256=pin["rowMultisetSha256"],
                            selectedRowsSha256=selected, reason=reason, evidence=evidence))
        if slug in targets:
            to, source, kind = targets[slug]
            replacements.append(dict(employerSlug=slug, compiledYear=year, replacementYear=to, sourceIds=[source["id"]],
                                     sourceSha256={source["id"]: source["sha256"]}, sourceDataSha256={source["id"]: source["dataSha256"]},
                                     retainPositions=[], expectedRows=len(rows), expectedRetainedRows=0, selectedRowsSha256=selected,
                                     kind=kind, reason=reason, evidence=evidence))
    manifest = dict(version=1, rowSchema=["employerSlug", "name", "position", "remuneration", "expenses", "pdfPage"],
                    coverageNotes=["Official schedules replacing six compiled groups that carried another employer’s or another year’s pay."],
                    sources=list(sources.values()), aggregateOnlySources=[nil], compiledReplacements=replacements, retiredPublishedCompiledGroups=retired)
    pretty = lambda value: (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()
    outputs["sources.json"] = pretty(manifest)
    outputs["comparison.json"] = pretty(dict(
        method="Multiset comparison of each compiled group with the filings. Names are compared on letters and digits only; a compiled zero and a printed dash both count as no expenses. Counts only.",
        compiledSnapshot=COMPILED, groups=ran))
    OUT.mkdir(parents=True, exist_ok=True)
    for name, content in outputs.items():
        if args.check:
            require((OUT / name).read_bytes() == content, f"{name} differs from the saved package")
        else:
            (OUT / name).write_bytes(content)
    print("package reproduces" if args.check else f"wrote {len(outputs)} files")


if __name__ == "__main__":
    main()
