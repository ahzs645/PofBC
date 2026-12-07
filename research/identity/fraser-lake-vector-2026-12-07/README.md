# Village of Fraser Lake — original horizontal letterhead vector

The [November 27, 2026 public update, page 1](https://www.fraserlake.ca/media/620#page=1) prints the same horizontal design as the municipal website image. It is now the preferred vector version of the existing Gallery design, not a replacement design. The unchanged website PNG remains selectable.

- The source area is `[36, 42, 293, 70]` points, counting from the top left. It contains 13 filled native records: ten outlined letters, one hill and two water shapes. Neither a bitmap nor live lettering intersects the artwork. We kept the published straight-segment contours and inks, not an inferred designer master.
- The [first-quarter 2025 newsletter, page 1](https://www.fraserlake.ca/media/422#page=1) corroborates the same layout: exact lettering and hill coordinates, the same fills, and water contours with coordinates differing by no more than 0.01 pt. This is evidence of use by Q1 2025, not a logo adoption date.
- The Regional District of Bulkley-Nechako publishes two separate high-resolution raster variants: [two-line lettering beside the icon](https://www.rdbn.bc.ca/application/files/7617/6782/9020/VFL_Logo_Beside_Colour_Transparent.png) and [stacked lettering below the icon](https://www.rdbn.bc.ca/application/files/7217/6782/8958/VFL_Logo_Stacked_Colour_Transparent.png). They are not alternate copies of this vector. The Village's [2024 annual report, page 19](https://www.fraserlake.ca/sites/26/files/2025-07/2024%20Annual%20Report%20Final.pdf#page=19) records the rebranding effort, not the logo approval date. The designer's master and complete guide remain unlocated.

Only the isolated archival logo is included, not the publisher PDFs or other raster variants. No rights or endorsement are asserted.

## Reproduce

From the repository root, download the Village's public update and run this with Python and PyMuPDF:

```sh
curl -fL 'https://www.fraserlake.ca/media/620' -o /tmp/fraser-lake-statement.pdf
python research/identity/fraser-lake-vector-2026-12-07/extract.py /tmp/fraser-lake-statement.pdf /tmp/fraser-lake.svg
cmp /tmp/fraser-lake.svg public/identity-recovered/municipalities/fraser-lake/horizontal-letterhead-vector.svg
```

Source SHA-256: `bc5cc228d9d48089a000867f01ace27c5e9900b6496837f8f6bd1e49d4065d5a`. Newsletter SHA-256: `a64e75978d5beb789943faa247121cd94c673fbb63dc655c7e577d8d00394a45`.
