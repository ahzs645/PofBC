from pathlib import Path
import argparse, gzip, hashlib, json, re, subprocess
from collections import Counter
from decimal import Decimal
import fitz

parser = argparse.ArgumentParser(description="Verify and import the final SD57 2025/26 named remuneration schedules.")
parser.add_argument("pdf", type=Path, help="District-issued final PDF, matching the pinned SHA-256")
parser.add_argument("--out", type=Path, help="Write normalized rows and source manifest; omit for verification only")
args = parser.parse_args()
p = args.pdf
SOURCE_URL = "https://sd57.bc.ca/wp-content/uploads/2026/11/2025-26-Statement-of-Financial-Information.pdf"
SOURCE_SHA = "2ec7514c120ebcdbadb6e415ff87f07988cb2cc7094f8d8874a6c20488533564"
SLUG = "school-district-57"
assert len(p.read_bytes())==1460814
assert hashlib.sha256(p.read_bytes()).hexdigest()== SOURCE_SHA
doc = fitz.open(p)
assert len(doc)==77
assert all("Year Ended June 30, 2026" in doc[n-1].get_text() for n in range(57, 73))
approval = subprocess.check_output(['pdftotext','-f','3','-l','3','-layout',str(p),'-'],text=True)
assert re.search(r'Original signed by [^\n]+November 19, 2026',approval)
assert approval.count('Original signed by')==3
layout = subprocess.check_output(['pdftotext','-f','57','-l','72','-layout',str(p),'-'],text=True)
m=r'\d[\d,]*\.\d{2}'
pattern=re.compile(rf'^\s*(.*?)\s{{2,}}({m})\s{{2,}}({m}|[-–])\s*$')
amount=lambda v: Decimal(v.replace(',','')) if v not in {'-','–'} else Decimal(0)
normalize=lambda s:' '.join(s.split())
layout_rows=[]
geo_rows=[]
printed={}
for n,page in enumerate(layout.split('\f')[:16],57):
    cohort = 'trustees' if n==57 else 'employees'
    for line in page.splitlines():
        if 'Employees with Remuneration Exceeding' in line and not line.strip().startswith('Total'):
            cohort='employees'
        match=pattern.match(line)
        if not match: continue
        label,pay,expense=match.groups()
        components=re.split(r'\s{2,}',label.strip())
        if len(components)==1:
            assert label.startswith('Total'), (n,len(components))
            printed[normalize(label).casefold()] = (amount(pay),amount(expense))
            continue
        assert len(components)==2
        name,position=components
        layout_rows.append((n,cohort,normalize(name),normalize(position),pay,expense))
    # Independent extraction by PDF character positions; don't reuse Poppler line or column breaks.
    words=doc[n-1].get_text('words')
    anchors=[w for w in words if 422<=w[0]<515 and re.fullmatch(m,w[4])]
    cohort = 'trustees' if n==57 else 'employees'
    for anchor in sorted(anchors,key=lambda w:w[1]):
        y=anchor[1]
        line=sorted([w for w in words if abs(w[1]-y)<3.5],key=lambda w:w[0])
        parts=[' '.join(w[4] for w in line if a<=w[0]<b) for a,b in [(0,200),(200,422),(422,515),(515,600)]]
        name,pos,pay,exp=parts
        if not re.fullmatch(m,pay) or not re.fullmatch(f'{m}|[-–]',exp) or not name:
            continue
        if name.startswith('Total'):
            if cohort=='trustees': cohort='employees'
            continue
        assert pos,(n,'position absent')
        geo_rows.append((n,cohort,normalize(name),normalize(pos),pay,exp))
assert layout_rows==geo_rows, ([len(layout_rows),len(geo_rows)],sum(a!=b for a,b in zip(layout_rows,geo_rows)))
controls={'trustees':(7,'175255.92','30639.59'),'employees':(862,'92268461.47','899207.61')}
result={}
for cohort,(count,pay,exp) in controls.items():
    records=[r for r in layout_rows if r[1]==cohort]
    tieout=(sum(amount(r[4]) for r in records),sum(amount(r[5]) for r in records))
    assert len(records)==count
    assert tieout==(Decimal(pay),Decimal(exp)),(cohort,tieout)
    if cohort=='employees': assert all(amount(r[4])>75000 for r in records)
    assert len(set(records))==count
    result[cohort]={'rows':count, 'remuneration':pay,'expenses':exp}
def summary(test):
    hits=[v for k,v in printed.items() if test(k)]
    assert len(hits)==1
    return hits[0]
