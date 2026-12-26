"""Verify BC Laws document IDs, printed numbers and folder relationships.

The search API returns only metadata. For multipart documents and exceptions
this script also compares publisher folder listings and individual XML files.
Use a separate cache directory per snapshot. An inconsistent page, title or
document count requires review before publishing.

https://www.bclaws.gov.bc.ca/civix/template/complete/api/API_search.html
"""

import argparse
import csv
import json
import re
import subprocess
import time
import unicodedata
import xml.etree.ElementTree as ET
from collections import defaultdict
from hashlib import sha256
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1] / "src/laws"
SERVICE = "https://www.bclaws.gov.bc.ca/civix"
DOCS = SERVICE + "/document/id/complete/statreg/"
DIRECTORY = SERVICE + "/content/complete/statreg/"


BASE = SERVICE + "/search/complete/fullsearch"


def url(start):
    return BASE + f"?q=CIVIX_INDEX_ID%3Astatreg&s={start}&e={start + 20}&nFrag=0&lFrag=0"


def load(cache, start, online):
    path = cache / f"{start:05d}.xml"
    if not path.exists():
        if not online:
            raise FileNotFoundError(path)
        # One public API request at a time. No concurrent pagination.
        if start:
            time.sleep(1.1)
        raw = subprocess.check_output(
            ["curl", "--fail", "--silent", "--show-error", "--max-time", "60", url(start)]
        )
        page = ET.fromstring(raw)
        if page.tag != "results" or not page.get("totalhits"):
            raise ValueError("Unexpected response for " + url(start))
        path.write_bytes(raw)
        print("Read", start, len(page), "of", page.get("totalhits"), flush=True)
    raw = path.read_bytes()
    return ET.fromstring(raw), sha256(raw).hexdigest()


def pages(cache, online=False):
    total = None
    start = 0
    while total is None or start < total:
        root, digest = load(cache, start, online)
        count = int(root.get("totalhits"))
        assert total is None or total == count, (total, count)
        total = count
        assert len(root) == min(20, total - start), (start, len(root))
        assert all(d.findtext("CIVIX_INDEX_ID") == "statreg" for d in root)
        yield start, digest, root
        start += len(root)


def text(value):
    return " ".join(value.split())


def normal(value):
    return "".join(
        c for c in unicodedata.normalize("NFKD", text(value).lower().replace("&", "and")) if c.isalnum()
    )


def title_part(title):
    t = re.sub(r"\s*\[(?:RSBC|SBC)\b[^\]]*\].*$", "", text(title), flags=re.I)
    return re.sub(r"\s*[-–]\s*(?:(?:B\.?C\.?\s*)?Reg\.?\s*)?\d{1,4}/\d{2,4}$", "", t).strip()


def stripped(value, act):
    # Same document stem rules as the pinned BC generator, A5. An exact
    # ID always wins, so collisions in chapters from different eras stay distinct.
    if value.startswith("sup"):
        return value
    parts = value.removesuffix("_multi").split("_")
    last = parts[-1]
    if last.isdigit() and ((act and len(parts) >= 2 and len(last) == 2) or (not act and len(parts) >= 3)):
        parts.pop()
    return "_".join(parts)


def fields(doc):
    return {
        k: text(doc.findtext("CIVIX_DOCUMENT_" + k.upper()) or "") for k in ["id", "loc", "title", "parent"]
    }


def supplemental(cache, kind, item, fetch):
    # The search API lists individual parts. Ask for the parent contents
    # to obtain a complete multipart ID. Never construct a guessed URL.
    assert re.fullmatch(r"[\w.-]+", item)
    target = DIRECTORY + item + "/" if kind == "folder" else DOCS + item + "/xml"
    f = cache / (kind + "-" + item + ".xml")
    if not f.exists():
        if not fetch:
            return None
        time.sleep(1.1)
        raw = subprocess.check_output(
            ["curl", "--fail", "--silent", "--show-error", "--max-time", "45", target]
        )
        ET.fromstring(raw)
        print("Read", target, flush=True)
        f.write_bytes(raw)
    return ET.parse(f).getroot()


