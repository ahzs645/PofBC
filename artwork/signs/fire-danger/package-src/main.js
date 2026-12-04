import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {installations} from './installations.js';
import {createInstallation} from './scene.js';
import {clamp,ease,lerp,transitionPose,positionAt} from './mechanics.js';
import packed from '../data/art-packed.json';
import references from '../data/references.json';
import historical from '../data/mechanics-historical.json';
import modern from '../data/mechanics-modern.json';
import overlays from '../data/overlays.json';

const root=document.getElementById('bc-fire-danger-3d');
const $=id=>root.querySelector('#'+id);
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const state={index:installations.findIndex(v=>v.id==='firesmart-dial-2022'),gallery:false,display:'model',busy:false,unlocked:false,phase:'Secured',exploded:0,playing:false,cycling:false};
let assets,renderer,scene,camera,controls,current,motion=null,cameraTween=null,dirty=true,playTimer=null,cycleTimer=null,drag=null,ready=false;
const cache=new Map();
const getSpec=()=>installations[state.index];
function evidenceFor(id){
 const items=historical.variants||historical.installations||historical.records||[];
 return Array.isArray(items)?items.find(v=>v.id===id)||{}:items[id]||historical[id]||{};
}
async function unpack(){
 const bytes=Uint8Array.from(atob(packed.gzipBase64),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return JSON.parse(await new Response(stream).text());
}
function fail(e){$('fd3-error').hidden=false;$('fd3-error').textContent='The 3D view could not start in this browser. '+(e?.message||e);$('fd3-loading').hidden=true;console.error(e);}
function getModel(id){
 if(!cache.has(id)){const spec=installations.find(v=>v.id===id);const m=createInstallation(spec,assets[id]);cache.set(id,m);scene.add(m.root);m.root.visible=false;}
 return cache.get(id);
}
function requestDraw(){dirty=true;}
function resize(){
 if(!renderer)return;const bounds=$('fd3-canvas').getBoundingClientRect();if(!bounds.width||!bounds.height)return;
 renderer.setSize(bounds.width,bounds.height,false);camera.aspect=bounds.width/bounds.height;camera.updateProjectionMatrix();requestDraw();
}
function cameraView(kind,instant=false){
 if(!camera||!current)return;
 let target,destination;
 if(state.gallery){target=new THREE.Vector3(0,1,0);destination=new THREE.Vector3(7.7,9.3,14.8);}
 else if(kind==='mechanism'&&current.parts.marker){target=current.parts.marker.getWorldPosition(new THREE.Vector3());destination=target.clone().add(new THREE.Vector3(.30,.12,.52));}
 else{
  const b=new THREE.Box3().setFromObject(current.root),height=b.max.y-b.min.y,width=b.max.x-b.min.x;
  target=b.getCenter(new THREE.Vector3());target.z=.01;target.y+=height*.02;const tangent=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),d=Math.max(height/(2*tangent*.82),width/(2*tangent*camera.aspect*.84),1.6);
  if(kind==='front')destination=target.clone().add(new THREE.Vector3(0,.05,d));
  else if(kind==='rear')destination=target.clone().add(new THREE.Vector3(-d*.45,.32,-d*.88));
  else destination=target.clone().add(new THREE.Vector3(d*.42,.26,d*.91));
 }
 root.querySelectorAll('[data-camera]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.camera===kind)));
 if(instant||reduced){camera.position.copy(destination);controls.target.copy(target);controls.update();cameraTween=null;}
 else cameraTween={start:performance.now(),from:camera.position.clone(),to:destination,oldTarget:controls.target.clone(),target};
 requestDraw();
}
function stopPlayback(){clearTimeout(playTimer);clearTimeout(cycleTimer);state.playing=false;state.cycling=false;$('fd3-play').textContent='Play history';$('fd3-cycle').textContent='Cycle once';}
function resetOperation(){motion=null;state.busy=false;state.unlocked=false;state.phase='Secured';state.exploded=0;$('fd3-explode').value='0';$('fd3-explode-value').textContent='0%';}
function select(index,{keepPlayback=false,instantCamera=false}={}){
 if(!keepPlayback)stopPlayback();resetOperation();state.index=clamp(index,0,installations.length-1);state.gallery=false;
 cache.forEach(m=>{m.root.visible=false;m.root.position.set(0,0,0);});
 const spec=getSpec();current=getModel(spec.id);current.root.visible=true;
 current.applyPose({q:spec.reference,release:0,lift:0,explode:0,waterQ:spec.water?.reference||0,waterLift:0,banPresent:1,noticePresent:1,swing:0});
 $('fd3-design').value=spec.id;$('fd3-gallery').setAttribute('aria-pressed','false');
 renderUI();cameraView('three-quarter',instantCamera);requestDraw();
}
function renderRatings(){
 const s=getSpec(),focus=root.ownerDocument.activeElement?.dataset.level;
 $('fd3-ratings').innerHTML=s.labels.map((l,i)=>`<button type="button" data-level="${i}" aria-pressed="${Math.round(current.pose.q)===i}" ${state.busy||state.exploded>0?'disabled':''}><span class="fd3-swatch" style="background:${escape(l.color||'#777')}"></span>${escape(l.label)}</button>`).join('');
 if(focus!=null)$('fd3-ratings').querySelector(`[data-level="${focus}"]`)?.focus({preventScroll:true});
}
function renderStatus(){
 if(!current)return;const s=getSpec(),label=s.labels[Math.round(current.pose.q)]?.label;
 $('fd3-motion-status').textContent=state.gallery?'Select a model to operate it.':s.mechanism==='notice'?(current.pose.noticePresent>.5?'Notice installed':'Notice removed from its carrier'):`${label} · ${state.phase}`;
 $('fd3-travel').value=String(s.labels.length>1?current.pose.q/(s.labels.length-1)*100:0);
 $('fd3-travel-value').textContent=label||'';
 $('fd3-travel').disabled=!state.unlocked||state.busy||state.exploded>0||state.gallery;
 $('fd3-release').disabled=state.busy||state.exploded>0||state.gallery;
 $('fd3-release').textContent=state.unlocked?'Reseat & secure':s.mechanism==='pivot'||s.mechanism==='slider'?'Release clamp':'Release fastener';
 $('fd3-cycle').disabled=state.busy||state.exploded>0||state.gallery;
 $('fd3-download').disabled=state.busy;
 $('fd3-explode').disabled=state.busy||state.unlocked||state.gallery;
 $('fd3-navigation-hint').textContent=state.gallery?'Drag to orbit · click an installation to inspect it':state.display==='overlay'?'Perspective aligned at the photographed setting · adjust opacity to inspect the fit':state.display==='source'?'Source pictures retain the setting documented in the photograph.':state.unlocked?'Drag the released marker, or use Manual position; then reseat and secure.':'Drag to orbit · scroll to zoom · release the marker to drag it';
 const active=Math.round(current.pose.q);root.querySelectorAll('button[data-level]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.level)===active)));
}
function renderOverlay(){
 const s=getSpec(),entry=overlays[s.id],art=assets[s.id],svg=$('fd3-overlay-svg');
 svg.setAttribute('viewBox',`0 0 ${s.svgWidth} ${s.svgHeight}`);
 const body=text=>text?text.replace(/^[\s\S]*?<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,''):'';
 const face=body(art.staticSvg)+body(art.pointerSvg)+body(art.waterSvg)+(s.id==='lantzville-2010'?body(art.banSvg):'');
 svg.innerHTML=(entry?.sourceData?`<image href="${entry.sourceData}" width="${s.svgWidth}" height="${s.svgHeight}" preserveAspectRatio="none"/>`:'')+`<g id="fd3-registered-face" opacity="${Number($('fd3-overlay-opacity').value)/100}">${face}</g>`;
 $('fd3-overlay-note').textContent=entry?.note||'Registered source comparison is being prepared.';
}
function displayView(kind){
 if(state.gallery&&kind!=='model')select(state.index,{instantCamera:true});
 state.display=kind;
 $('fd3-canvas').hidden=kind!=='model';$('fd3-photo').hidden=kind!=='source';$('fd3-overlay').hidden=kind!=='overlay';
 $('fd3-camera-controls').hidden=kind!=='model';$('fd3-stage-label').hidden=kind!=='model';
 root.querySelectorAll('[data-display]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.display===kind)));
 $('fd3-operation').hidden=kind!=='model'||getSpec().mechanism==='notice'||state.gallery;
 root.querySelector('.fd3-extra-controls').hidden=kind!=='model'||state.gallery;
 if(kind==='overlay')renderOverlay();resize();renderStatus();
}
function renderUI(){
 const s=getSpec(),ev=evidenceFor(s.id),mv=modern.variants.find(v=>v.id===s.id),ref=references[s.id]||{};
 $('fd3-title').textContent=s.title;$('fd3-subtitle').textContent=s.dateLabel+' · '+s.mechanismLabel;
 $('fd3-ratings-panel').hidden=s.mechanism==='notice';$('fd3-mechanism-panel').hidden=s.mechanism==='notice';
 $('fd3-operation').hidden=s.mechanism==='notice'||state.gallery||state.display!=='model';
 $('fd3-mechanism-title').textContent=s.mechanism==='pivot'?'Rotating pointer':s.mechanism==='slider'?'Sliding carriage':'Removable marker';
 $('fd3-mechanism-note').textContent=s.mechanism==='pivot'?'One rotation axis. The axle holds the pointer while the clamp is released.':s.mechanism==='slider'?'One travel axis. The carriage stays inside the guide and between its end stops.':'The marker must lift clear of its fixing before it moves between category positions.';
 let opts='';
 if(s.banRect)opts+='<label><input id="fd3-ban" type="checkbox" checked>Attach separate '+(s.id==='golden-ears-2024'?'closure panel':'ban message')+'</label>';
 if(s.water)opts+='<label>Water stage<select id="fd3-water" aria-label="Separate water restriction stage">'+[1,2,3,4].map(x=>`<option value="${x}" ${x===3?'selected':''}>${x}</option>`).join('')+'</select></label>';
 if(s.mechanism==='notice')opts+='<label><input id="fd3-notice" type="checkbox" checked>Install fire-day notice</label>';
 if(s.banType==='chains')opts+='<label>Panel swing <input id="fd3-swing" type="range" min="-10" max="10" value="0" aria-label="Hanging closure panel swing"></label>';
 $('fd3-extra-options').innerHTML=opts;
 $('fd3-evidence-badge').textContent=s.dimensionsDocumented?'Original production dimensions + interpretive installation':s.concept?'Installation concept based on a documented design':'Photograph-based installation · hidden hardware inferred';
 $('fd3-scale').textContent=s.scaleNote;
 const observed=ev.observed||ev.visibleEvidence||ev.observations||ev.sourceEvidence||[];
 const inferred=mv?.simulationInference||ev.inferred||ev.inferredConstruction||ev.inferredDetails||[];
 const list=v=>Array.isArray(v)?v.map(list).join(' '):typeof v==='string'?v:v&&typeof v==='object'?Object.values(v).map(list).join(' '):'';
 $('fd3-evidence-content').innerHTML=`<p><strong>Evidence:</strong> ${escape(s.summary||'')} ${escape(list(observed))}</p><p><strong>Working model:</strong> ${escape(s.mechanismLabel)}. ${s.id==='migration-2022'?'The original printer notes specify a 48 × 36 inch aluminum panel, a 6 × 4.73 inch pointer, ¼-inch drill holes, and attachment with a bolt, nylon nut and washer. The model retains the authored hole coordinates. ':''}${s.id==='kamloops-2023'?'A continuous lower guide is visible in the source. The carriage, clamp and end-stop construction are modelled. ':''}${s.id==='golden-ears-2024'?'The photograph shows chains/hooks suspending the separate closure board. ':''}${s.mechanism==='pivot'?'The radial artwork establishes the rotation centre; internal bearings, clamp and stops are inferred. ':''}</p><p><strong>Assumptions:</strong> ${escape(s.scaleNote)} ${escape(list(inferred))} Hidden fixings, support thicknesses, foundations and operation timing are interpretive. Mechanical motion is constrained animation; it does not calculate loads, wear or wind forces.</p><p><strong>Artwork:</strong> Vector paths are converted into geometry. Movable markers are separate objects. ${escape(Array.isArray(s.limitations)?s.limitations.join(' '):s.limitations||'')}</p><p><a href="${escape(s.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open source evidence ↗</a>${s.id==='migration-2022'?' · Original Migration Design © 2021; shared free, not for sale.':''}</p>`;
 const image=ref.dataUrl||ref.dataURL||ref.image||ref.src;
 if(image){$('fd3-source-image').src=image;$('fd3-source-image').alt=s.title+' source reference';}
 $('fd3-photo-credit').textContent=ref.date||s.dateLabel;
 $('fd3-prev').disabled=state.index===0;$('fd3-next').disabled=state.index===installations.length-1;
 $('fd3-stage-label').textContent=state.gallery?'15 installations · choose one to operate':s.mechanismLabel;
 $('fd3-download').textContent=state.gallery?'Download collection GLB':'Download 3D model';
 root.querySelectorAll('[data-design]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.design===s.id)));
 root.querySelector('.fd3-extra-controls').hidden=state.display!=='model'||state.gallery;
 renderRatings();renderStatus();if(state.display==='overlay')renderOverlay();
}
function animate(duration,update,finish=()=>{}){
 state.busy=true;motion={start:performance.now(),duration:reduced?0:duration,update,finish};renderStatus();renderRatings();requestDraw();
}
function setLevel(index,{instant=false,keepCycle=false}={}){
 if(!current||!getSpec().labels.length)return;if(!keepCycle)stopPlayback();
 const s=getSpec(),target=Math.round(clamp(index,0,s.labels.length-1)),from=current.pose.q;
 if(instant){motion=null;state.busy=false;state.unlocked=false;current.applyPose({q:target,release:0,lift:0});state.phase='Secured';renderStatus();renderRatings();requestDraw();return;}
 if(state.exploded>0||state.busy)return;
 const start=state.unlocked?(s.mechanism==='pivot'||s.mechanism==='slider'?.18:.34):0;
 state.unlocked=false;
 animate(1700*(1-start),t=>{const p=transitionPose(s.mechanism,from,target,start+(1-start)*t);current.applyPose(p);state.phase=p.phase;renderStatus();},()=>{state.phase='Secured';current.applyPose({q:target,release:0,lift:0});renderStatus();renderRatings();});
}
function release(){
 if(state.busy||state.exploded>0||!current.parts.marker)return;stopPlayback();
 if(state.unlocked){setLevel(Math.round(current.pose.q));return;}
 const s=getSpec(),captive=s.mechanism==='pivot'||s.mechanism==='slider';
 animate(650,t=>{const release=ease(clamp(t/.58)),lift=captive?0:ease(clamp((t-.58)/.42));current.applyPose({release,lift});state.phase=t<.58?'Releasing fixing':captive?'Clamp released':'Lifting clear';renderStatus();},()=>{state.unlocked=true;state.phase=captive?'Released · ready to move':'Lifted clear · ready to move';renderStatus();});
}
function manualTravel(q){if(!state.unlocked||state.busy||state.exploded>0)return;current.applyPose({q:clamp(q,0,getSpec().labels.length-1)});state.phase='Released · not secured';renderStatus();requestDraw();}
function setWater(index,{instant=false}={}){
 if(!current.parts.water)return;const from=current.pose.waterQ,to=clamp(index,0,3);
 if(instant){current.applyPose({waterQ:to,waterLift:0});requestDraw();return;}
 if(state.busy)return;
 animate(900,t=>{const p=transitionPose('reposition',from,to,t);current.applyPose({waterQ:p.q,waterLift:p.lift});},()=>{current.applyPose({waterQ:to,waterLift:0});renderStatus();});
}
function setPanel(key,on,{instant=false}={}){
 const from=current.pose[key],to=on?1:0;if(instant){current.applyPose({[key]:to});requestDraw();return;}
 if(state.busy)return;animate(700,t=>current.applyPose({[key]:lerp(from,to,ease(t))}),()=>renderStatus());
}
async function showGallery(){
 stopPlayback();resetOperation();displayView('model');state.gallery=true;$('fd3-loading').hidden=false;$('fd3-loading').textContent='Arranging all 15 installations…';
 for(let i=0;i<installations.length;i++){
  const m=getModel(installations[i].id);m.root.visible=true;m.root.position.set((i%5-2)*2.8,0,(Math.floor(i/5)-1)*3.1);m.applyPose({q:m.spec.reference,release:0,lift:0,explode:0,banPresent:1,noticePresent:1});
  if(i%3===0)await new Promise(requestAnimationFrame);
 }
 $('fd3-loading').hidden=true;$('fd3-gallery').setAttribute('aria-pressed','true');renderUI();$('fd3-title').textContent='All 15 installations';$('fd3-subtitle').textContent='Evidence sequence · 1938–2025, plus the undated ranger-station sign';cameraView('three-quarter');requestDraw();
}
async function exportOne(id,{defaultState=false}={}){
 const m=getModel(id),saved={...m.pose};
 if(defaultState)m.applyPose({q:m.spec.reference,release:0,lift:0,explode:0,banPresent:1,noticePresent:1});
 const clip=m.motionClip();const copy=m.root.clone(true);copy.position.set(0,0,0);copy.visible=true;copy.updateMatrixWorld(true);
 const output=await new GLTFExporter().parseAsync(copy,{binary:true,trs:true,onlyVisible:true,animations:clip?[clip]:[]});
 m.applyPose(saved);requestDraw();return output;
}
async function download(){
 $('fd3-download').disabled=true;$('fd3-download').textContent='Preparing model…';
 try{
  let out,name;
  if(state.gallery){const group=new THREE.Group();group.name='BC_fire_danger_installations';cache.forEach(m=>{if(m.root.visible)group.add(m.root.clone(true));});out=await new GLTFExporter().parseAsync(group,{binary:true,trs:true,onlyVisible:true});name='bc-fire-danger-all-installations.glb';}
  else{out=await exportOne(getSpec().id);name='bc-fire-danger-'+getSpec().id+'.glb';}
  const url=URL.createObjectURL(new Blob([out],{type:'model/gltf-binary'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }catch(e){fail(e);}finally{$('fd3-download').disabled=false;$('fd3-download').textContent=state.gallery?'Download collection GLB':'Download 3D model';}
}
function wire(){
 $('fd3-design').innerHTML=installations.map(v=>`<option value="${v.id}">${escape(v.date)} · ${escape(v.short)}</option>`).join('');
 $('fd3-index').innerHTML=installations.map(v=>`<button type="button" data-design="${v.id}"><small>${escape(v.date)}</small>${escape(v.short)}</button>`).join('');
 $('fd3-design').onchange=e=>select(installations.findIndex(v=>v.id===e.target.value));
 $('fd3-prev').onclick=()=>select(state.index-1);$('fd3-next').onclick=()=>select(state.index+1);
 $('fd3-gallery').onclick=()=>state.gallery?select(state.index):showGallery();
 $('fd3-release').onclick=release;$('fd3-travel').oninput=e=>manualTravel(Number(e.target.value)/100*(getSpec().labels.length-1));
 $('fd3-download').onclick=download;
 $('fd3-overlay-opacity').oninput=e=>{const value=Number(e.target.value);$('fd3-registered-face')?.setAttribute('opacity',String(value/100));$('fd3-overlay-value').textContent=value+'%';};
 $('fd3-explode').oninput=e=>{stopPlayback();state.exploded=Number(e.target.value)/100;current.applyPose({explode:state.exploded});$('fd3-explode-value').textContent=e.target.value+'%';state.phase=state.exploded?'Assembly separated · operation paused':'Secured';renderStatus();renderRatings();requestDraw();};
 root.addEventListener('click',e=>{
  const level=e.target.closest('button[data-level]');if(level){setLevel(Number(level.dataset.level));return;}
  const d=e.target.closest('[data-design]');if(d){select(installations.findIndex(v=>v.id===d.dataset.design));return;}
  const cv=e.target.closest('[data-camera]');if(cv){cameraView(cv.dataset.camera);return;}
  const view=e.target.closest('[data-display]');if(view)displayView(view.dataset.display);
 });
 root.addEventListener('change',e=>{if(e.target.id==='fd3-water')setWater(Number(e.target.value)-1);if(e.target.id==='fd3-ban')setPanel('banPresent',e.target.checked);if(e.target.id==='fd3-notice')setPanel('noticePresent',e.target.checked);});
 root.addEventListener('input',e=>{if(e.target.id==='fd3-swing'){current.applyPose({swing:Number(e.target.value)});requestDraw();}});
 $('fd3-cycle').onclick=()=>{
  if(state.cycling){stopPlayback();return;}stopPlayback();state.cycling=true;$('fd3-cycle').textContent='Stop cycle';let i=0;
  const step=()=>{if(!state.cycling)return;if(i>=getSpec().labels.length){stopPlayback();return;}setLevel(i++,{keepCycle:true});cycleTimer=setTimeout(step,reduced?600:2300);};step();
 };
 $('fd3-play').onclick=()=>{
  if(state.playing){stopPlayback();return;}stopPlayback();state.playing=true;$('fd3-play').textContent='Pause history';if(state.index===installations.length-1)select(0,{keepPlayback:true});
  const step=()=>{if(!state.playing)return;if(state.index>=installations.length-1){stopPlayback();return;}select(state.index+1,{keepPlayback:true});playTimer=setTimeout(step,2600);};playTimer=setTimeout(step,2600);
 };
 const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
 function setRay(e){const b=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(mouse,camera);}
 function pick(e){setRay(e);return ray.intersectObjects([...cache.values()].filter(m=>m.root.visible).map(m=>m.root),true);}
 renderer.domElement.addEventListener('pointerdown',e=>{
  const hits=pick(e);if(state.gallery){const h=hits[0];if(h){let n=h.object;while(n&&!n.userData.variant)n=n.parent;if(n?.userData.variant)select(installations.findIndex(v=>v.id===n.userData.variant));}return;}
  if(state.busy||state.exploded>0)return;
  const hit=hits.find(h=>h.object.userData.interactive);if(!hit)return;const kind=hit.object.userData.interactive;
  if(kind==='danger'&&!state.unlocked){state.phase='Release the fastener before moving the marker';renderStatus();return;}
  if(kind==='water')current.applyPose({waterLift:1});
  const p=(kind==='water'?current.parts.water:current.parts.marker).getWorldPosition(new THREE.Vector3());drag={kind,plane:new THREE.Plane(new THREE.Vector3(0,0,1),-p.z),id:e.pointerId};controls.enabled=false;renderer.domElement.setPointerCapture(e.pointerId);e.preventDefault();e.stopImmediatePropagation();
 },true);
 renderer.domElement.addEventListener('pointermove',e=>{
  if(!drag)return;setRay(e);const point=new THREE.Vector3();if(!ray.ray.intersectPlane(drag.plane,point))return;const s=getSpec();
  if(drag.kind==='danger'&&s.mechanism==='pivot'){const p=current.world(...s.pivot);let angle=Math.atan2(point.y-p.y,point.x-p.x)*180/Math.PI;manualTravel((157.5-angle)/45);}
  else{const centres=drag.kind==='water'?s.water.centres:s.centres,x=point.x/s.scale+s.svgWidth/2;let q=0;if(x>=centres.at(-1))q=centres.length-1;else if(x>centres[0]){const i=centres.findIndex((v,i)=>i<centres.length-1&&x>=v&&x<=centres[i+1]);q=i+(x-centres[i])/(centres[i+1]-centres[i]);}if(drag.kind==='water'){current.applyPose({waterQ:q});requestDraw();}else manualTravel(q);}
 });
 function endDrag(e){if(!drag)return;if(drag.kind==='water'){current.applyPose({waterQ:Math.round(current.pose.waterQ),waterLift:0});if($('fd3-water'))$('fd3-water').value=String(Math.round(current.pose.waterQ)+1);}if(renderer.domElement.hasPointerCapture(drag.id))renderer.domElement.releasePointerCapture(drag.id);drag=null;controls.enabled=true;requestDraw();}
 renderer.domElement.addEventListener('pointerup',endDrag);renderer.domElement.addEventListener('pointercancel',endDrag);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayback();else requestDraw();});
}
function frame(now){
 requestAnimationFrame(frame);if(!ready||document.hidden)return;
 if(motion){const m=motion,t=m.duration?clamp((now-m.start)/m.duration):1;m.update(t);dirty=true;if(t>=1){motion=null;state.busy=false;m.finish();renderStatus();renderRatings();}}
 if(cameraTween){const m=cameraTween,t=ease((now-m.start)/500);camera.position.lerpVectors(m.from,m.to,t);controls.target.lerpVectors(m.oldTarget,m.target,t);dirty=true;if(t>=1)cameraTween=null;}
 if(controls.update())dirty=true;
 if(dirty&&state.display==='model'){renderer.render(scene,camera);$('fd3-geometry-status').textContent=(renderer.info.render.triangles/1000).toFixed(0)+'k triangles · no artwork textures';dirty=false;}
}
async function init(){
 assets=await unpack();
 scene=new THREE.Scene();scene.background=new THREE.Color(0xdce5dc);scene.fog=new THREE.Fog(0xdce5dc,16,38);
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
 $('fd3-canvas').appendChild(renderer.domElement);
 camera=new THREE.PerspectiveCamera(36,1,.08,70);camera.position.set(2,2.2,4);
 controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.09;controls.minDistance=.18;controls.maxDistance=30;controls.minPolarAngle=.12;controls.maxPolarAngle=Math.PI/2+.12;controls.addEventListener('change',requestDraw);
 scene.add(new THREE.HemisphereLight(0xeef4ed,0x8b8f76,2.4));
 const light=new THREE.DirectionalLight(0xfff5dd,3.0);light.position.set(-4,7,6);light.castShadow=true;light.shadow.mapSize.set(2048,2048);Object.assign(light.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.5,far:22});light.shadow.bias=-.00015;light.shadow.normalBias=.005;scene.add(light);
 const fill=new THREE.DirectionalLight(0xddebf4,.7);fill.position.set(5,3,-5);scene.add(fill);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0xc4cdbb,roughness:1}));ground.name='display_ground';ground.rotation.x=-Math.PI/2;ground.position.y=-.071;ground.receiveShadow=true;scene.add(ground);
 const grid=new THREE.GridHelper(40,80,0xacb9a4,0xc1caba);grid.position.y=-.0705;grid.material.transparent=true;grid.material.opacity=.18;scene.add(grid);
 wire();resize();select(state.index,{instantCamera:true});ready=true;$('fd3-loading').hidden=true;
 new ResizeObserver(resize).observe($('fd3-stage'));
 root.app3d={ready:true,state,installations,select,selectId:id=>select(installations.findIndex(v=>v.id===id),{instantCamera:true}),get current(){return current;},getModel,setLevel,release,manualTravel,setWater,setPanel,showGallery,cameraView,exportOne,renderer,scene,camera,controls,assets,renderNow:()=>{renderer.render(scene,camera);},setPose:p=>{current.applyPose(p);requestDraw();}};
 requestAnimationFrame(frame);
}
init().catch(fail);