assert summary(lambda k:k == 'total, elected officials')==(Decimal('175255.92'),Decimal('30639.59'))
assert summary(lambda k:'exceeding' in k)==(Decimal('92268461.47'),Decimal('899207.61'))
under=summary(lambda k:'less than' in k)
assert under==(Decimal('53241805.01'),Decimal('440683.02'))
whole=tuple(under[i]+sum(Decimal(x[key]) for x in result.values()) for i,key in enumerate(('remuneration','expenses')))
assert whole == summary(lambda k:k=='total, employees and elected officials') == (Decimal('145685522.40'),Decimal('1370530.22'))
result['all']={'remuneration':str(whole[0]),'expenses':str(whole[1])}
result['pdfPageCounts']=dict(sorted(Counter(r[0] for r in layout_rows).items()))
if args.out:
    args.out.mkdir(parents=True, exist_ok=True)
    collection = {
        "version": 1,
        "rowSchema": ["employerSlug", "name", "position", "remuneration", "expenses", "pdfPage"],
        "coverageNotes": ["District-issued final SOFI only; no individual data from the unsigned draft."],
        "sources": [],
    }
    for cohort, (count, pay, expenses) in controls.items():
        records = [r for r in layout_rows if r[1] == cohort]
        prefix = f"sd57-2025-26-{cohort}"
        scope = "employee-remuneration" if cohort == "employees" else "school-trustees"
        named = [[SLUG, name, position, float(amount(remuneration)),
                  None if expense in {"-", "–"} else float(amount(expense)), page]
                 for page, _, name, position, remuneration, expense in records]
        raw = json.dumps(named, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        # Fixed gzip header and explicit OS byte for consistent reruns.
        packed = bytearray(gzip.compress(raw, compresslevel=9, mtime=0))
        packed[9] = 255
        file = f"{prefix}.json.gzip"
        (args.out / file).write_bytes(packed)
        counts = dict(sorted(Counter(r[0] for r in records).items()))
        source = {
            "id": prefix, "employerSlug": SLUG, "employerName": "School District No. 57 (Prince George)",
            "sector": "School districts", "year": "2025/26", "slug": "2025-26",
            "periodType": "fiscal", "periodStart": "2025-07-01", "periodEnd": "2026-06-30",
            "title": f"School District No. 57 Statement of Financial Information 2025/26: {cohort}",
            "sourceUrl": SOURCE_URL, "sha256": SOURCE_SHA,
            "file": file, "dataSha256": hashlib.sha256(packed).hexdigest(),
            "normalizedSha256": hashlib.sha256(raw).hexdigest(),
            "category": scope, "scope": scope,
            "scopeDescription": ("Complete published named employee schedule over $75,000"
                                 if cohort == "employees" else "Complete published elected-official schedule"),
            "currency": "CAD", "amountUnit": "dollars", "amountPrecision": "cents",
            "nameDisclosure": "published-name-as-disclosed",
            "positionDisclosure": "published-visible-source-text-only",
            "rowCount": count, "totalRemuneration": float(pay), "totalExpenses": float(expenses),
            "pages": list(counts), "status": "verified", "sourceKind": "official",
            "verifiedOn": "2026-12-05", "completeEmployeeSchedule": cohort == "employees",
            "retainCompiledPartition": True,
            "publicWarning": "No equivalence with any compiled-edition records is assumed.",
            "notes": [
                "Official fiscal-year remuneration as published, not annualized base salary or a roster.",
                "Published names and positions only; no inferred links across reporting years.",
                "Printed dash expense cells are null; explicit numerical values are preserved.",
                "Below-threshold totals, contributions, suppliers and other reconciliation items are not individual observations.",
            ],
            "validation": {
                "originalFingerprintVerified": True,
                "independentReaders": ["Poppler physical layout", "MuPDF painted word positions"],
                "rowsIndependentlyChecked": count,
                "allFieldsOrderAndMultiplicityAgree": True,
                "rowCountsByPdfPage": counts,
                "printedControlTotals": [pay, expenses],
                "computedComponentTotals": [pay, expenses],
                "controlResiduals": ["0.00", "0.00"],
                "nullExpenseRows": sum(r[4] is None for r in named),
                "zeroExpenseRows": sum(r[4] == 0 for r in named),
                "summaryReconciles": True,
                "completeEmployeeSchedule": cohort == "employees",
                "compiledPartitionRetained": True,
                "compiledPartitionRetentionReason": "No official-versus-compiled partition equivalence has been established.",
                "approvalEvidence": {
                    "status": "published declaration marked original signed; signatures not authenticated",
                    "sourceUrl": SOURCE_URL + "#page=3",
                    "boardChairDate": "2026-11-19",
                    "otherSignatoryDate": "2026-11-13",
                },
            },
        }
        if cohort == "employees":
            source.update(threshold=75000, thresholdComparison=">")
        collection["sources"].append(source)
    (args.out / "sources.json").write_text(json.dumps(collection, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

print(json.dumps(result, indent=2))
