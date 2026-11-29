import sys,json,copy
from pathlib import Path
import numpy as np
from scipy.optimize import minimize
from scipy.ndimage import gaussian_filter
sys.path.insert(0,str(Path(__file__).parent))
import rebuild_descriptor as m
p=json.loads((m.DIR/'descriptor-parameters.json').read_text());p['shape_by_glyph']={}
# Individual glyph anatomy is fitted as reusable geometry. Repeated occurrences
# share one definition. No local y-offsets, pixel points, or contour fitting.
for c,indices in [('B',[0,1,2]),('O',[0,1]),('C',[0,1]),('P',[0,1,2]),('R',[0,1,2,5]),('S',[0,1,3]),('A',[4])]:
 old=p['shape'].copy();which=[i for i,v in enumerate(m.LETTERS) if v==c]
 v=[p['widths'][c]]+[old[j] for j in indices]
 bounds=[(v[0]-.7,v[0]+.7)]+[({0:(.10,.32),1:(.10,.30),2:(.43,.58),3:(.44,.56),4:(.25,.40),5:(.10,.27)})[j] for j in indices]
 def calc(v):
  shape=old.copy()
  for j,z in zip(indices,v[1:]):shape[j]=z
  return shape
 def f(v):
  err=0
  for i in which:
   a,b=m.BOUNDS[i];box=(a-4,102,b+5,138);x=p['x'][i];y=p['y']+p['slope']*(x-53)
   z=m.char_render(c,x,y,v[0],p['height'],p['stroke'],calc(v),box,6)
   t=m.TARGET[102:138,a-4:b+5]
   err+=float(np.mean((gaussian_filter(z,.3)-gaussian_filter(t,.3))**2))
  return err
 r=minimize(f,v,method='Powell',bounds=bounds,options={'maxiter':8,'xtol':.002,'ftol':.0001})
 p['widths'][c]=float(r.x[0]);p['shape_by_glyph'][c]=list(calc(r.x));print(c,r.fun,flush=True)
m.save_stage(p,5,'Reusable glyph anatomy refined: B bowls, O corners and A terminals')
# One final x-position pass follows the changed glyph widths. No y offsets.
for i,c in enumerate(m.LETTERS):
 a,b=m.BOUNDS[i];box=(a-4,102,b+5,138);t=m.TARGET[102:138,a-4:b+5]
 def f(v):
  x=float(v[0]);y=p['y']+p['slope']*(x-53)
  z=m.char_render(c,x,y,p['widths'][c],p['height'],p['stroke'],p.get('shape_by_glyph',{}).get(c,p['shape']),box,8)
  return np.mean((gaussian_filter(z,.3)-gaussian_filter(t,.3))**2)
 r=minimize(f,[p['x'][i]],method='Powell',bounds=[(p['x'][i]-.65,p['x'][i]+.65)],options={'maxiter':3,'xtol':.002})
 p['x'][i]=float(r.x[0])
m.save_stage(p,6,'Final optical spacing after reusable glyph corrections')
(m.DIR/'descriptor-parameters.json').write_text(json.dumps(p,indent=2))
(m.DIR/'descriptor-source-coordinates-construction.svg').write_text(m.svg(p,True,False))
(m.DIR/'descriptor-tight-construction.svg').write_text(m.svg(p,False,True))
(m.DIR/'descriptor-normalized-construction.svg').write_text(m.svg(p,False,False))
m.overlay(p,'descriptor-overlay.png')
metrics={'registered':m.metrics(p)}
q=copy.deepcopy(p);q['slope']=0;q['y']+=p['slope']*(550-53)
metrics['normalized_with_translation_only']=m.metrics(q)
(m.DIR/'descriptor-metrics.json').write_text(json.dumps(metrics,indent=2))
print(json.dumps(metrics,indent=2),flush=True)
