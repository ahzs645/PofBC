#!/usr/bin/env python3
"""Rebuild the two verified SD39 remuneration schedules from issuer PDF bytes."""
import argparse
from collections import Counter
import gzip
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess

import fitz

SOURCE = "https://media.vsb.bc.ca/media/Default/medialib/2025-2026-statement-of-financial-information.7838be94596.pdf"
SOURCE_SHA = "a1832739aca5c40344160fee659c8449fbc3662305e3612d420f160f4fddbe47"
SLUG = "vancouver-school-district"
CONTROLS = {"trustees": (11, 341507, 14322), "employees": (3374, 364455412, 1050007)}
INT = r"(?:\d{1,3}(?:,\d{3})+|\d+)"
EXP = rf"(?:{INT}|\({INT}\)|-{INT}|[-–])"
ROW = re.compile(rf"^\s*(\S.*?)\s{{2,}}(\S.*?)\s{{2,}}(\S.*?)\s{{2,}}(?:\$\s*)?({INT})\s{{2,}}(?:\$\s*)?({EXP})\s*$")


def norm(s):
    return " ".join(s.split())


def amount(s):
    if s in {"-", "–"}:
        return None
    return int(s.replace(",", "").replace("(", "-").replace(")", ""))


def key_fields(page, lastname, firstname, position, pay, expenses):
    if lastname.startswith(("Total for employees", "Total remuneration and")):
        return None
    cohort = "trustees" if position.lower() in {"trustee", "student trustee"} else "employees"
    if cohort == "employees" and amount(pay) <= 75000:
        return None
    return (page, cohort, norm(lastname), norm(firstname), norm(position), pay, expenses)


def poppler(path):
    text = subprocess.check_output(["pdftotext", "-layout", "-f", "55", "-l", "109", str(path), "-"], text=True)
    records = []
    for page, content in enumerate(text.split("\f"), 55):
        for line in content.splitlines():
            m = ROW.fullmatch(line)
            if not m and page == 88:
                # One long first name collapses the layout reader's gap before Position.
                m = re.fullmatch(rf"^\s*(\S+)\s{{2,}}(\S.*?) (Teacher Elementary)\s{{2,}}({INT})\s{{2,}}({EXP})\s*$", line)
            if m:
                x = key_fields(page, *m.groups())
                if x:
                    records.append(x)
    return records, text


