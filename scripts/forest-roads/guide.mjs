// Standalone field guide and print edition. The photograph inputs stay outside the repository.
// Usage and credits in research/road-signs/forest-roads/README.md.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { assemblies, comparison, studies } from '../../src/signs/forest-roads/records.js'
import { registerCsv, comparisonText, caution } from '../../src/signs/forest-roads/signs.js'
import { sources, standards, history, families } from '../../src/signs/forest-roads/evidence.js'
import { datesInText, formatDate } from '../../src/site/dates.js'
import { combined } from './modern.js'

const [photos, output] = process.argv.slice(2)
const read = path => readFileSync(path, 'utf8')
const uri = (type, data) => 'data:image/' + type + ';base64,' + Buffer.from(data).toString('base64')
const photo = name => {
  const file = readFileSync(join(photos, name + '.jpg'))
  // The image host may return WebP for a JPEG source.
  const type = file.toString('ascii', 8, 12) === 'WEBP' ? 'webp' : file[0] === 0x89 ? 'png' : 'jpeg'
  return uri(type, file)
}
const manual = page => uri('svg+xml', readFileSync('vendor/brandkit/manuals/bc/pages/sign/' + page + '.svg'))
const art = site => read('src/signs/forest-roads/' + site.id + '.svg')
const url = href => href.startsWith('?') ? 'https://projects.ahmadjalil.com/PofBC/' + href : href
const link = (key, label) => `<a href="${url(sources[key].href)}" target="_blank" rel="noopener">${label || sources[key].label}</a>`
const number = i => String(i).padStart(2, '0')
const top = (label, i) => `<header><span>British Columbia &nbsp; / &nbsp; ${label}</span><span>Forest signs &nbsp;&nbsp; ${number(i)} / 08</span></header>`
const foot = label => `<footer><span>${label}</span><a href="#index">PofBC &nbsp; / &nbsp; BrandKit</a></footer>`
const fig = (uri, label, cls = '') => `<figure><button class="zoom ${cls}" aria-label="Enlarge ${label.replace(/<[^>]*>/g, '')}"><img src="${uri}" alt=""></button><figcaption>${label}</figcaption></figure>`
const chart = (id, page, name, key) => fig(manual(id), link(key, `Sign Manual · ${name}, p. ${page} · BrandKit edition`))
const ref = {
  'managed-forest': fig(photo('managed'), link('managedPhoto', 'Xaxli’p Community Forest · history photograph')) + chart('S18', 15, 'Bull River', 'bullChart'),
  'putnam-creek': fig(photo('putnam'), link('putnamPhoto', 'onX Offroad · Wilson Creek gallery')) + chart('S13', 11, 'Ranger Station', 'rangerChart'),
  'soo-river': chart('S06', 4, 'figure 6', 'warning') + fig(photo('harrison'), link('oldHarrison', 'Comparison only · Harrison East, iHikeBC, photo 9')),
  'mabel-lake': fig(uri('svg+xml', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">' + combined({ name: 'MABEL LAKE FSR', channel: 'RR-24', call: 'MABEL LAKE-0Km-UP', variant: 'form' }) + '</svg>'), link('entry', 'Later Fi-008-3 form · illustrative lettering and call')) +
    '<aside>Order form<br><strong>1,200 × 1,200 mm</strong><br>5052-H38 aluminum, 0.081 in<br>Two posts, 12 mm holes<br>15 mm border, 15 mm inset<br>ClearviewHwy 4-B, 3-B and 2-B<br><br>' + link('okMap', 'Okanagan Shuswap channel map') + '</aside>',
  'harrison-east': fig(photo('harrison_shovel'), link('harrisonPhoto', 'Francis Bailey · Backroad Status, 70 km'), 'shovel') +
    fig(uri('svg+xml', art(comparison)), link('oldHarrison', 'Earlier comparison · three panels at 0 km, iHikeBC')),
  gorge: fig(photo('gorge'), link('gorgePhoto', 'Gorge Ski Touring Association · entrance photograph')) +
    '<aside>Two kinds of evidence<br><strong>31 October to 1 May</strong><br>The dates appear in the district record. The notice itself gives a channel and frequency. The association records the start in 2023.<br><br>' + link('districtRule', 'Okanagan Shuswap district record') + '</aside>'
}
const notes = {
  'managed-forest': [
    ['The provincial grid', 'Each square measures one twelfth of the long side. The 12 × 6 format can be scaled from 4 × 2 to 8 × 4 feet. The rule in the photograph sits just above the fifth line.'],
    ['Construction', 'The photograph shows four bolts on two timbers. The manual describes ¾-inch exterior plywood and galvanized hardware. The model uses the largest of the three standard blanks.'],
    ['Identity', 'The brown follows the BrandKit specimen. The 1982 memo allowed gradual replacement, so a crest alone cannot date a surviving sign.']
  ],
  'soo-river': [['What remains open', 'A direct photograph is still needed to verify the company wording and the arrangement. No company name or frequency has been inferred.']],
  'mabel-lake': [
    ['The district evidence', 'The Okanagan Shuswap change began on 4 May 2015. The district road list gives section 1111.01. The date of the board itself remains open.'],
    ['Comparing layouts', 'The reconstruction places the example call on a single line. The later form separates the heading from the call, drops the exception clause and gives the arrows more space.'],
    ['Drawing evidence', 'The fixed paths come from the Illustrator attachment. Its drawn corner radius is about 51 mm. The Word form specifies 38 mm.']
  ],
  gorge: [['Two supports', 'The notice is lower than the combined sign. Their separation in the model follows the photograph, with estimated spacing and a separate mounting for each.']]
}
const compact = {
  name: 'A centred rule divides the ministry signature from the two-line name, as on Ranger Station. Only PUTNAM CREEK uses capitals.',
  warning: 'The road name survives in the company field. The RR-28 plate covers the frequency and part of the signature. The drawing leaves the frequency blank.',
  vernon: 'The BC Gazette lists 558-1700 for Vernon Forest District in 1996. A 2003 map puts Vernon in Okanagan Shuswap. Part of the warning is obscured.',
  channel: 'The tab identifies a channel in the provincial system. Its position allowed the installer to cover the obsolete frequency and keep the warning.',
  stake: 'A timber stake carries a small board in front of the district warning. Only some numerals are legible. Its purpose is unknown.'
}
const panel = (b, site) => `<div class="row"><button data-key="${b.id}" aria-pressed="false">${b.label}<small>${b.code || families[b.family]} · ${b.w} × ${b.h} mm</small></button><p>${datesInText(site === 'putnam-creek' ? compact[b.id] : b.note)} ${b.grid ? comparisonText(b.grid) : ''}</p></div>`
const sheet = (s, i) => {
  const g = s.boards.some(b => b.grid)
  const keys = [...new Set([...s.sources, ...s.boards.flatMap(b => b.sources)])]
  const printed = keys.filter(k => !k.endsWith('Photo') && k !== 'tenure').slice(0, 3)
  const drawing = art(s).replaceAll('id="', 'id="' + s.id + '-')
  return `<section class="sheet" id="${s.id}">${top(s.place, i + 2)}
    <div class="title"><h2>${s.title}</h2><b>${s.confidence === 'Photograph' ? 'From photograph' : s.confidence} &nbsp; / &nbsp; ${s.when}</b></div>
    <p class="lead">${s.text}</p>
    <div class="layout">
      <div class="art"><div class="elevation">${drawing}</div><div class="commands">
        <button data-reset>Whole sign</button>${g ? '<button data-grid aria-pressed="false">1977 grid</button>' : ''}
        <a download="${s.id}.svg" href="${uri('svg+xml', art(s))}">Save SVG</a></div>
        <div class="status" aria-live="polite">Reconstructed elevation · dimensions are nominal or estimated</div>
      </div>
      <div class="panels">${s.boards.map(b => panel(b, s.id)).join('')}${(notes[s.id] ?? []).map(([label, n]) => `<div class="row"><strong>${label}</strong><p>${n}</p></div>`).join('')}</div>
      <div class="references">${ref[s.id]}</div>
    </div>
    <div class="citations">${printed.map(k => link(k)).join(' &nbsp; / &nbsp; ')}</div>
    ${foot('Installation date unknown &nbsp; · &nbsp; Historical reference only')}
  </section>`
}

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Forest signs of British Columbia · 1977–2026</title><style>${read('scripts/forest-roads/guide.css')}</style>
<body><nav><a href="#index">Forest signs</a><a href="#timeline">Timeline</a><a href="#sources">Sources</a><a download="BC-Forest-Sign-Register.csv" href="data:text/csv;charset=utf-8,${encodeURIComponent(registerCsv())}">CSV</a><button onclick="print()">Print</button></nav>
<main><section class="cover" id="index">${top('Visual identity and resource roads', 1)}
<h1>Forest signs of<br>British Columbia</h1><div class="years">1977<span>–</span><br>2026</div>
<p>At Putnam Creek, the yellow RR-28 plate overlaps two older signs. The road name, warning and even a seven-digit telephone number survived a change in the radio system.</p>
<div class="strip">${assemblies.map((s, i) => `<a href="#${s.id}"><img src="${uri('svg+xml', art(s))}" alt=""><small>${number(i + 2)} &nbsp; / &nbsp; ${s.title.replace(' FSR', '')}</small></a>`).join('')}</div>
<div class="method"><div><strong>Six studies</strong><p>Four use public photographs. Soo River and Mabel Lake use the reported designs and district records. The register describes 16 components and three additional comparisons from the earlier Harrison East entrance.</p></div>
<div><strong>Reading the evidence</strong><p>Dates identify a design, an administrative decision or a sighting. Installation dates are unknown. Screen colours and substitute lettering are approximate. Use current posted information for travel.</p></div></div>
${foot('Forest Service roads &nbsp; · &nbsp; Design history and reconstruction')}</section>
${assemblies.map(sheet).join('')}
<section id="timeline">${top('Evidence', 8)}<h2>From a grid to a radio network</h2>
<div class="history">${history.map(([date, text, source]) => `<div>${link(source, formatDate(date, {short:true}))}<span>${datesInText(text)}</span></div>`).join('')}</div>
<h3>Road entry and radio signs &nbsp; / &nbsp; ${link('catalog', '22 January 2026 catalogue')}</h3>
<table><thead><tr><th>Function</th><th>Older order form</th><th>Form size in mm</th><th>Revised number</th><th>Catalogue size in mm</th></tr></thead><tbody>
${standards.map(([k, name, code, size, n, ns]) => `<tr><td>${name}</td><td>${link(k,code)}</td><td>${size}</td><td>${n}</td><td>${ns}</td></tr>`).join('')}</tbody></table>
<p class="fine">¹ The 7 January listing describes Fi-008-13c as 1130 × 238 plywood. The stand-alone order form specifies 1200 × 300 aluminum. The comparison follows function. The maintenance form uses Fw-055 for the warning also listed as Fi-055.</p>
${foot('Select a date or form number to open its source.')}</section>
<section id="sources"><h2>Photographs and records</h2><p>${caution} The drawings use TeX Gyre Heros and Roboto Condensed in place of the specified typefaces. Manual drawings are from the BrandKit edition.</p>
<ol>${Object.keys(sources).map(k => '<li>' + link(k) + '</li>').join('')}</ol>
<h3>Harrison East &nbsp; / &nbsp; The earlier entrance</h3><p>${comparison.text}</p><div class="comparison">${comparison.boards.map(b => `<div><b>${b.label}</b><p>${b.note}</p></div>`).join('')}</div></section>
</main><dialog><button onclick="this.parentNode.close()">Close</button><img alt="Enlarged reference" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E"><p></p></dialog>
<script>
const modal=document.querySelector('dialog')
for(const zoom of document.querySelectorAll('.zoom')) zoom.onclick=()=>{
  modal.querySelector('img').src=zoom.querySelector('img').src
  modal.querySelector('p').textContent=zoom.nextElementSibling.textContent
  modal.showModal()
}
const data=${JSON.stringify(Object.fromEntries(studies.map(s => [s.id, s.boards.map(({id,label,x,y,w,h,date,basis})=>({id,label,x,y,w,h,evidence:basis+(date?' · '+formatDate(date):'')}))])))}
for(const sheet of document.querySelectorAll('.sheet')){
  const svg=sheet.querySelector('svg'), full=svg.getAttribute('viewBox'), title=sheet.querySelector('.status'), caption=title.textContent
  const faces=data[sheet.id]
  const grid=sheet.querySelector('[data-grid]')
  const layers=Array.from(svg.children).filter(node=>node.id&&!node.id.endsWith('-grid'))
  const reset=()=>{
    svg.setAttribute('viewBox',full)
    svg.style.removeProperty('aspect-ratio')
    svg.classList.remove('detail')
    layers.forEach(node=>node.style.removeProperty('display'))
    title.textContent=caption
    sheet.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',false))
  }
  sheet.querySelector('[data-reset]').onclick=reset
  for(const item of faces){
    const b=sheet.querySelector('[data-key="'+item.id+'"]')
    const target=document.getElementById(sheet.id+'-face-'+item.id)
    target.style.cursor='pointer'
    b.onclick=target.onclick=()=>{
      const was=b.getAttribute('aria-pressed')==='true'
      reset()
      if(!was){
        b.setAttribute('aria-pressed',true)
        svg.setAttribute('viewBox',[item.x,item.y,item.w,item.h].join(' '))
        svg.style.aspectRatio=item.w+' / '+item.h
        svg.classList.add('detail')
        for(const node of layers){
          if(node!==target&&node.id!==sheet.id+'-hardware-'+item.id)node.style.display='none'
        }
        title.textContent=item.evidence
      }
    }
  }
  if(grid)grid.onclick=()=>{
    const on=grid.getAttribute('aria-pressed')==='false'
    grid.setAttribute('aria-pressed',on)
    document.getElementById(sheet.id+'-grid').setAttribute('display',on?'inline':'none')
    title.textContent=on?'Cyan squares show the 1977 grid. Red marks the manual divider.':caption
  }
  window.addEventListener('beforeprint',()=>{if(grid&&grid.getAttribute('aria-pressed')==='true')grid.click();reset()})
}
</script></body></html>`
writeFileSync(join(output, 'BC-Forest-Signs.html'), html)
writeFileSync(join(output, 'BC-Forest-Sign-Register.csv'), registerCsv())
