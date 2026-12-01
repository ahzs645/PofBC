#!/usr/bin/env python3
"""Measured layout transcription. Coordinates refer to the unchanged screenshots.

The companion registration files map those coordinates to the complete archival
ad and then to the straightened working sheet. No text contours are traced.
"""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]


def line(identifier, group, text, x, baseline, width, cap=13.5,
         font='body', mode='justify'):
    return dict(id=identifier, group=group, text=text, x=x,
                baseline=baseline, width=width, cap_height=cap,
                font=font, mode=mode)


PAUL = [
    line('caption-1', 'crest', 'THE GOVERNMENT OF', 280, 140, 60, 3.9, 'caption', 'fit'),
    line('caption-2', 'crest', 'THE PROVINCE OF BRITISH COLUMBIA', 264, 146, 93, 3.6, 'caption', 'fit'),
    line('subheading', 'subhead', 'Should Have Written This', 98, 314, 427, 33, 'display-serif', 'fit'),
    line('drop-cap', 'opening', 'H', 105, 383, 28, 28, 'body', 'fit'),
    line('opening-1', 'opening', 'AD Paul Bunyan, the legendary figure of wood-', 134, 365.5, 390, 13.5),
    line('opening-2', 'opening', 'lore, written this he would have used unrestrained', 141.5, 389, 385, 13.5),
    line('opening-3', 'opening', 'language in asking the people of British Columbia to', 105.5, 412, 421.5, 13.5),
    line('opening-4', 'opening', 'guard against forest fires.', 106.5, 435, 201, 13.5, 'body', 'fit'),
    line('timber-1', 'timber', 'Forest fires are not only dangerous and costly, but', 142.5, 481, 387.5, 13.5),
    line('timber-2', 'timber', 'they deprive great areas of future yields of timber', 109.5, 504, 423, 13.5),
    line('timber-3', 'timber', '—timber which gives employment to thousands of', 110.5, 527, 423, 13.5),
    line('timber-4', 'timber', 'workers, makes vast markets for British Columbia', 111.5, 550, 422.5, 13.5),
    line('timber-5', 'timber', 'products, and supplies lumber for housing in these', 112.5, 573, 423, 13.5),
    line('timber-6', 'timber', 'critical shortage days.', 113.5, 596, 195, 13.5, 'body', 'fit'),
    line('slogan', 'action', 'PREVENT FOREST FIRES', 131, 655, 387, 35, 'display-serif', 'fit'),
    line('precautions-1', 'precautions', 'It is not enough that each individual give immediate', 142.5, 692.5, 393.5, 13.5),
    line('precautions-2', 'precautions', 'warning when discovering fire in forest lands. Each', 117.5, 715.5, 420, 13.5),
    line('precautions-3', 'precautions', 'person should ensure that precautions are observed', 119, 738, 419.5, 13.5),
    line('precautions-4', 'precautions', 'when making a camp fire, lighting a match, or smoking', 120, 760.5, 420.5, 13.5),
    line('precautions-5', 'precautions', 'a cigarette.', 120.5, 783, 85.5, 13.5, 'body', 'fit'),
    line('service', 'issuer', 'British Columbia Forest Service', 116, 891, 433, 21, 'service', 'track'),
    line('department', 'issuer', 'Department of Lands and Forests', 100, 950, 469, 35, 'display-serif', 'fit'),
    line('address-left', 'address', 'PARLIAMENT BUILDINGS', 139, 1000, 214, 13.5, 'body', 'track'),
    line('address-right', 'address', 'VICTORIA, B.C.', 399, 1000, 128, 13.5, 'body', 'track'),
]

