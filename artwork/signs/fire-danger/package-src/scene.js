import * as THREE from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {clamp,positionAt,angleAt,transitionPose} from './mechanics.js';

const loader=new SVGLoader();
const paintCache=new Map();
const materials={
 timber:new THREE.MeshStandardMaterial({color:0x82705a,roughness:.94}),
 oldTimber:new THREE.MeshStandardMaterial({color:0x6d695f,roughness:.96}),
 darkTimber:new THREE.MeshStandardMaterial({color:0x45433c,roughness:.96}),
 steel:new THREE.MeshStandardMaterial({color:0xa3aaa8,metalness:.72,roughness:.4}),
 sheet:new THREE.MeshStandardMaterial({color:0xd9dcd4,metalness:.38,roughness:.48}),
 white:new THREE.MeshStandardMaterial({color:0xf2f0e7,roughness:.76}),
 black:new THREE.MeshStandardMaterial({color:0x343a38,metalness:.15,roughness:.75}),
 nylon:new THREE.MeshStandardMaterial({color:0xddd9c7,roughness:.55}),
 hole:new THREE.MeshBasicMaterial({color:0x252e2d})
};
function part(parent,geometry,material,name,xyz=[0,0,0]){
 const m=new THREE.Mesh(geometry,material);m.name=name;m.position.set(...xyz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
function box(parent,size,xyz,material,name){return part(parent,new THREE.BoxGeometry(...size),material,name,xyz);}
function cylinder(parent,r,length,xyz,material,name,sides=16){
 const m=part(parent,new THREE.CylinderGeometry(r,r,length,sides),material,name,xyz);m.rotation.x=Math.PI/2;return m;
}
function washer(parent,outer,inner,depth,xyz,material,name){
 const shape=new THREE.Shape();shape.absarc(0,0,outer,0,Math.PI*2,false);
 const hole=new THREE.Path();hole.absarc(0,0,inner,0,Math.PI*2,true);shape.holes.push(hole);
 const g=new THREE.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:false,curveSegments:12});g.translate(0,0,-depth/2);
 return part(parent,g,material,name,xyz);
}
function hexNut(parent,xyz,nylon=false,name='nut'){
 const shape=new THREE.Shape();for(let i=0;i<6;i++){const a=i*Math.PI/3;const x=.0072*Math.cos(a),y=.0072*Math.sin(a);i?shape.lineTo(x,y):shape.moveTo(x,y);}shape.closePath();
 const hole=new THREE.Path();hole.absarc(0,0,.00335,0,Math.PI*2,true);shape.holes.push(hole);
 const g=new THREE.ExtrudeGeometry(shape,{depth:.005,bevelEnabled:true,bevelSize:.00045,bevelThickness:.0004,bevelSegments:1,steps:1,curveSegments:12});
 const group=new THREE.Group();group.name=name;group.position.set(...xyz);parent.add(group);part(group,g,materials.steel,name+'_hex');
 if(nylon)washer(group,.0064,.0032,.0017,[0,0,.005],materials.nylon,name+'_nylon_insert');return group;
}
function fixedBolt(parent,x,y,z,name='mount'){
 const g=new THREE.Group();g.name=name;g.position.set(x,y,z);parent.add(g);
 cylinder(g,.003,.12,[0,0,-.05],materials.steel,name+'_shaft');washer(g,.010,.0032,.0018,[0,0,.001],materials.steel,name+'_washer');
 cylinder(g,.0062,.004,[0,0,.0045],materials.steel,name+'_hex_head',6);
 hexNut(g,[0,0,-.095],false,name+'_rear_nut');return g;
}
function area(poly){let a=0;for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];a+=p[0]*q[1]-q[0]*p[1];}return a/2;}
function halfPlane(poly,a,b,orientation=1,keepInside=true){
 const result=[],sgn=orientation*(keepInside?1:-1),cross=p=>sgn*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]));
 for(let i=0;i<poly.length;i++){
  const p=poly[i],q=poly[(i+1)%poly.length],dp=cross(p),dq=cross(q),ip=dp>=-1e-7,iq=dq>=-1e-7;
  if(ip)result.push(p);
  if(ip!==iq){const t=dp/(dp-dq);result.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}
 }return result;
}
function clipConvex(poly,clip){const sign=area(clip)>=0?1:-1;for(let i=0;i<clip.length&&poly.length;i++)poly=halfPlane(poly,clip[i],clip[(i+1)%clip.length],sign);return poly;}
function subtractConvex(poly,hole){
 const out=[],sign=area(hole)>=0?1:-1;let remain=poly;
 for(let i=0;i<hole.length&&remain.length;i++){const a=hole[i],b=hole[(i+1)%hole.length],outside=halfPlane(remain,a,b,sign,false);if(outside.length>=3&&Math.abs(area(outside))>1e-7)out.push(outside);remain=halfPlane(remain,a,b,sign,true);}
 return out;
}
const rectangle=r=>[[r[0],r[1]],[r[0]+r[2],r[1]],[r[0]+r[2],r[1]+r[3]],[r[0],r[1]+r[3]]];
function circlePoly(x,y,r,n=16){return Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n)]);}
function hasPoint(poly,x,y){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;}return inside;}

