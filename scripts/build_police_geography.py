"""Build display outlines from the two open administrative layers, using GDAL 3.

Run with /usr/bin/python3 scripts/build_police_geography.py municipal.geojson reserves.geojson.
See docs/police/README.md for the WFS requests. No police boundary file is used.
"""
import hashlib
import json
import sys
from pathlib import Path

from osgeo import ogr, osr

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'public/police-geography'
schedule = next(row['reserveSchedule'] for row in json.loads(
    (ROOT / 'src/police/data/municipal.json').read_text())['departments'] if row.get('reserveSchedule'))
scheduled = {number for row in schedule for number in row['reserveNumbers']}


def build(path, reserves):
    dataset = ogr.Open(path)
    layer = dataset.GetLayer()
    source = layer.GetSpatialRef()
    if source.GetAuthorityCode(None) != '3005':
        raise ValueError('Expected BC Albers input in metres')
    target = osr.SpatialReference()
    target.ImportFromEPSG(4326)
    target.SetAxisMappingStrategy(osr.OAMS_TRADITIONAL_GIS_ORDER)
    transform = osr.CoordinateTransformation(source, target)
    features = {}
    for row in layer:
        if reserves:
            code = row['CLAB_ID']
            if code not in scheduled:
                continue
            name = row['ENGLISH_NAME'].title()
        else:
            code = str(row['LGL_ADMIN_AREA_ID'])
            name = row['ADMIN_AREA_ABBREVIATION']
        geometry = row.GetGeometryRef().SimplifyPreserveTopology(5 if reserves else 35)
        if geometry.IsEmpty() or not geometry.IsValid():
            raise ValueError(code)
        point = geometry.PointOnSurface()
        point.Transform(transform)
        geometry.Transform(transform)
        key = ('r-' if reserves else 'm-') + code
        feature = dict(type='Feature', properties=dict(id=key, name=name,
                       labelPoint=[round(point.GetX(), 6), round(point.GetY(), 6)]),
                       geometry=json.loads(geometry.ExportToJson(['COORDINATE_PRECISION=6'])))
        # The same reserve may appear once per affiliated band.
        if code in features and features[code] != feature:
            raise ValueError('Conflicting rows for ' + code)
        features[code] = feature
    if reserves and set(features) != scheduled:
        raise ValueError('Missing reserve identifiers')
    if not reserves and len(features) != 161:
        raise ValueError('Review the municipal crosswalk before changing the inventory')
    filename = 'reserves' if reserves else 'municipalities'
    slug = ('indian-reserves-and-band-names-administrative-boundaries' if reserves else
            'municipalities-legally-defined-administrative-areas-of-bc')
    metadata = dict(source='https://catalogue.data.gov.bc.ca/dataset/' + slug,
                    licence='Open Government Licence – ' + ('Canada' if reserves else 'British Columbia'),
                    sourceSha256=hashlib.sha256(Path(path).read_bytes()).hexdigest(),
                    scope='Simplified administrative boundaries for display. Police boundaries are excluded.')
    items = sorted(features.values(), key=lambda f: f['properties']['name'].casefold())
    OUTPUT.mkdir(exist_ok=True)
    result = dict(type='FeatureCollection', metadata=metadata, features=items)
    (OUTPUT / (filename + '.geojson')).write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')) + '\n')
    return {item['properties']['id']: item['properties']['name'] for item in items}


if __name__ == '__main__':
    names = {**build(sys.argv[1], False), **build(sys.argv[2], True)}
    (ROOT / 'src/police/data/areas.json').write_text(json.dumps(names, indent=2, ensure_ascii=False) + '\n')
