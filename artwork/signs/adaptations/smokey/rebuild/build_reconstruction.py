"""Build the source-guided, semantically layered Smokey illustration."""
from vector_engine import *
from copy import deepcopy

# Regions are authored around the actual object overlaps, not a rectangular grid.
# Within the regions organic ink is preserved as fitted closed Bézier contours.
SHAPES=[
 ('forest-background','01 · Fir tree and woodland background',[(0,362),(184,363),(206,451),(215,580),(222,780),(247,825),(152,895),(0,902)]),
 ('foreground-plants','02 · Saplings, stump and broad-leaf plants',[(0,740),(212,744),(243,806),(257,929),(170,990),(0,982)]),
 ('fallen-wood','03 · Fallen wood, roots and ground at left',[(40,923),(170,916),(236,923),(246,987),(214,1015),(92,1034),(45,989)]),
 ('ground','04 · Ground strokes',[(210,986),(611,986),(611,1066),(210,1066)]),
 ('trousers','05 · Trousers, pockets, seams and folds',[(202,600),(459,603),(477,947),(371,959),(342,780),(333,954),(231,949),(211,795)]),
 ('left-foot','06 · Foot at viewer left',[(214,984),(256,976),(329,976),(340,1020),(289,1041),(271,1052),(214,1037)]),
 ('right-foot','07 · Foot at viewer right',[(373,985),(456,979),(502,1006),(507,1044),(470,1060),(380,1046)]),
 ('left-cuff','08 · Rolled cuff at viewer left',[(224,930),(252,933),(341,929),(341,948),(333,977),(300,987),(237,994),(233,972)]),
 ('right-cuff','09 · Rolled cuff at viewer right',[(363,942),(405,937),(470,931),(475,943),(465,960),(467,988),(416,996),(375,994)]),
 ('body-fur','10 · Torso and belly fur',[(204,306),(268,289),(336,328),(405,315),(452,344),(468,402),(479,486),(471,556),(462,578),(347,593),(210,566),(201,473),(218,399)]),
 ('raised-arm','11 · Raised arm and shoulder fur',[(128,265),(198,264),(231,296),(265,340),(275,389),(250,431),(204,416),(162,372),(134,333)]),
 ('raised-forearm','12 · Raised forearm fur',[(127,146),(196,147),(200,218),(204,269),(197,293),(180,317),(137,308),(126,278)]),
 ('raised-paw','13 · Raised paw and individual fingers',[(129,35),(191,35),(194,103),(230,81),(229,132),(209,161),(151,174),(132,136)]),
 ('head-fur','14 · Cheeks, muzzle, mouth and beard',[(249,215),(307,205),(370,210),(416,224),(414,281),(416,319),(404,340),(338,344),(279,321),(246,303),(250,257)]),
 ('ears-eyes','15 · Ears, eyes and brim shadow',[(243,191),(402,185),(439,204),(421,242),(400,244),(375,222),(348,219),(299,231),(254,245),(242,223)]),
 ('hat-brim','16 · Hat brim and directional hatching',[(218,179),(276,175),(382,173),(425,184),(448,193),(455,208),(421,221),(397,203),(364,193),(298,198),(247,210),(220,204)]),
 ('hat-crown','17 · Hat crown and band',[(274,181),(275,145),(293,126),(321,105),(335,96),(355,101),(383,123),(403,147),(406,185)]),
 ('right-arm','18 · Arm holding the shovel',[(457,410),(481,459),(496,486),(516,496),(547,532),(573,538),(575,587),(559,611),(536,612),(526,598),(521,576),(487,563),(464,556)]),
 ('belt','19 · Belt, loops and pockets',[(207,555),(253,571),(348,577),(465,558),(476,560),(468,589),(464,609),(459,629),(440,637),(392,627),(312,627),(212,641),(202,632)]),
 ('signature','20 · Original signature and date',[(471,1031),(590,1029),(596,1058),(466,1062)]),
]

def masks():
    # The thin shared-ink overlap prevents hairline rendering cracks at boundaries.
    label=np.zeros((H,W),dtype=np.int16)
    for i,(_,_,points) in enumerate(SHAPES,1): label[polygon(points)]=i
    return label

def read_manual(path):
    root=ET.parse(path).getroot()
    return [deepcopy(e) for e in root if e.tag.rsplit('}',1)[-1] in ['g','path','defs']]

def build(version='v1',alpha=.6,tol=.07,manual_specs=None):
    raw,clean,erased=reference()
    # Additional isolated specks confirmed in the open white margins.
    for x0,y0,x1,y1 in [(30,211,46,228),(617,886,646,918),(4,913,23,930)]:
        n=int(clean[y0:y1,x0:x1].sum()); clean[y0:y1,x0:x1]=False
        if n: erased.append({'bbox':[x0,y0,x1,y1],'pixels':n})
    lab=masks();work=clean.copy()
    manual_specs=manual_specs or []
    for spec in manual_specs:
        for points in spec['masks']: work[polygon(points)]=False
    root=svg_root('Smokey Bear — layered vector reconstruction',
      'Reconstructed from the user-supplied 683 × 1076 pixel black-and-white reference. '
      'Manually authored paths rebuild selected structural details and lettering; '
      'source-fitted cubic Bézier paths retain the dense original fur, vegetation, folds '
      'and signature. All artwork is vector geometry, with no embedded image or font dependencies. '
      'The signature reproduces the reference and is not a new attribution or provenance claim.')
    stats=[]
    for i,(id,name,pts) in enumerate([('remaining-ink','00 · Fine isolated marks and uncategorized ink',[])]+SHAPES):
        mask=lab==i
        # Region assignment is expanded only where there is already source ink.
        mask=ndi.binary_dilation(mask,iterations=1)&work
        ps=vector_fit(mask,alpha,tol)
        group=layer(root,id,name)
        n=append_ink(group,ps,id)
        stats.append({'id':id,'label':name,'elements':n,'contours':len(ps),'segments':sum(p['curves'] for p in ps)})
    for spec in manual_specs:
        group=layer(root,spec['id'],spec['label'])
        for el in read_manual(ROOT/'editing'/spec['file']): group.append(el)
    meta=ET.SubElement(root,'{%s}metadata'%NS)
    meta.text=json.dumps({'source':SOURCE.name,'source_dimensions':[W,H],
                         'method':'hybrid manual reconstruction and source-guided ink fitting',
                         'version':version,'removed_margin_specks':erased,'layers':stats},ensure_ascii=False)
    path=ROOT/f'build/{version}.svg';save_svg(root,path)
    render(path,path.with_suffix('.png'))
    measured=metrics(clean,path.with_suffix('.png'))
    measured['version']=version; measured['layers']=stats; measured['removed_margin_specks']=erased
    (ROOT/f'build/{version}-metrics.json').write_text(json.dumps(measured,indent=2))
    overlay(clean,path.with_suffix('.png'),ROOT/f'build/{version}-overlay.png')
    Image.fromarray(np.where(clean,0,255).astype(np.uint8)).save(ROOT/'build/reference-clean.png')
    print(json.dumps({'version':version,'elements':sum(x['elements'] for x in stats),'metrics':{k:v for k,v in measured.items() if k not in ['regions','layers','removed_margin_specks']}},indent=2))
    return path

if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser();p.add_argument('--version',default='v1');p.add_argument('--alpha',type=float,default=.6);p.add_argument('--tol',type=float,default=.07);p.add_argument('--manual')
    a=p.parse_args()
    specs=json.loads(Path(a.manual).read_text()) if a.manual else None
    build(a.version,a.alpha,a.tol,specs)
