# Native vector recovery recipes

These scripts reproduce the Strathcona, Bulkley-Nechako and Conservation Officer Service (COS) SVGs recovered on December 11, 2026. They read downloaded PDFs, verify the original source checksums, retain the native vector geometry, and verify that each final SVG matches the reviewed file byte for byte.

No source PDFs are included in this research package. The exact source and output hashes, bounds, path counts and filenames are also recorded in [native-recovery.json](../provenance/native-recovery.json).

## Runtime

The reviewed outputs were regenerated with Python 3.12.16, PyMuPDF 1.26.6 (MuPDF 1.26.11), and lxml 6.1.1. XML or SVG serialization can differ between versions, so use these versions when reproducing the pinned output bytes.

```sh
python3 -m pip install 'PyMuPDF==1.26.6' 'lxml==6.1.1'
```

Run the commands below from the repository root. The scripts need no network access: download the PDFs separately into a source directory.

## Sources and expected local filenames

| Local filename | Official publication and locator |
| --- | --- |
| `srd-housing.pdf` | [Strathcona housing needs report, Appendix B](https://www.srd.ca/media/file/04-appendix-b-regional-community-engagement-summary-report), physical page 1, upper-right blue and green signature. |
| `rdbn-annual-2025.pdf` | [RDBN 2025 annual report](https://www.rdbn.bc.ca/download_file/view/10350/4837), physical page 1, navy seal. [Resolved PDF URL](https://www.rdbn.bc.ca/application/files/8617/8335/7907/2025_Annual_Report_Approved_w_Financial_Statements_Compressed_For_Website.pdf). |
| `bearsmart_brchr.pdf` | [Bear Smart Communities brochure](https://www2.gov.bc.ca/assets/gov/environment/plants-animals-and-ecosystems/conservation-officer-service/bearsmart_brchr.pdf), physical page 1, upper-left full-colour COS badge. |

Expected source SHA-256 values:

```text
58cfad2dddff2f4311dcb61a66ef51fc87a6baa6fe4b39dce000d7daea6e72fd  srd-housing.pdf
a9d421dbbb75702c285d55962868894758bec5d008cf96442a7aa2d486b072ec  rdbn-annual-2025.pdf
903b02d29e96d3b4bb0db4fcaec1b170c9f6ed0c94fc71bb7ac34ea668ecb169  bearsmart_brchr.pdf
```

Example downloads:

```sh
mkdir -p /tmp/pofbc-native-sources
curl -L 'https://www.srd.ca/media/file/04-appendix-b-regional-community-engagement-summary-report' -o /tmp/pofbc-native-sources/srd-housing.pdf
curl -L 'https://www.rdbn.bc.ca/download_file/view/10350/4837' -o /tmp/pofbc-native-sources/rdbn-annual-2025.pdf
curl -L 'https://www2.gov.bc.ca/assets/gov/environment/plants-animals-and-ecosystems/conservation-officer-service/bearsmart_brchr.pdf' -o /tmp/pofbc-native-sources/bearsmart_brchr.pdf
```

## Reproduce all three SVGs

```sh
python3 research/identity/vector-gap-audit-2026-12-11/scripts/extract_native.py \
  --source-dir /tmp/pofbc-native-sources \
  --output-dir /tmp/pofbc-native-output
```

Use `--only regional` for the two regional districts or `--only cos` for COS. An input or output checksum mismatch fails the command; it does not update the accepted hashes. An upstream PDF replacement or a different renderer therefore requires review before its output can replace the recorded artifact.

Expected final SVG SHA-256 values:

```text
2bb9f3dc7aab32a719f7ca87aa74f7e37916bf0f53a88b0cb50bf1d565f1bbd5  strathcona-housing-native.svg
f67dca57630f6f87df10c24d00f63040b3784359b8d888846f738f48f1cffd18  bulkley-nechako-2025-native.svg
9f671dee3e294617dadc2bf2ab14cff6986c5fb8ce0c9234b25f1c13532579e9  cos-badge-native.svg
```

The output folder also receives `native-recovery-validation.json`, the original COS extraction (`cos-badge.svg`), and its optimization metrics. The three final outputs contain no embedded images, live text, or external references. Strathcona has 4 painted paths and 2 clipping paths; RDBN has 155 painted paths and 1 clipping path; COS has 21,877 painted paths and 2 clipping paths.

## COS optimization separately

`extract_native.py` uses the repository's existing `scripts/pdf_vector_region.py` to isolate the badge, verifies the helper file's pinned checksum and the intermediate SVG checksum, and then applies `optimize_exact.py`. To repeat only the optimization from the already extracted `cos-badge.svg`:

```sh
python3 research/identity/vector-gap-audit-2026-12-11/scripts/optimize_exact.py \
  --source-dir /tmp/pofbc-native-output \
  --output-dir /tmp/pofbc-native-optimized
```

The optimizer removes XML indentation and factors a shared y-reflection into a parent group. It preserves every path `d` string, fill, painting order and clipping geometry. Effective matrices are checked with exact decimal arithmetic. Original and optimized renderings must have identical RGBA pixels at 2x and 8x.

The measured result is 7,406,880 to 7,209,988 bytes: 196,892 bytes (2.6582%) removed. It does not round coordinates, simplify outlines, recolour artwork, trace a raster, or replace the publisher's lettering. The white badge edge remains part of the source artwork and makes it usable on both light and dark surfaces without recolouring.

## Provenance and inspection scope

The [regional/court audit](../regional-court-audit.json) records **17 PDF document inspections** across the three regional districts and three courts. COS adds **one inspected primary PDF**: **18 document inspections in this combined regional/court/COS work**, with three accepted subject vectors. This count does not describe other contributors' municipal, cannabis, transit, education or police research in the larger audit.

Bulkley-Nechako's recovered file is the official navy colourway. Its full-colour raster remains a distinct source specimen; this recipe does not synthesize a colour vector. PDF report periods and metadata are source sightings, not logo adoption dates.

Proofs:

- [Strathcona source and vector](../proofs/strathcona-housing-native-comparison.png).
- [Bulkley-Nechako source and vector](../proofs/bulkley-nechako-2025-native-comparison.png).
- [COS artwork on light and dark](../proofs/cos-light-dark.png).
- [Successful clean regeneration](../provenance/native-recovery-validation.json).

Additional extraction and optimization details are in [regional-extractions.json](../provenance/regional-extractions.json), [cos-source-provenance.json](../provenance/cos-source-provenance.json), and [cos-optimization.json](../provenance/cos-optimization.json).

## BCRTC, Gold River and Kent

The separate `bcrtc-extract.py` and `municipal-extract.py` recipes accept the same `--source-dir` and `--output-dir` flags. They pin each PDF and output SVG, preserve original path attributes, and produce aligned source-crop comparisons. Their image comparisons also use Pillow and numpy (reviewed with Pillow 13.0.0 and numpy 2.3.5).

| Local filename | Source | SHA-256 |
| --- | --- | --- |
| `bcrtc-2019-board.pdf` | [TransLink presentation, 6 December 2019](https://www.translink.ca/-/media/translink/documents/about-translink/governance-and-board/board-of-directors/board-minutes-and-reports/2019/december/19_12_06_master_presentation_final.pdf), page 12 | `83db0d47f57b3b95d16ff255a73beaeb161ba9d5d5092acb505e754f51052c38` |
| `gold-river-brochure.pdf` | [Gold River brochure](https://goldriver.ca/wp-content/uploads/2022/03/brochure.pdf), pages 1 and 4 | `626fadca42c676bf2c08d87665f1b83f95289bb8923d396d017ca20ba82607ec` |
| `kent-ocp-2025.pdf` | [Kent OCP 2025 update](https://www.kentbc.ca/media/2m3dsbwb/official-community-plan_2025-update.pdf), page 1 | `ce4626fd3ed30beda1439c11725ca0d91856ae7b09db7a1d29b77178ab70c2a3` |

```sh
python3 research/identity/vector-gap-audit-2026-12-11/scripts/bcrtc-extract.py --source-dir /tmp/pofbc-native-sources --output-dir /tmp/pofbc-native-output
python3 research/identity/vector-gap-audit-2026-12-11/scripts/municipal-extract.py --source-dir /tmp/pofbc-native-sources --output-dir /tmp/pofbc-native-output
```

Their per-asset records in `../provenance/` contain final SVG hashes, crop bounds and comparison results. The municipal extraction metadata uses the established `municipality-gold-river` and `municipality-kent` subject IDs, matching the gallery and coverage exports.

## Police artwork

`police-extract.py` uses the repository's `pdf_vector_region.py` helper. It checks both input PDF hashes, expected path counts, lack of live logo text, and final SVG hashes. The 0.6-point transparent margin prevents edge clipping without changing drawing paths.

| Local filename | Source | SHA-256 |
| --- | --- | --- |
| `saanich-annual-2024.pdf` | [Saanich Police 2024 annual report](https://saanichpolice.ca/wp-content/uploads/2025/09/2024-Annual-Report-Final-Version.pdf), page 1 | `8feaf000061e405b1eb4c71323e1dc93d30089e23ecd04d475f45417d099de83` |
| `vancouver-strategic-plan-2022-2026.pdf` | [VPD 2022–2026 strategic plan](https://vpd.ca/wp-content/uploads/2022/05/2022-2026-vpd-strategic-plan.pdf), page 1 | `599dbc4f4b66a249b8b6b8a81af97de59f0d20a535209c849ab9c048443c52ed` |

```sh
python3 research/identity/vector-gap-audit-2026-12-11/scripts/police-extract.py --repo-root . --source-dir /tmp/pofbc-native-sources --output-dir /tmp/pofbc-native-output
```

The resulting Vancouver file is named `vancouver-police-badge-fresh-extract.svg`; the identical accepted bytes are stored in the gallery as `vancouver-police-badge-monochrome-native.svg`. See `../police-vector-validation.json` for checks against the earlier Arms holding.

New Westminster's crest and wordmark require no PDF extraction: the original official SVG bytes are held unchanged. Render the crest with a browser or another SVG renderer supporting its internal CSS; a renderer that ignores the styles can display incorrect fills.

## Coverage exports

`export-coverage.mjs` compares the current gallery to the committed coverage snapshot. It refuses changed subject IDs, unexpected evidence-state transitions, or recovered files that are unreachable from their owners. `--check` compares all CSVs and the summary JSON byte for byte. The outputs include the entire baseline gap cohort and the entire current queue; they do not imply all those subjects were searched.