/** Apply the SVG's convex clip masks in SVG coordinates before constructing meshes. */
function clipMasksFor(node,xml,cache){
 const masks=[];
 for(let n=node;n&&n.tagName!=='svg';n=n.parentElement){
  const attr=n.getAttribute?.('clip-path');if(!attr||!attr.startsWith('url(#'))continue;
  const id=attr.slice(5,-1),key=id+'|'+ancestorTransforms(n);
  if(!cache.has(key)){
   const def=[...xml.querySelectorAll('clipPath')].find(e=>e.id===id);
   if(!def){cache.set(key,[]);continue;}
   const wrapped=`<svg xmlns="http://www.w3.org/2000/svg"><g transform="${ancestorTransforms(n)}">${def.innerHTML}</g></svg>`;
   const paths=loader.parse(wrapped).paths;
   const polys=paths.flatMap(p=>SVGLoader.createShapes(p).map(s=>s.getPoints(12).map(p=>[p.x,p.y])));
   cache.set(key,polys);
  }masks.push(...cache.get(key));
 }return masks;
}
function ancestorTransforms(node){const out=[];for(let n=node;n;n=n.parentElement){const t=n.getAttribute?.('transform');if(t)out.unshift(t);}return out.join(' ');}
function affineFor(node){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform',ancestorTransforms(node));const m=g.transform.baseVal.consolidate()?.matrix;return m?new THREE.Matrix3().set(m.a,m.c,m.e,m.b,m.d,m.f,0,0,1):new THREE.Matrix3();}
function flattenViewports(xml){
 for(const n of [...xml.querySelectorAll('svg')].reverse()){
  if(n===xml.documentElement)continue;const vb=(n.getAttribute('viewBox')||'0 0 1 1').split(/[ ,]+/).map(Number),w=parseFloat(n.getAttribute('width')||vb[2]),h=parseFloat(n.getAttribute('height')||vb[3]),x=parseFloat(n.getAttribute('x')||0),y=parseFloat(n.getAttribute('y')||0),pa=n.getAttribute('preserveAspectRatio')||'xMidYMid meet';
  let sx=w/vb[2],sy=h/vb[3],dx=0,dy=0;if(!pa.startsWith('none')){sx=sy=pa.includes('slice')?Math.max(sx,sy):Math.min(sx,sy);dx=pa.includes('xMax')?w-vb[2]*sx:pa.includes('xMin')?0:(w-vb[2]*sx)/2;dy=pa.includes('YMax')?h-vb[3]*sy:pa.includes('YMin')?0:(h-vb[3]*sy)/2;}
  const g=xml.createElementNS('http://www.w3.org/2000/svg','g');for(const a of [...n.attributes])if(!['x','y','width','height','viewBox','preserveAspectRatio','xmlns','transform'].includes(a.name))g.setAttribute(a.name,a.value);
  g.setAttribute('transform',(n.getAttribute('transform')||'')+` translate(${x+dx} ${y+dy}) scale(${sx} ${sy}) translate(${-vb[0]} ${-vb[1]})`);while(n.firstChild)g.appendChild(n.firstChild);n.replaceWith(g);
 }
}
function gradientColor(x){
 const stops=[[0,0x1857a4],[.25,0x719648],[.5,0xd7c45b],[.75,0xdb7045],[1,0xbf2530]];
 x=clamp(x);let i=Math.min(3,Math.floor(x*4)),t=(x-stops[i][0])/.25;
 const a=stops[i][1],b=stops[i+1][1];
 const r=((a>>16)&255)*(1-t)+((b>>16)&255)*t,g=((a>>8)&255)*(1-t)+((b>>8)&255)*t,bl=(a&255)*(1-t)+(b&255)*t;
 return new THREE.Color().setRGB(r/255,g/255,bl/255,THREE.SRGBColorSpace);
}

/** Filled artwork becomes triangulated geometry, never a photograph or canvas texture. */
function vectorMeshes(svg,{scale,anchor=[0,0],clip=null,holes=[],depth=0,mountHole=null,coverMountHole=false,name='vector_face'}={}){
 if(!svg)return new THREE.Group();
 const xml=new DOMParser().parseFromString(svg,'image/svg+xml');
 flattenViewports(xml);
 xml.querySelectorAll('[data-role="supports"]').forEach(n=>n.remove());
 xml.querySelectorAll('*').forEach(n=>{if((n.getAttribute('fill')||'').startsWith('url(')||/fill\s*:\s*url\(/.test(n.getAttribute('style')||'')){n.setAttribute('data-vector-gradient','true');n.setAttribute('fill','#ffffff');if(n.hasAttribute('style'))n.setAttribute('style',n.getAttribute('style').replace(/fill\s*:\s*url\([^)]*\)/g,'fill:#ffffff'));}});
 const parsed=loader.parse(new XMLSerializer().serializeToString(xml.documentElement));
 const group=new THREE.Group();group.name=name;const buckets=new Map(),maskCache=new Map();let layer=0;
 const masks=clip?[rectangle(clip)]:[];
 const holePolys=holes.map(h=>circlePoly(...h));
 function paintMaterial(key,color,opacity,gradient=false){
  if(!paintCache.has(key))paintCache.set(key,new THREE.MeshStandardMaterial({color:gradient?0xffffff:color,vertexColors:gradient,roughness:.8,metalness:0,opacity,transparent:opacity<1,side:THREE.FrontSide}));
  return paintCache.get(key);
 }
 function consume(geometry,color,opacity,gradient=false,pathMasks=[],zlayer=0){
  const raw=geometry.index?geometry.toNonIndexed():geometry,arr=raw.attributes.position.array;
  const positions=[],colours=[];
  if(depth){
   // Extrusion includes front, back and edge normals, with the SVG y axis reversed.
   for(let i=0;i<arr.length;i+=9){for(const k of [0,6,3]){positions.push((arr[i+k]-anchor[0])*scale,-(arr[i+k+1]-anchor[1])*scale,arr[i+k+2]*scale-depth);}}
  }else{
   for(let i=0;i<arr.length;i+=9){
    let polys=[[[arr[i],arr[i+1]],[arr[i+3],arr[i+4]],[arr[i+6],arr[i+7]]]];
    for(const mask of [...masks,...pathMasks])polys=polys.map(p=>clipConvex(p,mask)).filter(p=>p.length>=3);
    for(const hole of holePolys){
     const minX=Math.min(...hole.map(p=>p[0])),maxX=Math.max(...hole.map(p=>p[0])),minY=Math.min(...hole.map(p=>p[1])),maxY=Math.max(...hole.map(p=>p[1]));
     polys=polys.flatMap(p=>p.every(q=>q[0]<minX)||p.every(q=>q[0]>maxX)||p.every(q=>q[1]<minY)||p.every(q=>q[1]>maxY)?[p]:subtractConvex(p,hole));
    }
    if(gradient)polys=polys.flatMap(p=>{const out=[],lo=Math.max(0,Math.floor(Math.min(...p.map(q=>q[0]))/1000*64)),hi=Math.min(63,Math.floor(Math.max(...p.map(q=>q[0]))/1000*64));for(let i=lo;i<=hi;i++){const sliced=clipConvex(p,rectangle([i*1000/64,-10000,1000/64,20000]));if(sliced.length>=3)out.push(sliced);}return out;});
    for(const poly of polys)for(let k=1;k<poly.length-1;k++){
     const tri=area(poly)>=0?[poly[0],poly[k+1],poly[k]]:[poly[0],poly[k],poly[k+1]];
     for(const p of tri){positions.push((p[0]-anchor[0])*scale,-(p[1]-anchor[1])*scale,zlayer);const c=gradient?gradientColor(p[0]/1000):color;colours.push(c.r,c.g,c.b,opacity);}
    }
   }
  }
  if(!positions.length)return;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.computeVertexNormals();
  if(!depth)g.setAttribute('color',new THREE.Float32BufferAttribute(colours,4));
  const key=depth?color.getHexString()+'_'+opacity+'_solid':'ordered_vector_paint';
  if(!buckets.has(key))buckets.set(key,{geometries:[],material:depth?paintMaterial(key,color,opacity,false):new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.84,metalness:0,transparent:true,depthWrite:false,side:THREE.FrontSide})});buckets.get(key).geometries.push(g);
  if(raw!==geometry)raw.dispose();geometry.dispose();
 }
 for(const path of parsed.paths){
  const st=path.userData.style,node=path.userData.node;
  if(st.visibility==='hidden'||st.display==='none')continue;
  const opacity=Number(st.opacity??1),fillOpacity=opacity*Number(st.fillOpacity??1),strokeOpacity=opacity*Number(st.strokeOpacity??1);
  const pathMasks=clipMasksFor(node,parsed.xml,maskCache),zlayer=(++layer)*.000004;
  if(st.fill!=='none'&&fillOpacity>0){
   const shapes=SVGLoader.createShapes(path),gradient=node.getAttribute('data-vector-gradient')==='true';
   for(const shape of shapes){
    if(depth&&mountHole){const pts=shape.getPoints(16);if(hasPoint(pts,mountHole[0],mountHole[1])&&!shape.holes.some(h=>hasPoint(h.getPoints(16),mountHole[0],mountHole[1]))){const h=new THREE.Path();h.absarc(mountHole[0],mountHole[1],mountHole[2],0,Math.PI*2,true);shape.holes.push(h);}}
    const geometry=depth?new THREE.ExtrudeGeometry(shape,{depth:depth/scale,bevelEnabled:false,steps:1,curveSegments:10}):new THREE.ShapeGeometry(shape,10);
    consume(geometry,path.color,fillOpacity,gradient,pathMasks,zlayer);
   }
  }
  if(st.stroke&&st.stroke!=='none'&&strokeOpacity>0&&!depth){
   const mat=affineFor(node),inv=mat.clone().invert(),unscaled=node.getAttribute('vector-effect')==='non-scaling-stroke';
   for(const sub of path.subPaths){
    const points=sub.getPoints(10).map(p=>unscaled?p:p.clone().applyMatrix3(inv));const g=SVGLoader.pointsToStroke(points,st);
    if(g){if(!unscaled){const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=new THREE.Vector2(p.getX(i),p.getY(i)).applyMatrix3(mat);p.setXY(i,v.x,v.y);}}consume(g,new THREE.Color(st.stroke),strokeOpacity,false,pathMasks,zlayer+.000001);}
   }
  }
 }
 for(const [key,b] of buckets){const g=mergeGeometries(b.geometries,false);const m=part(group,g,b.material,name+'_'+key);m.castShadow=!!depth;m.receiveShadow=true;b.geometries.forEach(g=>g.dispose());}
 if(depth){
  // A real plate and an ordered face layer retain all original SVG strokes.
  // The former solid-only conversion silently lost the pointer's dark outline.
  const face=vectorMeshes(svg,{scale,anchor,clip,holes:[...holes,...(mountHole&&!coverMountHole?[mountHole]:[])],name:name+'_surface'});face.position.z=.0003;
  face.traverse(o=>{if(!o.isMesh)return;const c=o.geometry.attributes.color;let opaque=true;for(let i=0;i<c.count;i++)if(c.getW(i)<.999999){opaque=false;break;}if(opaque){o.material.transparent=false;o.material.depthWrite=true;}else o.renderOrder=20;});group.add(face);
 }
 group.userData={artwork:'Triangulated SVG paths',rasterTextures:0};return group;
}

