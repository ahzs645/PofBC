#!/usr/bin/env python3
"""Build a clearly identified OFL substitute for condensed newspaper display serif.
This derives from Besley 900; it does not reconstruct or identify the original
1946 metal type. The OFL is retained and the modified font is renamed.
"""
from pathlib import Path
import json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.subset import Subsetter,Options
P=Path(__file__).resolve().parents[1]
candidates=[base/rel for base in [P,*P.parents] for rel in ['artwork/notices/rule-of-road/fonts/Besley-VF.ttf','PofBC/artwork/notices/rule-of-road/fonts/Besley-VF.ttf']]
src=next((candidate for candidate in candidates if candidate.exists()), None)
if src is None: raise FileNotFoundError('Place this generator within the PofBC checkout containing artwork/notices/rule-of-road/fonts/Besley-VF.ttf.')
f=instantiateVariableFont(TTFont(src),{'wght':900},inplace=False)
cmap=f.getBestCmap();old_x=1040;new_x=960;cap=1500
changed=[]
for code in range(ord('a'),ord('z')+1):
 name=cmap.get(code)
 if not name:continue
 g=f['glyf'][name]
 if g.isComposite():continue
 coords=g.coordinates
 starts=[0]+[e+1 for e in g.endPtsOfContours[:-1]]
 dot_contours=[]
 if chr(code)=='i':
  for start,end in zip(starts,g.endPtsOfContours):
   points=coords[start:end+1]
   if min(y for x,y in points)>old_x:
    center=(min(x for x,y in points)+max(x for x,y in points))/2
    dot_contours.append((start,end,center))
 for index,(x,y) in enumerate(coords):
  if y>=0:
   yy=y*new_x/old_x if y<=old_x else new_x+(y-old_x)*(cap-new_x)/(cap-old_x)
  else:yy=y
  for start,end,center in dot_contours:
   if start<=index<=end:x=center+(x-center)*1.4
  coords[index]=(round(x),round(yy))
 g.recalcBounds(f['glyf']);changed.append(chr(code))
f['OS/2'].sxHeight=new_x
for record in list(f['name'].names):
 if record.nameID in (1,2,3,4,6,16,17):f['name'].removeNames(nameID=record.nameID)
for nid,value in {1:'PofBC Forest Display Serif',2:'Black',3:'PofBC Forest Display Serif Black 1.0',4:'PofBC Forest Display Serif Black',6:'PofBCForestDisplaySerif-Black',16:'PofBC Forest Display Serif',17:'Black',10:'Adapted substitute for condensed serif headings in two 1946 BC Forest Service newspaper notices. Based on Besley by indestructible type, weight 900; lowercase x-height reduced from 1040 to 960 at cap 1500; i dots widened 1.4x. Horizontally fitted in the notice layout. Not an identified or recovered historical typeface. Modified font remains under the SIL Open Font License 1.1.'}.items():
 f['name'].setName(value,nid,3,1,0x409)
 f['name'].setName(value,nid,1,0,0)
f['head'].created=3879014400;f['head'].modified=3879014400
# Keep only the display headings' documented repertoire in this distribution.
text='Should Have Written This PREVENT FOREST FIRES Department of Lands and Forests'
opts=Options();opts.name_IDs=['*'];opts.name_languages=['*'];opts.name_legacy=True;opts.recalc_timestamp=False;opts.notdef_outline=True
ss=Subsetter(options=opts);ss.populate(text=text);ss.subset(f)
f.save(P/'fonts'/'PofBC-Forest-Display-Serif-Black.ttf');f.flavor='woff';f.save(P/'fonts'/'PofBC-Forest-Display-Serif-Black.woff')
report={'family':'PofBC Forest Display Serif','style':'Black','source_family':'Besley','source_weight':900,'source_repository':'https://github.com/indestructible-type/Besley','distribution_source':'https://github.com/google/fonts/tree/main/ofl/besley','license':'SIL Open Font License 1.1; full upstream OFL-Besley.txt is required with distribution. No relicensing.','status':'Adapted substitute, not identified historical type.','modifications':['Instantiated wght=900.','Reduced basic lowercase x-height from1040 to960 with1500-unit cap height retained.','Expanded i dot width1.4× for subsequent horizontal fitting.','Renamed modified family.','Subset to documented three display texts.'],'supported_characters':''.join(sorted(set(text))),'usage':'Root layout supplies horizontal fitting and source line/word placement. Use the same font for Should Have Written This, PREVENT FOREST FIRES, Department of Lands and Forests.'}
(P/'source'/'display-serif-notes.json').write_text(json.dumps(report,indent=2)+'\n')
print('Created OFL derivative and notes; source copyright/license metadata retained.')
