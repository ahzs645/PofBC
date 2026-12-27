// Extracts glyph outlines from open-licensed (OFL/Apache) fonts into one table, so emblem text is pure path geometry.
import opentype from 'opentype.js'; import fs from 'fs';
const F={ // key: [package, weight]
ar:['arimo',700],ar4:['arimo',400],ab:['archivo-black',400],an:['archivo-narrow',700],at:['anton',400],os:['oswald',600],rc:['roboto-condensed',700],
bc:['barlow-condensed',600],ba:['barlow',700],mo:['montserrat',700],ro:['rokkitt',700],rs:['roboto-slab',700],al:['alfa-slab-one',400],ho:['holtwood-one-sc',400],
gr:['graduate',400],ci:['cinzel',700],af:['abril-fatface',400],ka:['kaushan-script',400],pa:['pacifico',400],qu:['questrial',400],mi:['michroma',400],bo:['bowlby-one',400],
me:['metamorphous',400],am:['almendra',700],lb:['libre-baskerville',700],pf:['playfair-display',700],ti:['tinos',700],ti4:['tinos',400],ch:['chango',400],cd:['caesar-dressing',400],
ul:['ultra',400],lg:['league-gothic',400],fj:['fjalla-one',400],ma:['marcellus-sc',400],od:['old-standard-tt',700]};
const S="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&.,'’“”\"-–·•/:!ÀàəƏ ";
const out={};
for(const[k,[p,w]]of Object.entries(F)){
  const dir="node_modules/.ttf/"; // woff2 files unpacked with fontTools
  const load=s=>{const f=[w,400,700].map(w=>dir+`${p}-${s}-${w}-normal.ttf`).find(f=>fs.existsSync(f));if(!f)return null;const b=fs.readFileSync(f);return opentype.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
  const L=load('latin'),X=load('latin-ext'),V=load('vietnamese');if(!L){console.log('missing',p,fs.existsSync(dir)&&fs.readdirSync(dir).slice(0,5));continue}const u=1000/L.unitsPerEm;const g={};
  for(const c of S){let f=[L,X,V].find(f=>f&&f.charToGlyphIndex(c)>0);if(!f)continue;const G=f.charToGlyph(c);const s=1000/f.unitsPerEm;
    const d=G.getPath(0,0,1000).commands.map(q=>q.type+['x1','y1','x2','y2','x','y'].filter(z=>q[z]!==undefined).map(z=>Math.round(q[z])).join(' ')).join('');
    g[c]=[Math.round(G.advanceWidth*s),d];}
  const kern={};const caps="ABCDEFGHIJKLMNOPQRSTUVWXYZaeo.'";for(const a of caps)for(const b of caps){const A=L.charToGlyph(a),B=L.charToGlyph(b);let v=0;try{v=L.getKerningValue(A,B)*u}catch{}if(Math.abs(v)>8)kern[a+b]=Math.round(v)}
  const bb=L.charToGlyph('H').getBoundingBox();out[k]={name:`${p} ${w}`,cap:Math.round(bb.y2*u),g,k:kern};
}
fs.writeFileSync('src/fonts.json',JSON.stringify(out));
for(const k in out)process.stdout.write(`${k}:${Object.keys(out[k].g).length}/${out[k].cap}/${Object.keys(out[k].k).length} `);
console.log(fs.statSync('src/fonts.json').size, [...S].filter(c=>!out.ab.g[c]), 'schwa in:',Object.keys(out).filter(k=>out[k].g['ə']).join());
