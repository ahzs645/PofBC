# BC E-Team reconstructed 3D pin

The GLB is exported through PofBC's actual enamel-pin builder and the application's GLB export method. Its reconstructed SVG is carried as an embedded face texture.

Nominal width: 19.05 mm. Illustrative blank thickness: 1.4 mm. GLB units: metres, using the application's 0.001 scale wrapper.

## Reproduce the model

From the repository root, run:

```sh
node artwork/pins/environment-youth-team/export-bc-e-team.mjs
```

The default paths are resolved from the script location, so this command can also be run from another directory. For an external script copy or separate output location, use:

```sh
node export-bc-e-team.mjs --repo /path/to/PofBC --output /path/to/model-output --report-dir /path/to/model-reports
```

The export requires the project's dependencies and esbuild, @napi-rs/canvas and @resvg/resvg-js. An external dependency installation can be selected with --modules /path/to/node_modules. Use the same Three.js version as the application; this artifact was generated with revision 184. Run --help for the optional source SVG and module paths. Temporary bundled code is removed on exit and does not belong in version control.

The GLB and construction JSON default to public/initiatives/environment-youth-team. Validation JSON and this model README default to the script's directory.

## Limitations

- Modern reconstruction from photographs; not an original manufacturer model or measured scan.
- Width is nominal and illustrative; a dealer describes an approximately three-quarter-inch specimen.
- Thickness and post dimensions are illustrative. The application engine uses generic post and butterfly-clutch geometry; it does not reproduce the photographed round gold clutch exactly.
- Colours and enamel/metal finishes are photographic estimates, not an official material specification.
- The outline is extruded geometry; lettering and enamel boundaries are texture/bump shading, not separate raised manufacturing solids.
- The GLB uses EXT_materials_bump. Viewers without that optional extension may display the colour and metalness textures with reduced surface relief.
- This validation checks generated geometry, textures, materials and GLB structure without WebGL; it is not a browser-rendering or fabrication test.

## Validation

The accompanying JSON records 7 meshes, 2156 triangles, 3 embedded PNG textures and the checked world bounds. All position, normal and UV values inspected were finite. The original application construction recipe and file hashes are preserved.
