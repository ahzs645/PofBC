"""Reproduce the Saanich and Vancouver police badge extracts without tracing.

Pass --repo-root pointing to PofBC, --source-dir holding the two downloaded PDFs,
and --output-dir. PDF inputs are hash-pinned; original drawing path nodes, fills,
and transforms are retained by the repository's pdf_vector_region helper.
"""
import argparse
import hashlib
import json
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

import fitz

RECIPES = [
    {
        "source": "saanich-annual-2024.pdf",
        "sha256": "8feaf000061e405b1eb4c71323e1dc93d30089e23ecd04d475f45417d099de83",
        "output": "saanich-police-crest-2024-native.svg",
        "id": "saanich-police-crest-2024-native",
        "page": 1,
        "region": [600, 360, 760, 575],
        "paths": 446,
        "outputSha256": "575b3b6445dad2810f10a9f477605b16d89b056a8ee71614ec4ba5515f940c89",
    },
    {
        "source": "vancouver-strategic-plan-2022-2026.pdf",
        "sha256": "599dbc4f4b66a249b8b6b8a81af97de59f0d20a535209c849ab9c048443c52ed",
        "output": "vancouver-police-badge-fresh-extract.svg",
        "id": "vancouver-police-badge-monochrome-native",
        "page": 1,
        "region": [50, 670, 117, 750],
        "paths": 183,
        "outputSha256": "04d2c22fe1eecc679c01d6cab77161ff2091360ee88c2e5eb84dca5418e6b6a9",
    },
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, required=True)
    parser.add_argument("--source-dir", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, required=True)
    args = parser.parse_args()
    sys.path.insert(0, str(args.repo_root / "scripts"))
    from pdf_vector_region import produce

    args.output_dir.mkdir(parents=True, exist_ok=True)
    for recipe in RECIPES:
        source = (args.source_dir / recipe["source"]).read_bytes()
        if hashlib.sha256(source).hexdigest() != recipe["sha256"]:
            raise ValueError(f"Unverified source bytes: {recipe['source']}")
        with fitz.open(stream=source, filetype="pdf") as document:
            page = document[recipe["page"] - 1]
            region = fitz.Rect(recipe["region"])
            if page.get_text(clip=region).strip():
                raise ValueError("Unexpected live text in logo crop")
            # VPD has a full-page photograph behind its cover badge. The extraction
            # helper retains only the native logo paths and never imports that image.
            if recipe["id"].startswith("saanich") and any(
                region.intersects(fitz.Rect(image["bbox"])) for image in page.get_image_info()
            ):
                raise ValueError("Unexpected image intersecting Saanich logo")
            data, bounds, counts = produce(recipe, document)
        expected = {"paths": recipe["paths"], "glyphs": 0, "images": 0, "text": 0}
        if counts != expected:
            raise ValueError(f"Source geometry changed: {counts}")
        root = ET.fromstring(data)
        x, y, width, height = map(float, root.get("viewBox").split())
        # Transparent margin only; it prevents edge strokes being clipped.
        pad = 0.6
        root.set("viewBox", " ".join(f"{v:.3f}" for v in (
            x - pad, y - pad, width + 2 * pad, height + 2 * pad
        )))
        root.set("width", f"{width + 2 * pad:.3f}")
        root.set("height", f"{height + 2 * pad:.3f}")
        ET.indent(root, space=" ")
        data = ET.tostring(root, encoding="utf-8", xml_declaration=True) + b"\n"
        if hashlib.sha256(data).hexdigest() != recipe["outputSha256"]:
            raise ValueError(f"Output differs from verified SVG: {recipe['output']}")
        (args.output_dir / recipe["output"]).write_bytes(data)
        print(json.dumps({"file": recipe["output"], "counts": counts,
                          "sourceBounds": bounds, "sha256": hashlib.sha256(data).hexdigest()}))


if __name__ == "__main__":
    main()
