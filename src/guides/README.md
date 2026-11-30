# Guide templates in PofBC

The existing Visual Guides library remains at `?view=guides`. A book's **Use this manual as a template** action and a page's **Use this page as a template** action open Brandkit's shared guide builder with that book/page selected. The index also offers guide creation and the connected-diagram inspector.

The host loads the published Province 1977 or BC Hydro 1983 pack and its actual font files only when a tool is opened. The tools use the same Brandkit components and export/measurement engines as the Brandkit site. They do not duplicate those engines in PofBC.

## Shared entry points

| Import | Use |
| --- | --- |
| `brandkit/guide-builder` | Template selection, content bindings, source overlay and document exports. |
| `brandkit/connected-manual` | Live application geometry, measured annotations and source comparison. |
| `brandkit/pack` | Validated ZIP/brand parsing. |
| `brandkit/fonts` | Font measurement and outlines from the selected pack. |

`vite.config.js` aliases these modules to the checked-out Brandkit submodule. `manualPages({ pack: 'bc', mount: 'visual-guides' })` serves the pages, extracted template fonts and Hydro comparison assets at the same host-relative base. Both shared tools receive `manualBase` explicitly. This companion change must pin the Brandkit revision that exports those entry points; the old submodule pin does not provide them.

## URLs

- General Manual page template: `?view=guides&guide-tool=builder&guide-brand=bc-province-1977&guide-mode=manual&guide=general&page=G12`
- Province application inspector: `?view=guides&guide-tool=connected&guide-brand=bc-province-1977&connected=gu-card`
- Hydro page template: `?view=guides&guide-tool=builder&guide-brand=bc-hydro-1983&guide-mode=manual&guide=hydro&page=H16`

Returning to Visual Guides preserves the book/page used to open the builder. Selections made inside the builder stay in its editing session. Moving to another site view clears the tool parameters. Browser Back/Forward uses the host's existing navigation history.

## Evidence boundary

The published manual pages are reconstructions. Province template overlays compare against those reconstructions or the supplied application baseline; no original Province PDF is loaded. The Hydro inspector's four audited diagrams use the source crops supplied with Brandkit. The underlying template/diagram records keep these source kinds distinct. See Brandkit's `docs/province-source-audit.md` and `manuals/bc/province-coverage.json` for the 108-page Province inventory and its source limitations.
