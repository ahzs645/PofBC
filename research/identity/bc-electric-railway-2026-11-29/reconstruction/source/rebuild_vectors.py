"""Rebuild the delivered SVGs from retained editable vector geometry."""
from pathlib import Path
from lxml import etree
import geometry as g

HERE=Path(__file__).resolve().parent
OUT=HERE.parent
NS={'s':'http://www.w3.org/2000/svg'}
union=etree.parse(str(HERE/'BC-Electric-lettering-knockout.svg')).find('.//s:path',NS).get('d')

def path(ident,d,fill,rule='nonzero'):
    return f'<path id="{ident}" fill="{fill}" fill-rule="{rule}" d="{d}"/>'

def layer(label,ident,content):
    return f'<g id="{ident}" inkscape:groupmode="layer" inkscape:label="{label}">{content}</g>'

parts=[g.header()]
parts.append(layer('Paper','paper-layer',f'<rect id="paper" x="0" y="0" width="604" height="613" fill="{g.PAPER}"/>'))
parts.append(layer('Blue stripe','stripe-layer',path('blue-stripe',g.BAND,g.BLUE)))
parts.append(layer('Bird and oval','silhouette-layer',path('bird-and-oval',g.OUTLINE,'#000000')+path('middle-crown-post',g.CROWN_MIDDLE,'#000000')+path('right-crown-post',g.CROWN_RIGHT,'#000000')))
parts.append(layer('Bird details','bird-details-layer',''.join(path(k,d,'#000000' if k=='eye-inner' else g.PAPER) for k,d in g.CUTOUTS.items())))
parts.append(layer('B.C. Electric — custom lettering','lettering-layer',path('lettering-clean-outlines',union,g.PAPER,'evenodd')))
parts.append('</svg>')
(OUT/'BC-Electric-recreated.svg').write_text('\n'.join(parts))
transparent=g.header('73 52 437 500','874','1000')+path('transparent-emblem',g.silhouette_path()+' '+union,'#000000','evenodd')+'</svg>'
(OUT/'BC-Electric-transparent.svg').write_text(transparent)
print('Rebuilt BC-Electric-recreated.svg and BC-Electric-transparent.svg')
