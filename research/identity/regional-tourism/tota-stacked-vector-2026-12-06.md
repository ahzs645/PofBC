# TOTA stacked signature: original white vector source

Checked December 6, 2026. Gallery design IDs: `tota-stacked-white` (white web variant of `tota-stacked-current`), `tota-stacked-teal` (dark teal web variant), and `tota-initials` (already held, initials only).

- [Embracing Our Potential 2.0, PDF p. 41](https://www.destinationbc.ca/content/uploads/2021/04/Thompson-Okanagan-Destination-Development-Strategy_Final.pdf#page=41), a joint Destination BC and Thompson Okanagan Tourism Association publication. Lower right, region `390 629 546 726` in page points (top-left origin). SHA-256: `848defdf124d897aba64d2470710548a524ae713b414c550840e28c6327d2216`. The upload path dates the source to April 2021; it does not date adoption.
- PyMuPDF reports 38 white fill paths (paint sequence 6–43), comprising four initials and both lines of outlined lettering. The image behind the logo is the full-page gradient; the logo itself is not an embedded bitmap. Page 2 of the same report shows the already-catalogued initials-only vector, not the complete stacked logo.
- The white WebP on the live gallery matches the current repository asset (`a0c7f85386c0f933d943c4ffe9cb0364304bfe992d2a48d4a9e8c316c3b4864a`). The association's [About page](https://www.totabc.org/about) still links both the white and dark-teal PNGs. Comparing the white PDF mask (5× render) against the white WebP alpha mask in a normalized 430 × 253 canvas, 99.72% of the PDF foreground and 99.59% of the WebP foreground agree within a two-pixel tolerance; strict intersection-over-union was 83.19%. The cutaway initials and two lines match; this is a design match, not a byte, scale, or exact outline match.
- Only the white variant gets the new vector-source citation. No verified matching dark-teal source vector found in this pass. Without documented redistribution clearance, no paths, font files or source PDFs are rehosted; the gallery's preview and download stay raster for the white and teal marks.

## Other PDF placements checked

| Source | Result |
| --- | --- |
| [2023 observatory presentation, p. 1](https://webunwto.s3.eu-west-1.amazonaws.com/s3fs-public/2023-12/15_Mike%20Overend%20and%20Eve%20Layman_TOTA%20INSTO%20presentation%202023%20-%20Madrid%20Nov%2020.pdf#page=1) | Stacked teal on white, 533 × 400 bitmap (object 431). |
| [Economic Benefits presentation, p. 12](https://webunwto.s3.eu-west-1.amazonaws.com/s3fs-public/2022-05/TOTA_Economic%20Benefits.pdf#page=12) | Stacked teal near the QR code; no logo paths in the crop, which is inside the placed bitmap artwork. |
| [Biosphere Adhesion Guide, p. 3](https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/kelowna-redesign/Biosphere_Adhesion_Guide_Thompson_Okanagan_Stakeholders_5bbd4765-b608-4556-8f95-63761ac8e848.pdf#page=3) | Earlier multicolour TOTA design, not the current stacked signature. |
| [Community Support Initiative, p. 3](https://kamloops.civicweb.net/document/83885/#page=3) | Earlier reversed signature, 544 × 244 bitmap (object 122); not the current design. |
