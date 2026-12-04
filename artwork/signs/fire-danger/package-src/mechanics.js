export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(x)?x:a));
export const ease=t=>{t=clamp(t);return t*t*(3-2*t);};
export function lerp(a,b,t){return a+(b-a)*t;}
export function positionAt(centres,q){
 q=clamp(q,0,centres.length-1);const i=Math.min(centres.length-2,Math.floor(q));
 return centres.length===1?centres[0]:lerp(centres[i],centres[i+1],q-i);
}
/** The lift gate prevents the plate crossing a projecting fastener while seated. */
export function transitionPose(kind,from,to,t){
 t=clamp(t);
 if(kind==='pivot'||kind==='slider'){
  if(t<.18)return {q:from,release:ease(t/.18),lift:0,phase:'Releasing clamp'};
  if(t<.82)return {q:lerp(from,to,ease((t-.18)/.64)),release:1,lift:0,phase:kind==='pivot'?'Turning on axle':'Sliding in guide'};
  return {q:to,release:1-ease((t-.82)/.18),lift:0,phase:t===1?'Secured':'Securing clamp'};
 }
 if(t<.18)return {q:from,release:ease(t/.18),lift:0,phase:kind==='bolted'?'Loosening nut':'Releasing marker'};
 if(t<.34)return {q:from,release:1,lift:ease((t-.18)/.16),phase:'Lifting clear'};
 if(t<.70)return {q:lerp(from,to,ease((t-.34)/.36)),release:1,lift:1,phase:'Repositioning'};
 if(t<.85)return {q:to,release:1,lift:1-ease((t-.70)/.15),phase:'Reseating marker'};
 return {q:to,release:1-ease((t-.85)/.15),lift:0,phase:t===1?'Secured':kind==='bolted'?'Tightening nut':'Securing marker'};
}
export function angleAt(q){return (157.5-45*clamp(q,0,3))*Math.PI/180;}

