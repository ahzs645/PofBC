// One offline document. Even the GLB textures, renderer and study photographs
// are local. The only external hops are deliberate links in the research notes.
import { build } from 'esbuild'
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname, extname } from 'node:path'
const out = resolve(process.argv[2] || 'tmp/pins/Collection.html')
mkdirSync(dirname(out), { recursive: true })
const dir = 'public/pins/'
const catalogue = JSON.parse(readFileSync(dir + 'catalogue.json'))
const types = {
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.csv': 'text/csv'
}
const files = {}
for (const f of readdirSync(dir, { recursive: true })) {
  if (types[extname(f)])
    files[f] = 'data:' + types[extname(f)] + ';base64,' + readFileSync(dir + f).toString('base64')
}
const result = await build({
  stdin: {
    contents: `import {createRoot} from 'react-dom/client'
  import './src/site/site.css'
  import CollectorPins from './scripts/pins/study/CollectorPins.jsx'
  createRoot(document.getElementById('pins')).render(<CollectorPins/>)`,
    resolveDir: process.cwd(),
    loader: 'jsx'
  },
  define: { 'import.meta.env.BASE_URL': '""', 'process.env.NODE_ENV': '"production"' },
  bundle: true,
  jsx: 'automatic',
  minify: true,
  write: false,
  format: 'iife',
  outfile: 'collection.js',
  legalComments: 'inline'
})
const compiled = (ext) => result.outputFiles.find((f) => f.path.endsWith(ext)).text
const licenses = ['three', 'react', 'react-dom']
  .map((name) => readFileSync('node_modules/' + name + '/LICENSE', 'utf8'))
  .join('\n')
const html = `<!doctype html><html lang="en-CA" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,"><title>British Columbia · Pins, badges &amp; patches</title>
<style>body{margin:0;background:#ecece6;color:#202a25}#pins{margin:auto;max-width:1480px;padding:clamp(12px,3.6vw,54px)}${compiled('.css')}</style>
</head><body><main id="pins">Opening collection…</main>
<script>window.pinArchive=${JSON.stringify({ catalogue, files }).replaceAll('<', '\\u003c')}</script>
<script>${compiled('.js').replaceAll('</script', '<\\/script')}</script>
<!--${licenses}--></body></html>`
writeFileSync(out, html)
console.log(out, html.length)
