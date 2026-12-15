"""Compare the Gold Leaf imprint on three backs by affine alignment.

Requires Python, NumPy, SciPy and Pillow. Source frame numbers follow the
order of the user-provided collection. No image files are modified. The
published scores are correlations of local contrast after fitting, not
probabilities or verification of the manufacturer of the hardware.
"""
import json
from pathlib import Path
import sys
root = Path(sys.argv[1])
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.optimize import minimize
# image-plane affine coordinates covering 100% of the upper rule and projected ends of lower rule
coords={62:[402,1325,946,1300,410,1444],44:[65,229.5,206,229,67,261],28:[190,297,72,275,193,271]}
# text and emblem only. ignore upper and lower rules.
t,s=np.meshgrid(np.arange(.005,.995,.007),np.arange(.09,.93,.025))
def sample_fn(i):
 img=np.asarray(Image.open(next(root.glob('%02d.*' % i))).convert('L'),float)
 blur=gaussian_filter(img,3.84 if i==62 else .45)
 surface=gaussian_filter(img,20.5 if i==62 else 5)
 delta=np.clip(surface-blur,-24,48)
 def sample(p):
  x0,y0,x1,y1,x2,y2=p
  xt=x0+(x1-x0)*t+(x2-x0)*s
  yt=y0+(y1-y0)*t+(y2-y0)*s
  return map_coordinates(delta,[yt,xt],order=1)
 return sample
ref=sample_fn(62)(coords[62])
def matrix(p):
 x0,y0,x1,y1,x2,y2=p
 return np.array([[x1-x0,x2-x0,x0],[y1-y0,y2-y0,y0],[0,0,1]])
result = {'reference':62, 'coordinates':'top left, top right, bottom left rule intersections in screen px',
          'referencePoints': coords[62], 'method':'After affine fit, normalized cross-correlation of local gray contrast inside the rules. Correlations measure resemblance, and are not attribution probabilities.', 'matches':[]}
for i in [44,28]:
 sample=sample_fn(i)
 corr=lambda p,sl=...:np.corrcoef(ref[sl].flatten(),sample(p)[sl].flatten())[0,1]
 res=minimize(lambda p:-corr(p),coords[i],method='Powell',bounds=[(a-5,a+5) for a in coords[i]])
 transform = matrix(res.x) @ np.linalg.inv(matrix(coords[62]))
 result["matches"].append(dict(frame=i, start=coords[i], fitted=res.x.round(4).tolist(),
  overall=round(corr(res.x),4), emblem=round(corr(res.x,t<.155),4),
  lettering=round(corr(res.x,t>=.155),4),
  referenceToFrameSVG=transform[:2,:].T.flatten().round(6).tolist()))
print(json.dumps(result,indent=2))