def filings(cache, fetch=False):
    catalogue = json.loads((ROOT / "catalogue.generated.json").read_text())
    laws = {
        k: (title, "act" if group.startswith("acts") else "reg") for k, title, group, *_ in catalogue["laws"]
    }
    known = json.loads((ROOT / "publisher.json").read_text())
    by_id = {v: k for k, v in known.items()}
    counts = {row[0]: row[4] for row in catalogue["laws"]}
    # These exceptions have exact document-level evidence. The XML filename in one folder differs from the API's document identifier.
    compare_xml = {"sup00600", "sup40500", "1_2000", "03058", "00017"}
    aliases = []
    grouped = defaultdict(list)
    other = []
    seen = {}
    repeats = []
    page_log = []
    for start, digest, root in pages(cache, fetch):
        page_log.append([start, len(root), digest, url(start)])
        for i, elem in enumerate(root, start + 1):
            d = fields(elem)
            assert int(elem.get("hits")) == i
            assert d["id"]
            if d["id"] in seen:
                first, loc = seen[d["id"]]
                assert d["loc"] == loc, d["id"]
                repeats.append((first, i, d["id"], loc))
                continue
            seen[d["id"]] = (i, d["loc"])
            d["result"] = i
            path = d["loc"].split("/")
            if len(path) < 3 or not path[0].startswith("--"):
                continue
            sub = re.sub(r"^\d+_", "", path[2]) if len(path) > 3 else ""
            # Keep only primary legislation and its regulations. Explicitly
            # exclude change tables, historical versions and future amendments.
            if sub not in ("", "Act", "Regulation", "Regulations", "Supplement"):
                continue
            if any(
                q in d["loc"]
                for q in (
                    "/Amendments",
                    "_Amendments ",
                    "Point in Time/",
                    "Point In Time/",
                    "Historical Table/",
                )
            ):
                continue
            act = sub in ("", "Act", "Supplement")
            raw = d["id"].lower()
            key = by_id.get(d["id"]) or (raw if raw in laws else stripped(raw, act))
            if raw == "46_1_2000" and path[-1] == "1_2000.xml":
                key = "1_2000"
            d["folder"] = "/".join(path[:2])
            d["multipart"] = sub == "Act" or (sub in ("Regulations", "Regulation") and len(path) > 4)
            if key not in laws or laws[key][1] != ("act" if act else "reg"):
                other.append(d)
                continue
            grouped[key].append(d)

    # Supplements, amendment tables and unusual part numbers stay separate.
    resolved = {}
    review = []
    folders = defaultdict(set)
    for key, group in sorted(grouped.items()):
        law_title, kind = laws[key]
        matches = [d for d in group if normal(title_part(d["title"])) == normal(law_title)]
        selected = matches[0] if len(matches) == 1 else None
        how = "indexed document and title"
        record = selected or group[0]
        page = record["result"]
        folder = record["folder"]
        if selected is None and (len(group) > 1 or record["multipart"]):
            parents = set(d["parent"] for d in group)
            if len(parents) == 1:
                response = supplemental(cache, "folder", record["parent"], fetch)
                if response is not None:
                    candidates = [
                        fields(n)
                        for n in response
                        if n.tag == "document" and (n.findtext("CIVIX_DOCUMENT_ID") or "").endswith("_multi")
                    ]
                    candidates = [
                        row for row in candidates if stripped(row["id"].lower(), kind == "act") == key
                    ]
                    if len(candidates) == 1 and normal(title_part(candidates[0]["title"])) == normal(
                        law_title
                    ):
                        selected = candidates[0]
                        how = "publisher multipart index and title"
        evidence = url((page - 1) // 20 * 20) if selected is record else DIRECTORY + record["parent"] + "/"
        if selected is None and len(group) == 1 and not record["multipart"]:
            response = supplemental(cache, "doc", record["id"], fetch)
            if response is not None:
                original = next(
                    (text("".join(n.itertext())) for n in response if n.tag.rsplit("}", 1)[-1] == "title"), ""
                )
                if normal(original) == normal(law_title):
                    selected = record
                    how = "document ID and XML title"
                    evidence = DOCS + record["id"] + "/xml"
        if key in compare_xml:
            chosen = selected or record
            doc = chosen["id"]
            response = supplemental(cache, "doc", doc, fetch)
            assert response is not None, doc
            original = next(
                text("".join(n.itertext())) for n in response if n.tag.rsplit("}", 1)[-1] == "title"
            )
            assert normal(original) == normal(law_title), (key, original, law_title)
            assert sum(n.tag.endswith("}section") for n in response.iter()) == counts[key], key
            if key.startswith("sup"):
                assert any(n.tag.endswith("}supplement") for n in response)
            if key == "03058":
                assert supplemental(cache, "doc", known[key], fetch) is not None
                assert (cache / ("doc-" + known[key] + ".xml")).read_bytes() == (
                    cache / ("doc-" + doc + ".xml")
                ).read_bytes()
            if key == "00017":
                assert doc == known[key] + "_multi"
            if key == "1_2000":
                listing = supplemental(cache, "folder", record["parent"], fetch)
                assert any(fields(n)["id"] == doc for n in listing), key
            selected = chosen
            how = "XML title and section count"
            evidence = DOCS + doc + "/xml"
        if not selected:
            review.append(
                [
                    key,
                    law_title,
                    "unconfirmed title or part",
                    len(group),
                    record["id"],
                    record["title"],
                    folder,
                    record["parent"],
                    page,
                ]
            )
            continue
        if key in ("03058", "00017") and selected["id"] != known[key]:
            aliases.append(
                [
                    key,
                    law_title,
                    known[key],
                    selected["id"],
                    evidence,
                    "Identical XML bytes"
                    if key == "03058"
                    else "Earlier contents entry and complete multipart text",
                ]
            )
        elif key in known and selected["id"] != known[key]:
            review.append(
                [
                    key,
                    law_title,
                    "earlier evidence " + known[key],
                    len(group),
                    selected["id"],
                    selected["title"],
                    folder,
                    record["parent"],
                    page,
                ]
            )
            continue
        assert selected["id"] not in by_id or by_id[selected["id"]] == key
        resolved[key] = [kind, law_title, selected["id"], selected["title"], folder, how, page, evidence]
        if kind == "act" and not key.startswith("sup"):
            folders[folder].add(key)
    mapping = {}
    ledger = []
    for key, (kind, name, doc, heading, folder, how, page, evidence) in sorted(resolved.items()):
        act = None
        if kind == "reg" and len(folders[folder]) == 1:
            act = next(iter(folders[folder]))
        code = None
        if kind == "reg":
            # The farming instrument also occurs with the citation first.
            # Two securities instruments have A and B suffixes.
            tail = re.search(r" [-–] (\d{1,3}[A-Z]?/(?:\d{2}|20\d{2}))$", heading)
            lead = re.match(r"^(\d{1,3}[A-Z]?/(?:\d{2}|20\d{2})) [-–] ", heading)
            assert not (tail and lead and tail[1] != lead[1]), heading
            if tail or lead:
                code = (tail or lead)[1]
        mapping[key] = [doc, act, code]
        ledger.append(
            [
                key,
                kind,
                name,
                doc,
                heading,
                code,
                folder,
                act,
                laws[act][0] if act else "",
                how,
                page,
                evidence,
                DOCS + doc,
            ]
        )
    for key in sorted(laws.keys() - grouped.keys()):
        review.append([key, laws[key][0], "no search match", 0, "", "", "", "", ""])
    supplements = [
        [
            p.name,
            sha256(p.read_bytes()).hexdigest(),
            (DIRECTORY + p.stem[7:] + "/" if p.name.startswith("folder-") else DOCS + p.stem[4:] + "/xml"),
        ]
        for p in sorted(cache.glob("*.xml"))
        if "-" in p.name
    ]
    sheets = {
        "civix-aliases": ("chapter title previous_id indexed_id source observation", aliases),
        "civix-repeats": ("first_occurrence repeated_occurrence document_id path", repeats),
        "civix-pages": ("offset count sha256 api", page_log),
        "civix-extra": ("cache_file sha256 api", supplements),
        "civix-filings": (
            "chapter type lean_title document_id publisher_title printed_number folder filed_with filed_with_title evidence search_row source document",
            ledger,
        ),
        "civix-review": (
            "chapter title review results observed_id observed_title folder parent_api_id search_row",
            review,
        ),
        "civix-other": (
            "search_row document_id title folder parent_api_id path",
            [[r["result"], r["id"], r["title"], r["folder"], r["parent"], r["loc"]] for r in other],
        ),
    }
    print(
        len(seen),
        "distinct IDs,",
        len(mapping),
        "matches,",
        len(review),
        "to review,",
        sum(bool(row[1]) for row in mapping.values()),
        "filings,",
        len(set(row[1] for row in mapping.values() if row[1])),
        "Act folders,",
        len(set(known) | set(mapping)),
        "unique documents",
    )
    return mapping, sheets


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cache", type=Path)
    parser.add_argument("--fetch", action="store_true", help="Request uncached listings and XML from BC Laws")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--reports", type=Path)
    args = parser.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    data, reports = filings(args.cache, args.fetch)
    if args.reports:
        args.reports.mkdir(parents=True, exist_ok=True)
        for key, (header, rows) in reports.items():
            with (args.reports / (key + ".csv")).open("w", encoding="utf-8", newline="") as f:
                w = csv.writer(f)
                w.writerow(header.split())
                w.writerows(rows)
    assert len(data) == 3463 and len(set(row[0] for row in data.values())) == 3463, (
        "Review changes to publisher listings"
    )
    out = ROOT / "filings.generated.json"
    result = json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.check:
        assert out.read_text() == result, "Rebuild the BC Laws directory map"
    else:
        out.write_text(result)