def mupdf(path):
    records = []
    with fitz.open(path) as doc:
        if len(doc) != 121:
            raise ValueError("Unexpected issuer PDF page count")
        for page in range(55, 110):
            words = doc[page - 1].get_text("words")
            for anchor in sorted((w for w in words if 440 <= w[0] < 510 and re.fullmatch(INT, w[4])), key=lambda w: w[1]):
                y = (anchor[1] + anchor[3]) / 2
                line = sorted((w for w in words if abs((w[1] + w[3]) / 2 - y) < 2), key=lambda w: w[0])
                parts = [" ".join(w[4] for w in line if lo <= w[0] < hi and w[4] != "$")
                         for lo, hi in ((47, 135), (135, 212), (212, 438), (438, 510), (510, 580))]
                lastname, firstname, position, pay, expense = parts
                if lastname and firstname and position and re.fullmatch(INT, pay) and re.fullmatch(EXP, expense):
                    x = key_fields(page, *parts)
                    if x:
                        records.append(x)
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    if sha256(args.pdf.read_bytes()).hexdigest() != SOURCE_SHA:
        raise SystemExit("Wrong SD39 PDF fingerprint; only the certified final source is accepted")
    rows, text = poppler(args.pdf)
    geometry = mupdf(args.pdf)
    if rows != geometry:
        from itertools import zip_longest
        differences = [i for i, (a, b) in enumerate(zip_longest(rows, geometry), 1) if a != b]
        raise ValueError(f"Readers disagree: {len(rows)} vs {len(geometry)} records, first mismatch {differences[0]}")
    manifest = dict(version=1, rowSchema=["employerSlug", "name", "position", "remuneration", "expenses", "pdfPage"],
                    coverageNotes=["District-issued final SOFI only; employee and elected-official schedules remain separate."],
                    sources=[])
    if args.out:
        args.out.mkdir(parents=True, exist_ok=True)
    for cohort, (count, pay, exp) in CONTROLS.items():
        selected = [r for r in rows if r[1] == cohort]
        payload = [[SLUG, f"{ln}, {fn}", pos, amount(r), amount(e), page]
                   for page, _, ln, fn, pos, r, e in selected]
        actual = (len(payload), sum(r[3] for r in payload), sum(r[4] or 0 for r in payload))
        if actual != (count, pay, exp):
            raise ValueError(f"{cohort}: unexpected count or totals {actual}")
        prefix = (r"Total remuneration and expenses paid to Elected Officials" if cohort == "trustees"
                  else r"Total for employees with remuneration exceeding \$75,000, excluding Elected Officials")
        printed = re.findall(rf"{prefix}\s+\$?\s*({INT})\s+\$?\s*({EXP})", text)
        if [tuple(map(amount, pair)) for pair in printed] != [(pay, exp)]:
            raise ValueError(f"{cohort}: printed controls did not match")
        raw = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode()
        packed = bytearray(gzip.compress(raw, compresslevel=9, mtime=0))
        packed[9] = 255
        item_id = f"sd39-2025-26-{cohort}"
        filename = item_id + ".json.gzip"
        scope = "school-trustees" if cohort == "trustees" else "employee-remuneration"
        pages = dict(sorted(Counter(r[-1] for r in payload).items()))
        item = dict(
            id=item_id, employerSlug=SLUG, employerName="School District No. 39 (Vancouver)",
            sector="School districts", year="2025/26", slug="2025-26", periodType="fiscal",
            periodStart="2025-07-01", periodEnd="2026-06-30",
            title=f"School District No. 39 Statement of Financial Information 2025/26: {cohort}",
            sourceUrl=SOURCE, sha256=SOURCE_SHA, file=filename,
            dataSha256=sha256(packed).hexdigest(), normalizedSha256=sha256(raw).hexdigest(),
            category=scope, scope=scope,
            scopeDescription=("Published elected-official schedule, including student trustees" if cohort == "trustees"
                              else "Complete published named employee schedule over $75,000"),
            currency="CAD", amountUnit="dollars", amountPrecision="whole-dollars",
            nameDisclosure="published-name-as-disclosed", positionDisclosure="published-visible-source-text-only",
            rowCount=count, totalRemuneration=pay, totalExpenses=exp, pages=list(pages), status="verified",
            sourceKind="official", verifiedOn="2026-12-05", completeEmployeeSchedule=cohort == "employees",
            retainCompiledPartition=True, publicWarning="No equivalence with any compiled-edition records is assumed.",
            notes=[
                "Official remuneration and expenses as published at whole-dollar precision, not base salary or a roster.",
                "Dash expenses are null; explicit zero and signed expense adjustments are retained.",
                "Only the named schedules are imported; no below-threshold, supplier, or employer contribution rows.",
            ],
            validation=dict(
                originalFingerprintVerified=True,
                independentReaders=["Poppler column-separated text", "MuPDF painted word geometry"],
                rowsIndependentlyChecked=count, allFieldsOrderAndMultiplicityAgree=True, rowCountsByPdfPage=pages,
                printedControlTotals=[str(pay), str(exp)], computedComponentTotals=[str(pay), str(exp)],
                controlResiduals=["0", "0"], nullExpenseRows=sum(r[4] is None for r in payload),
                zeroExpenseRows=sum(r[4] == 0 for r in payload),
                negativeExpenseRows=sum(r[4] is not None and r[4] < 0 for r in payload),
                summaryReconciles=True, completeEmployeeSchedule=cohort == "employees",
                compiledPartitionRetained=True,
                compiledPartitionRetentionReason="No official-versus-compiled partition equivalence has been established.",
                approvalEvidence=dict(status="Issuer declaration marked original signed, not digital signatures",
                                      sourceUrl=SOURCE+"#page=3", signatoryDate="2026-12-02"),
            ),
        )
        if cohort == "employees":
            item.update(threshold=75000, thresholdComparison=">")
        manifest["sources"].append(item)
        if args.out:
            (args.out / filename).write_bytes(packed)
        print(f"{cohort}: {count:,} rows, remuneration {pay:,}, expenses {exp:,}")
    if args.out:
        (args.out / "sources.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")


if __name__ == "__main__":
    main()