function timberGrain(parent,width,height,depth,colour=0x625340){
 const mat=new THREE.MeshStandardMaterial({color:colour,roughness:1});
 for(let i=0;i<4;i++){
  const points=[];for(let j=0;j<7;j++)points.push(new THREE.Vector3((i/3-.5)*width*.65+Math.sin(i*2+j)*width*.035,(j/6-.5)*height,depth/2+.0005));
  const curve=new THREE.CatmullRomCurve3(points);part(parent,new THREE.TubeGeometry(curve,12,.0007,3,false),mat,'timber_grain_'+i);
 }
}
function chain(parent,from,to,name){
 const dist=from.distanceTo(to),count=Math.max(3,Math.round(dist/.017)),g=new THREE.Group();g.name=name;parent.add(g);
 for(let i=0;i<count;i++){
  const t=i/(count-1),p=from.clone().lerp(to,t);const m=part(g,new THREE.TorusGeometry(.0062,.00165,5,12),materials.steel,name+'_link_'+i,p.toArray());m.scale.y=1.3;if(i%2)m.rotation.y=Math.PI/2;
 }return g;
}

export function createInstallation(spec,assets){
 const model=new THREE.Group();model.name='installation_'+spec.id.replaceAll('-','_');
 model.userData={variant:spec.id,source:spec.sourceUrl,evidenceDate:spec.dateLabel,units:'metres',dimensionEvidence:spec.scaleNote,mechanism:spec.mechanism,construction:'Interpretive model. See mechanical evidence manifest.'};
 const parts={};const s=spec.scale,svgH=spec.svgHeight,svgW=spec.svgWidth,top=spec.clearance+svgH*s;
 const world=(x,y,z=0)=>new THREE.Vector3((x-svgW/2)*s,top-y*s,z);
 const support=new THREE.Group();support.name='posts_and_crossmembers';model.add(support);parts.support=support;
 const postDepth=spec.posts.includes('steel')?.065:.115;
 const postHeight=top-(spec.postTopY??0)*s+(spec.postTopY==null?.07:0);
 spec.postX.forEach((x,i)=>{
  const group=new THREE.Group();group.name='post_'+i;group.position.copy(world(x,0,-.115));group.position.y=postHeight/2-.05;support.add(group);
  if(spec.posts.startsWith('round-')){const radius=spec.postWidthSvg?spec.postWidthSvg*s/2:null;part(group,new THREE.CylinderGeometry(radius||(spec.posts==='round-steel'?.035:.061),radius||(spec.posts==='round-steel'?.035:.070),postHeight+.1,16),spec.posts==='round-steel'?materials.steel:materials.darkTimber,'round_post_'+i);}
  else{
   const width=spec.postWidthSvg?spec.postWidthSvg*s:spec.posts.includes('steel')?.064:.115,mat=spec.posts.includes('steel')?materials.steel:spec.posts==='white-timber'?materials.white:spec.posts==='dark-timber'?materials.darkTimber:spec.id==='fire-day-1938'?materials.oldTimber:materials.timber;
   box(group,[width,postHeight+.1,postDepth],[0,0,0],mat,'post_body_'+i);
   if(spec.posts.includes('steel')){
    box(group,[width+.004,.006,postDepth+.004],[0,postHeight/2+.003,0],materials.steel,'post_cap_'+i);
    if(spec.posts==='perforated-steel')for(let j=0;j<Math.floor(postHeight/.05);j++){const dot=part(group,new THREE.CircleGeometry(.0045,10),materials.hole,'perforation_'+i+'_'+j,[0,-postHeight/2+j*.05,postDepth/2+.0004]);dot.castShadow=false;}
   }else if(spec.posts!=='white-timber')timberGrain(group,width,postHeight+.1,postDepth);
  }
  // Foundations are not established by the photographs. Posts continue below
  // the ground plane; no invented above-ground concrete plinth is displayed.
 });
 if(spec.frameTop){
  const left=Math.min(...spec.postX),right=Math.max(...spec.postX),p=world((left+right)/2,spec.frameTop.y,-.115);
  box(support,[(right-left+spec.postWidthSvg)*s,spec.frameTop.height*s,postDepth],p.toArray(),materials.darkTimber,'photographed_top_crossbar');
 }
 const allPanelHolder=new THREE.Group();allPanelHolder.name='panel_assembly';model.add(allPanelHolder);parts.panels=allPanelHolder;
 const migrationHoles=spec.id==='migration-2022'?[...spec.centres.map(x=>[x,spec.mountY,spec.drill/(2*s)]),[21.301583184,20.053507487,2.5],[939.946085612,20.053507487,2.5],[21.301583184,367.553507487,2.5],[939.946085612,367.553507487,2.5],[21.301583184,699.422607422,2.5],[939.946085612,699.422607422,2.5]]:[];
 // All ten hole centres come from the original nonprinting drill-hole layer.
 function makePanel(rect,index,svg=assets.staticSvg,parent=allPanelHolder,material=null,thickness=spec.thickness){
  const [x,y,w,h]=rect,cx=x+w/2,cy=y+h/2;const panel=new THREE.Group();panel.name='panel_'+index;panel.position.copy(world(cx,cy));parent.add(panel);
  const width=w*s,height=h*s,shape=new THREE.Shape(),r=Math.min(spec.panelRadiusSvg||0,w/2,h/2)*s;
  if(r){const l=-width/2,rr=width/2,b=-height/2,t=height/2;shape.moveTo(l+r,b);shape.lineTo(rr-r,b);shape.quadraticCurveTo(rr,b,rr,b+r);shape.lineTo(rr,t-r);shape.quadraticCurveTo(rr,t,rr-r,t);shape.lineTo(l+r,t);shape.quadraticCurveTo(l,t,l,t-r);shape.lineTo(l,b+r);shape.quadraticCurveTo(l,b,l+r,b);}
  else{shape.moveTo(-width/2,-height/2);shape.lineTo(width/2,-height/2);shape.lineTo(width/2,height/2);shape.lineTo(-width/2,height/2);shape.closePath();}
  for(const [hx,hy,hr] of migrationHoles)if(hx>=x&&hx<=x+w&&hy>=y&&hy<=y+h){const hole=new THREE.Path();hole.absarc((hx-cx)*s,-(hy-cy)*s,hr*s,0,2*Math.PI,true);shape.holes.push(hole);}
  const bodyGeom=new THREE.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:false,curveSegments:10});bodyGeom.translate(0,0,-thickness);
  const back=material||spec.material==='painted timber'?materials.white:materials.sheet;
  part(panel,bodyGeom,material||back,'panel_body_'+index);
  const art=vectorMeshes(svg,{scale:s,anchor:[cx,cy],clip:rect,holes:migrationHoles,name:'vector_artwork_'+index});art.position.z=.001;panel.add(art);parts['art_'+index]=art;
  panel.userData={rectSvg:rect,thicknessMetres:thickness};return panel;
 }
 spec.panels.forEach((rect,i)=>{
  const panel=makePanel(rect,i,assets.staticSvg,allPanelHolder,spec.id==='queen-charlotte-2008'&&i===1?materials.darkTimber:null,spec.id==='queen-charlotte-2008'&&i===0?.003:spec.thickness);
  if(spec.id==='fire-day-1938')parts.notice=panel;
  const [x,y,w,h]=rect;
  const crossY=spec.id==='migration-2022'?[20.053507487,367.553507487,699.422607422]:h<40?[y+h/2]:[y+18,y+h-18];
  crossY.forEach((py,k)=>{
   const p=world(x+w/2,py,-.058),span=Math.max(...spec.postX)-Math.min(...spec.postX),raisedTopper=spec.panels.length>1&&i===0&&spec.postTopY>y;
   const railWidth=spec.frontFixings===false?Math.max(w*.84,raisedTopper?0:span):w;box(support,[railWidth*s,.038,.045],p.toArray(),spec.posts.includes('steel')?materials.steel:materials.timber,'rear_crossmember_'+i+'_'+k);
   // Rear studs bridge the panel-to-rail gap without adding unsupported dots
   // to the photographed face. Their construction is explicitly interpretive.
   if(spec.id!=='migration-2022'&&spec.frontFixings===false)[x+w*.15,x+w*.85].forEach((px,j)=>{
    const g=new THREE.Group();g.name='inferred_rear_panel_mount_'+i+'_'+k+'_'+j;g.position.copy(world(px,py,-spec.thickness));g.userData.inferred=true;allPanelHolder.add(g);
    cylinder(g,.003,.096,[0,0,-.046],materials.steel,g.name+'_stud');
    washer(g,.008,.0032,.002,[0,0,-.083+spec.thickness],materials.steel,g.name+'_washer');
    hexNut(g,[0,0,-.091+spec.thickness],false,g.name+'_nut');
   });
  });
  [[x+Math.min(24,w*.08),y+18],[x+w-Math.min(24,w*.08),y+18],[x+Math.min(24,w*.08),y+h-18],[x+w-Math.min(24,w*.08),y+h-18]].forEach(([px,py],k)=>{
   if(spec.id==='migration-2022'||spec.frontFixings===false)return;
   const g=fixedBolt(allPanelHolder,...world(px,py,.005).toArray(),'panel_fixing_'+i+'_'+k);g.userData.inferred=true;
  });
 });
 if(spec.postTopY>0&&spec.panels.length>1){
  const upper=spec.panels[0],lower=spec.panels[1],from=upper[1]+20,to=lower[1]+100;
  [upper[0]+upper[2]*.25,upper[0]+upper[2]*.75].forEach((x,i)=>box(support,[.026,(to-from)*s,.008],world(x,(from+to)/2,-.073).toArray(),materials.steel,'inferred_rear_panel_link_'+i));
 }
 if(spec.id==='migration-2022')migrationHoles.slice(4).forEach(([x,y],i)=>fixedBolt(allPanelHolder,...world(x,y,.005).toArray(),'perimeter_fixing_'+i));
 if(spec.roof){
  const roof=new THREE.Group();roof.name='illustrative_weather_cap';roof.position.set(0,top+.14,-.08);support.add(roof);
  const a=box(roof,[spec.width+.35,.028,.28],[0,0,.12],materials.darkTimber,'roof_front');a.rotation.x=.22;
  const b=box(roof,[spec.width+.35,.028,.28],[0,0,-.12],materials.darkTimber,'roof_rear');b.rotation.x=-.22;
 }
 let marker=null,fastener=null;
 const baseAnchor=spec.pivot||[spec.centres?.[spec.reference]||0,spec.mountY||0];
 if(assets.pointerSvg){
  marker=new THREE.Group();marker.name='danger_marker_joint';marker.userData={interactive:'danger',jointType:spec.mechanism,positions:spec.labels.map(l=>l.id)};model.add(marker);parts.marker=marker;
  const rearMount=spec.markerFastener==='rear';
  const body=vectorMeshes(assets.pointerSvg,{scale:s,anchor:baseAnchor,depth:spec.id==='migration-2022'?.002:.0024,mountHole:spec.id==='migration-2022'?null:[...baseAnchor,.0033/s],coverMountHole:rearMount,name:'separate_pointer_plate'});
  body.traverse(o=>{if(o.isMesh)o.userData={interactive:'danger'};});marker.add(body);
  fastener=new THREE.Group();fastener.name='moving_fastener_assembly';model.add(fastener);parts.fastener=fastener;
  const bolt=new THREE.Group();bolt.name='moving_bolt';fastener.add(bolt);parts.bolt=bolt;
  cylinder(bolt,.0030,rearMount?.060:.070,[0,0,rearMount?-.037:-.030],materials.steel,'bolt_shaft');
  cylinder(bolt,.0063,.004,[0,0,rearMount?-.058:.003],materials.steel,'bolt_hex_head',6);
  washer(bolt,.0095,.0033,.0017,[0,0,rearMount?-.055:0],materials.steel,rearMount?'concealed_retainer_washer':'front_washer');
  for(let i=0;i<8;i++)washer(bolt,.00318,.00275,.00045,[0,0,-.011-i*.0035],materials.steel,'thread_ring_'+i);
  const nut=hexNut(fastener,[0,0,-.032],spec.id==='migration-2022','rear_nut');parts.nut=nut;
  parts.backWasher=washer(fastener,.0095,.0033,.0017,[0,0,-.008],materials.steel,'rear_washer');
  if(spec.mechanism==='pivot'){
   cylinder(model,.012,.015,world(...spec.pivot,-.011).toArray(),materials.steel,'fixed_pivot_bushing');
   const stop=new THREE.Group();stop.name='inferred_pointer_travel_stops';model.add(stop);parts.stops=stop;
   const radius=spec.id==='vernon-2025'?.105:.065;[angleAt(0)+.1,angleAt(3)-.1].forEach((a,i)=>{const p=world(...spec.pivot,-.035);p.x+=Math.cos(a)*radius;p.y+=Math.sin(a)*radius;cylinder(stop,.004,.018,p.toArray(),materials.steel,'travel_stop_'+i);});
  }else if(spec.mechanism==='slider'){
   const y=spec.railY,lo=spec.centres[0]-68,hi=spec.centres.at(-1)+68,mid=(lo+hi)/2;
   const rail=new THREE.Group();rail.name='horizontal_guide';rail.position.copy(world(mid,y,.015));model.add(rail);parts.rail=rail;
   box(rail,[(hi-lo)*s,.012,.013],[0,0,0],materials.steel,'guide_channel_back');
   box(rail,[(hi-lo)*s,.003,.009],[0,.007,.009],materials.steel,'guide_upper_lip');box(rail,[(hi-lo)*s,.003,.009],[0,-.007,.009],materials.steel,'guide_lower_lip');
   [-1,1].forEach((a,i)=>box(rail,[.009,.02,.022],[a*((hi-lo)*s/2),0,.004],materials.black,'guide_end_stop_'+i));
   const carriage=box(marker,[.035,.010,.012],[0,-(y-spec.mountY)*s,.002],materials.black,'captive_slider_carriage');carriage.userData.interactive='danger';
  }else if(spec.id!=='migration-2022'&&!rearMount){
   spec.centres.forEach((x,i)=>{const p=world(x,spec.mountY,.002);washer(model,.005,.0032,.001,p.toArray(),materials.steel,'inferred_marker_seat_'+i);});
  }
 }
 let water=null;
 if(assets.waterSvg&&spec.water){
  water=new THREE.Group();water.name='water_marker_joint';water.userData.interactive='water';model.add(water);parts.water=water;
  const anchor=[spec.water.centres[spec.water.reference],spec.water.mountY];water.add(vectorMeshes(assets.waterSvg,{scale:s,anchor,depth:.002,name:'water_marker_plate'}));
  water.traverse(o=>{if(o.isMesh)o.userData.interactive='water';});
  spec.water.centres.forEach((x,i)=>washer(model,.0045,.0025,.001,world(x,spec.water.mountY,.003).toArray(),materials.steel,'water_marker_seat_'+i));
 }
 let ban=null,banRest=null;
 if(spec.banRect&&assets.banSvg){
  const [x,y,w,h]=spec.banRect;
  ban=new THREE.Group();ban.name='independent_ban_panel_joint';banRest=world(x+w/2,spec.banType==='chains'?417:y,spec.banType==='insert'?.009:0);ban.position.copy(banRest);model.add(ban);parts.ban=ban;
  const board=makePanel(spec.banRect,'independent_ban',assets.banSvg,ban,materials.white,.012);board.position.copy(world(x+w/2,y+h/2,banRest.z).sub(banRest));
  if(spec.banType==='chains'){
   const chainGroup=new THREE.Group();chainGroup.name='closure_suspension_chains';ban.add(chainGroup);parts.chains=chainGroup;
   [169,1031].forEach((cx,i)=>{chain(chainGroup,world(cx,417,.009).sub(banRest),world(cx,500,.009).sub(banRest),'chain_'+i);washer(ban,.009,.005,.003,world(cx,500,.003).sub(banRest).toArray(),materials.steel,'panel_eye_'+i);washer(model,.009,.005,.003,world(cx,417,.009).toArray(),materials.steel,'fixed_suspension_eye_'+i);});
  }else{
   [x+28,x+w-28].forEach((px,i)=>fixedBolt(ban,(px-x-w/2)*s,-Math.min(20,h/2)*s,.005,'ban_fixing_'+i));
   if(spec.banType==='insert')[-1,1].forEach((a,i)=>box(model,[.012,h*s+.03,.026],world(x+w/2+a*(w/2+3),y+h/2,.006).toArray(),materials.steel,'ban_insert_channel_'+i));
  }
 }
 const pose={q:spec.reference,release:0,lift:0,waterQ:spec.water?.reference||0,waterLift:0,banPresent:1,noticePresent:1,swing:0,explode:0};
 function applyPose(next={}){
  Object.assign(pose,next);pose.q=clamp(pose.q,0,Math.max(0,spec.labels.length-1));pose.explode=clamp(pose.explode);const e=pose.explode;
  allPanelHolder.position.z=e*.23;support.position.z=-e*.18;
  if(marker){
   const xy=spec.pivot||[positionAt(spec.centres,pose.q),spec.mountY];marker.position.copy(world(...xy,.009+pose.lift*.055+e*.52));
   marker.rotation.z=spec.mechanism==='pivot'?angleAt(pose.q)-angleAt(spec.reference):0;
   fastener.position.copy(world(...xy,e*.23));
   const captive=spec.mechanism==='pivot'||spec.mechanism==='slider';
   const rearMount=spec.markerFastener==='rear';
   parts.bolt.position.z=.014+(captive?0:pose.release*(rearMount?-.04:.07))+e*(rearMount?-.3:.55);parts.bolt.rotation.z=captive?0:pose.release*Math.PI*6;
   parts.nut.position.z=-.034-pose.release*(captive?.003:.055)-e*.2;parts.nut.rotation.z=-pose.release*Math.PI*(captive?1:8);
   parts.backWasher.position.z=-.008-pose.release*(captive?.001:.045)-e*.12;
   if(parts.rail)parts.rail.position.z=.015+e*.35;
  }
  if(water)water.position.copy(world(positionAt(spec.water.centres,clamp(pose.waterQ,0,3)),spec.water.mountY,.012+pose.waterLift*.04+e*.46));
  if(ban){
   const detached=1-clamp(pose.banPresent),restHeight=(spec.banRect[3]+(spec.banType==='chains'?spec.banRect[1]-417:0)+spec.banRect[2]*.5*Math.sin(.12))*s+.05;ban.position.copy(banRest);ban.position.x+=detached*(spec.width*.62);ban.position.y+=(restHeight-banRest.y)*detached;ban.position.z+=e*.30+detached*.25;
   ban.rotation.x=detached*-.18+(spec.banType==='chains'?pose.swing*Math.PI/180:0);ban.rotation.z=detached*-.12;
   if(parts.chains)parts.chains.visible=true;
  }
  if(parts.notice){const detached=1-clamp(pose.noticePresent);const r=spec.panels[0];parts.notice.position.copy(world(r[0]+r[2]/2,r[1]+r[3]/2));parts.notice.position.x+=detached*.65;parts.notice.position.y-=detached*.55;parts.notice.position.z+=detached*.32;parts.notice.rotation.x=detached*-.23;parts.notice.rotation.z=detached*-.16;}
  return pose;
 }
 applyPose();
 const bounds=new THREE.Box3().setFromObject(model);
 function motionClip(){
  if(!marker)return null;
  const times=[],positions=[],quaternions=[],fastenerPositions=[],boltPositions=[],boltQuats=[],nutPositions=[],nutQuats=[],washerPositions=[];let time=0,q=spec.reference;
  const current={...pose};
  const sequence=[...spec.labels.keys(),spec.reference];
  for(const target of sequence){
   for(let k=times.length?1:0;k<=24;k++){const t=k/24,p=transitionPose(spec.mechanism,q,target,t);applyPose({...p,explode:0});times.push(time+t*2.4);positions.push(...marker.position.toArray());quaternions.push(...marker.quaternion.toArray());fastenerPositions.push(...fastener.position.toArray());boltPositions.push(...parts.bolt.position.toArray());boltQuats.push(...parts.bolt.quaternion.toArray());nutPositions.push(...parts.nut.position.toArray());nutQuats.push(...parts.nut.quaternion.toArray());washerPositions.push(...parts.backWasher.position.toArray());}
   time+=2.4;q=target;
  }
  applyPose(current);
  return new THREE.AnimationClip('Operate_all_danger_positions',time,[new THREE.VectorKeyframeTrack(marker.name+'.position',times,positions),new THREE.QuaternionKeyframeTrack(marker.name+'.quaternion',times,quaternions),new THREE.VectorKeyframeTrack(fastener.name+'.position',times,fastenerPositions),new THREE.VectorKeyframeTrack(parts.bolt.name+'.position',times,boltPositions),new THREE.QuaternionKeyframeTrack(parts.bolt.name+'.quaternion',times,boltQuats),new THREE.VectorKeyframeTrack(parts.nut.name+'.position',times,nutPositions),new THREE.QuaternionKeyframeTrack(parts.nut.name+'.quaternion',times,nutQuats),new THREE.VectorKeyframeTrack(parts.backWasher.name+'.position',times,washerPositions)]);
 }
 return {root:model,spec,parts,pose,world,applyPose,bounds,motionClip};
}