HOLD = [
    line('caption-1', 'crest', 'THE GOVERNMENT OF', 284, 183, 66, 4.1, 'caption', 'fit'),
    line('caption-2', 'crest', 'THE PROVINCE OF BRITISH COLUMBIA', 268, 190, 102, 3.9, 'caption', 'fit'),
    line('drop-cap', 'opening', 'D', 121, 422, 32, 29.5, 'body', 'fit'),
    line('opening-1', 'opening', 'ON’T throw away a lighted match, when', 154, 403.5, 378, 13.5),
    line('opening-2', 'opening', 'you’re in a forest area.  One single match', 158, 428, 375, 13.5),
    line('opening-3', 'opening', 'improperly extinguished, can mean the loss of', 122, 452.5, 411, 13.5),
    line('opening-4', 'opening', 'thousands of dollars worth of valuable timber.', 121, 477, 407, 13.5, 'body', 'fit'),
    line('timber-1', 'timber', 'Timber is one of British Columbia’s biggest', 157.5, 527, 375.5, 13.5),
    line('timber-2', 'timber', 'industries. Directly, or indirectly, it’s your business', 122, 551, 413, 13.5),
    line('timber-3', 'timber', 'too—your business, and duty, to prevent forest', 122.5, 575.5, 411.5, 13.5),
    line('timber-4', 'timber', 'fires. Forest fires not only cause material damage—', 122.5, 599.5, 412, 13.5),
    line('timber-5', 'timber', 'human lives, too, are many times threatened and', 123, 623.5, 412, 13.5),
    line('timber-6', 'timber', 'taken.', 123, 647.5, 50, 13.5, 'body', 'fit'),
    line('rangers-1', 'rangers', 'Forest areas are patrolled by watchful Forest', 157.5, 698.5, 376, 13.5),
    line('rangers-2', 'rangers', 'Rangers, but their efforts are worthless if your', 122.5, 722.5, 412, 13.5),
    line('rangers-3', 'rangers', 'carelessness runs rampant.  It doesn’t take much', 123, 746.5, 411, 13.5),
    line('rangers-4', 'rangers', 'to start a timber stand blazing.  One spark alone', 123, 771, 412, 13.5),
    line('rangers-5', 'rangers', 'can do it.  So be careful with that match.', 123, 795, 344, 13.5, 'body', 'fit'),
    line('slogan-spaced', 'action', 'PREVENT FOREST', 177, 858, 233, 13.5, 'italic', 'track'),
    line('slogan-end', 'action', 'FIRES', 428, 858, 55, 13.5, 'italic', 'fit'),
    line('service', 'issuer', 'BRITISH COLUMBIA FOREST SERVICE', 80, 973, 496, 21, 'service', 'fit'),
    line('department', 'issuer', 'Department of Lands and Forests', 77, 1036, 500, 35, 'display-serif', 'fit'),
    line('address-left', 'address', 'PARLIAMENT BUILDINGS', 120, 1091, 230, 13.5, 'body', 'track'),
    line('address-right', 'address', 'VICTORIA, B.C.', 410, 1091, 131, 13.5, 'body', 'track'),
]

NOTICES = [
    dict(id='paul-bunyan', prefix='pb', title='PAUL BUNYAN — Should Have Written This',
         publication_date='1946-08-08', printed_page=6, pdf_page=12,
         viewbox=[0, 0, 1000, 1810], source_crest_box=[259, 57, 96, 75],
         border='printer-rule', stars=[[287, 830, 3.5], [329, 830, 3.5], [372, 830, 3.5]],
         address_dot=[376, 994, 1.4], lines=PAUL),
    dict(id='hold-that-match', prefix='hm', title='Hold That Match!',
         publication_date='1946-08-22', printed_page=7, pdf_page=27,
         viewbox=[0, 0, 1000, 1830], source_crest_box=[266, 96, 102, 79],
         border='plain-rule', bullet=[330, 903, 8.8],
         address_dot=[380, 1085, 1.4], lines=HOLD),
]

# Native-source capitals measured separately in each paragraph. See
# paragraph-cap-heights.json: the Paul opening is smaller than its later copy.
BODY_CAP_HEIGHTS = {
    'paul-bunyan': {'opening': 11.8, 'timber': 12.5, 'precautions': 12.6},
    'hold-that-match': {'opening': 12.8, 'timber': 12.5, 'rangers': 13.3},
}
BODY_WIDTH_SCALES = {
    'hold-that-match': {'opening':0.948, 'timber':1.0, 'rangers':0.942},
}

if __name__ == '__main__':
    opening_anchors=json.loads((ROOT/'source/paul-opening-word-anchors.json').read_text())
    for notice in NOTICES:
        for row in notice['lines']:
            if row['group'] in ['opening','timber','precautions','rangers'] and row['id']!='drop-cap':
                row['cap_height']=BODY_CAP_HEIGHTS[notice['id']][row['group']]
                if row['mode']=='justify' and notice['id'] in BODY_WIDTH_SCALES:
                    row['width_scale']=BODY_WIDTH_SCALES[notice['id']][row['group']]
            if row['group']=='address':
                row['font']='address'
            if row['id']=='drop-cap':
                # C059 Bold best matches each drop capital inside its measured box.
                row['font']='service'
                if notice['id']=='hold-that-match':
                    row.update(x=122.7,baseline=422.15,width=28.54,cap_height=29.79,
                               working_ink_box=[182.666667,596.444444,45.333333,47.555556])
            if notice['id']=='paul-bunyan' and row['id']=='opening-1':
                row['mode']='positioned-words'
                row['word_positions']=[]
                for observed in opening_anchors['words']:
                    word={'text':observed['word'],'working_x':observed['working_ink_left']}
                    if word['text']=='AD':
                        box=observed['native_ink_box']
                        word['working_width']=(box[2]-box[0])/opening_anchors['native_scale']
                    row['word_positions'].append(word)
            if row['id']=='service':
                row['cap_height']=19 if notice['id']=='paul-bunyan' else 20.5
        (ROOT / 'source' / f'{notice["id"]}-layout.json').write_text(
            json.dumps(notice, ensure_ascii=False, indent=2) + '\n')
    print('Wrote measured layouts for both advertisements.')
