#!/usr/bin/env python3
"""Refine the archive registration, then register the body words on the refined scan.

The four-corner homography in `<slug>-registration.json` holds the printed frame, but the
newspaper page was not flat. Measured against the reconstruction, the text block of both 1946
advertisements bows up to about seven working units towards the right-hand side, while the frame
stays in place. A straight-baselined reconstruction cannot follow that, so the comparison
reference is corrected instead:

1. Build the drawing with plainly justified body lines (no registered word positions, so the
   measurement never feeds on its own output) and render it at ANALYSIS_SCALE.
2. Rectify the archival scan with the recorded homography at the same scale.
3. Register every typeset word, and the frame in short perpendicular segments, by the shift of
   largest Dice overlap within ±SEARCH units.
4. Fit one smooth, low-order displacement field to those shifts (dx cubic, dy quartic in
   normalised working coordinates), weighting the frame so it stays registered, with robust
   outlier rejection. A field of 10 and 15 terms cannot follow individual words: it corrects only
   page and scan distortion. It is stored as `working_refinement` in the registration file.
5. Per body paragraph, measure the type height from row-ink profiles (x-height and ascender
   edges, independent of stroke weight), choose one horizontal scale, and register each word on
   the refined scan. Store, per body line, the word positions and one baseline shift (the line's
   median) in `<slug>-word-registration.json`; build.py sets those words at their natural widths
   on one straight baseline.
6. Register each display line and the headline whole, and store one shift each. The drop
   capitals keep their independently measured boxes (see the drop-cap audits).

Pixels are read for registration only; no artwork is traced from them.
"""
import json
import re
import sys
from pathlib import Path

import fitz
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402

ANALYSIS_SCALE = 2
SEARCH = 15
FIELD_DEGREES = {'dx': 3, 'dy': 4}
FRAME_WEIGHT = 3.0
MIN_DICE = 0.5


def terms(degree):
    return [[i, j] for i in range(degree+1) for j in range(degree+1-i)]


def design(x, y, size, degree):
    u = 2*np.asarray(x, float)/size[0]-1
    v = 2*np.asarray(y, float)/size[1]-1
    return np.stack([u**i*v**j for i, j in terms(degree)], 1)


def render_layout(layout, scale):
    svg = build.build_svg(layout)
    data = build.ET.tostring(svg)
    document = fitz.open(stream=data, filetype='svg')
    pdf = fitz.open('pdf', document.convert_to_pdf())
    pix = pdf[0].get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False, colorspace=fitz.csGRAY)
    return np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width) < 128


def register_mask(m, reference, x0, y0, prior=(0.0, 0.0), scale=ANALYSIS_SCALE, search=SEARCH):
    """Shift (dx, dy), in working units, carrying mask m (top-left at pixel x0, y0) onto the
    reference, searched within ±search units of the prior shift."""
    m = m.astype(np.float64)
    if m.sum() < 20:
        return None
    R = round(search*scale)
    px, py = x0+round(prior[0]*scale), y0+round(prior[1]*scale)
    h, w = m.shape
    # Beyond the page edge the reference is blank paper.
    pad = R+abs(px)+abs(py)+max(h, w)
    padded = np.pad(reference, pad)
    patch = padded[py-R+pad:py+h+R+pad, px-R+pad:px+w+R+pad].astype(np.float64)
    spectrum = np.fft.fft2(patch)*np.conj(np.fft.fft2(m, s=patch.shape))
    corr = np.fft.ifft2(spectrum).real[:2*R+1, :2*R+1]
    c = np.pad(patch.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    sums = c[h:, w:]-c[:-h, w:]-c[h:, :-w]+c[:-h, :-w]
    dice = 2*corr/(m.sum()+sums+1e-9)
    k = np.unravel_index(np.argmax(dice), dice.shape)
    return {'dx': prior[0]+(k[1]-R)/scale, 'dy': prior[1]+(k[0]-R)/scale, 'dice': float(dice[k]),
            'at_limit': bool(abs(k[0]-R) == R or abs(k[1]-R) == R)}


def register(vector, reference, box, scale=ANALYSIS_SCALE, search=SEARCH):
    """Shift carrying the vector ink inside box (working units) onto the reference."""
    x0, y0, x1, y1 = [round(v*scale) for v in box]
    x0, y0 = max(0, x0), max(0, y0)
    x1, y1 = min(vector.shape[1], x1), min(vector.shape[0], y1)
    return register_mask(vector[y0:y1, x0:x1], reference, x0, y0, scale=scale, search=search)


def word_mask(text, sx, sy, ink_x, baseline, scale=ANALYSIS_SCALE):
    """The body word's outline, ink starting at ink_x, rasterised on the analysis grid."""
    d, b, _ = build.outline(text, 'body')
    x0 = int(np.floor(ink_x*scale))-2
    y0 = int(np.floor((baseline-b[3]*sy)*scale))-2
    w = int(np.ceil((b[2]-b[0])*sx*scale))+5
    h = int(np.ceil((b[3]-b[1])*sy*scale))+5
    tx = ink_x-b[0]*sx
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w/scale}" height="{h/scale}" viewBox="{x0/scale} {y0/scale} {w/scale} {h/scale}">'
           f'<path d="{d}" transform="matrix({sx} 0 0 {-sy} {tx} {baseline})"/></svg>')
    document = fitz.open(stream=svg.encode(), filetype='svg')
    pdf = fitz.open('pdf', document.convert_to_pdf())
    pix = pdf[0].get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False, colorspace=fitz.csGRAY)
    mask = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width) < 128
    return mask, x0, y0


WIDTH_SCALES = [round(0.90+0.01*i, 2) for i in range(17)]
CARRY_SEARCH = 12
WORD_SPACE = 0.6  # of the cap height: a trial start for the next word
PROFILE_SCALE = 4


def line_metrics(line, H, height=1.0):
    """Line start, baseline and width in working units, and the vertical glyph scale."""
    x, baseline, width, cap = build.mapped_line(line, H)
    return x, baseline, width, height*cap/build.outline('H', 'body')[1][3]


def ink_width(word, sx):
    b = build.outline(word, 'body')[1]
    return (b[2]-b[0])*sx


def fixed_widths(line):
    """Runs whose width was measured on their own (Paul's AD), by word index."""
    return {i: p['working_width'] for i, p in enumerate(line.get('word_positions', [])) if 'working_width' in p}


def initial_starts(line, H, height, width):
    """Word ink starts set plainly: the documented starts of a positioned line, or justified
    across the line's measured extent, a double space after a sentence counting as two."""
    if line['mode'] == 'positioned-words':
        return [p['working_x'] for p in line['word_positions']]
    x, baseline, measure, sy = line_metrics(line, H, height)
    words = line['text'].split()
    weights = [2 if len(space) > 1 else 1 for space in re.findall(r'\s+', line['text'].strip())]
    widths = [ink_width(word, sy*width) for word in words]
    unit = (measure-sum(widths))/max(1, sum(weights))
    starts, cursor = [], x
    for i, w in enumerate(widths):
        starts.append(cursor)
        cursor += w+unit*(weights[i] if i < len(weights) else 0)
    return starts


def register_line(line, H, reference, height, width):
    """Register the line's words left to right. Each search starts from the previous word's
    shift, from the plain setting, and from a normal word space after the previous word, and
    keeps the best; a word that does not register keeps the previous word's shift."""
    x, baseline, measure, sy = line_metrics(line, H, height)
    cap_units = build.outline('H', 'body')[1][3]
    fixed = fixed_widths(line)
    carry, words = (0.0, 0.0), []
    for i, (word, start) in enumerate(zip(line['text'].split(), initial_starts(line, H, height, width))):
        sx = fixed[i]/ink_width(word, 1.0) if i in fixed else sy*width
        m, x0, y0 = word_mask(word, sx, sy, start, baseline)
        if i == 0 and 'first_word_x' in line:
            # Measured on the native scan beside the drop capital, whose box is audited there too.
            words.append({'text': word, 'start': line['first_word_x'], 'dx': 0.0, 'dy': 0.0, 'sx': sx, 'fixed': False,
                          'dice': None, 'registered': False, 'anchored': True})
            continue
        trials = [register_mask(m, reference, x0, y0, prior=carry, search=CARRY_SEARCH if i else SEARCH)]
        if i:
            trials.append(register_mask(m, reference, x0, y0, prior=(0.0, carry[1]), search=SEARCH))
            # A normal word space after the previous word's registered end.
            previous = words[-1]
            after = previous['start']+previous['dx']+ink_width(previous['text'], previous['sx'])+WORD_SPACE*sy*cap_units
            trials.append(register_mask(m, reference, x0, y0, prior=(after-start, carry[1]), search=CARRY_SEARCH))
        trials = [r for r in trials if r and not r['at_limit']]
        r = max(trials, key=lambda t: t['dice']) if trials else None
        good = bool(r and r['dice'] > MIN_DICE)
        if good:
            carry = (r['dx'], r['dy'])
        words.append({'text': word, 'start': start, 'dx': carry[0], 'dy': carry[1], 'sx': sx, 'fixed': i in fixed,
                      'dice': round(r['dice'], 3) if r else None, 'registered': good})
    return words


def line_shift(words):
    dys = [w['dy'] for w in words if w['registered']]
    return round(float(np.median(dys))*4)/4 if dys else 0.0


def scale_scores(paragraph, H, reference, height, width):
    """Mean word Dice at each candidate horizontal scale, each word scaled about its registered centre."""
    scores = {}
    for s in WIDTH_SCALES:
        values = []
        for line, words in paragraph:
            _, baseline, _, sy = line_metrics(line, H, height)
            for word in words:
                if not word['registered'] or word['fixed']:
                    continue
                centre = word['start']+word['dx']+ink_width(word['text'], word['sx'])/2
                m, x0, y0 = word_mask(word['text'], sy*s, sy, centre-ink_width(word['text'], sy*s)/2, baseline+word['dy'])
                r = register_mask(m, reference, x0, y0, search=3)
                values.append(r['dice'] if r else 0.0)
        scores[s] = round(float(np.mean(values)), 4)
    return scores


def profile_heights(profile, top):
    """x-height and ascender height, in working units, of a row-ink profile whose first row lies
    `top` units above the baseline: half-level crossings of the lowercase band, and the row where
    ink first reaches 12% of that band above it. Edges, unlike ink area, do not depend on stroke weight."""
    rows = np.arange(len(profile))/PROFILE_SCALE-top
    core = profile[(rows > -8) & (rows < -2)].mean()
    half = core/2
    i = np.where((rows > -3) & (profile < half))[0][0]
    base = rows[i-1]+(profile[i-1]-half)/(profile[i-1]-profile[i])/PROFILE_SCALE
    j = np.where((rows < -4) & (profile < half))[0][-1]
    x_top = rows[j]+(half-profile[j])/(profile[j+1]-profile[j])/PROFILE_SCALE
    k = np.where((rows < x_top-1) & (profile < 0.12*core))[0][-1]
    return base-x_top, base-rows[k]


def profile_ratio(paragraph, H, fine, height):
    """Source over drawing for the paragraph's x-height and ascender height, from row profiles
    averaged over its lines, each aligned on its registered baseline."""
    top, bottom = 30, 10
    S = PROFILE_SCALE
    source, drawing = [], []
    for line, words in paragraph:
        _, baseline, _, sy = line_metrics(line, H, height)
        baseline += line_shift(words)
        x0 = words[0]['start']+words[0]['dx']
        x1 = words[-1]['start']+words[-1]['dx']+ink_width(words[-1]['text'], words[-1]['sx'])
        X0, X1, B = int(x0*S), int(x1*S), int(round(baseline*S))
        source.append(fine[B-top*S:B+bottom*S, X0:X1].mean(1))
        canvas = np.zeros(((top+bottom)*S, X1-X0), bool)
        for w in words:
            m, mx, my = word_mask(w['text'], w['sx'], sy, w['start']+w['dx'], baseline, scale=S)
            ys, xs = my-(B-top*S), mx-X0
            a, b = max(0, -ys), max(0, -xs)
            c, d = min(m.shape[0], canvas.shape[0]-ys), min(m.shape[1], canvas.shape[1]-xs)
            canvas[ys+a:ys+c, xs+b:xs+d] |= m[a:c, b:d]
        drawing.append(canvas.mean(1))
    s, d = profile_heights(np.mean(source, 0), top), profile_heights(np.mean(drawing, 0), top)
    return {'x_height': [round(s[0], 2), round(d[0], 2)], 'ascender': [round(s[1], 2), round(d[1], 2)],
            'ratio': round(float((s[0]/d[0]+s[1]/d[1])/2), 4)}


def register_body(layout, H, slug, reference, fine):
    """Per paragraph: register the words; measure the type height from row profiles; choose one
    horizontal scale at that height; register again with both."""
    groups = {}
    for line in layout['lines']:
        if line['font'] == 'body':
            groups.setdefault(line['group'], []).append(line)
    lines, paragraphs = {}, {}
    for group, members in groups.items():
        previous = next((l['width_scale'] for l in members if l.get('width_scale')), 1.0)

        def run(height, width):
            return [(l, register_line(l, H, reference, height, width)) for l in members]

        first = run(1.0, previous)
        before = profile_ratio(first, H, fine, 1.0)
        height = round(before['ratio'], 3)
        second = run(height, previous)
        scores = scale_scores(second, H, reference, height, previous)
        best = max(scores, key=scores.get)
        i = WIDTH_SCALES.index(best)
        if 0 < i < len(WIDTH_SCALES)-1:
            a, b, c = scores[WIDTH_SCALES[i-1]], scores[best], scores[WIDTH_SCALES[i+1]]
            if a-2*b+c < 0:
                best = best+0.01*0.5*(a-c)/(a-2*b+c)
        width = round(round(best/0.005)*0.005, 3)
        final = run(height, width)
        after = profile_ratio(final, H, fine, height)
        paragraphs[group] = {
            'height_scale': height, 'width_scale': width, 'previous_width_scale': previous,
            'profile_before': before, 'profile_after': after,
            'mean_word_dice_by_width_scale': {str(k): v for k, v in scores.items()},
            'words': sum(len(w) for _, w in final),
            'registered_words': sum(x['registered'] for _, w in final for x in w)}
        for line, words in final:
            lines[line['id']] = {
                'height_scale': height, 'width_scale': width, 'baseline_shift': line_shift(words),
                'words': [{'text': w['text'], 'working_x': round(w['start']+w['dx'], 2),
                           **({'working_width': round(ink_width(w['text'], w['sx']), 3)} if w['fixed'] else {}),
                           **({'anchored': True} if w.get('anchored') else {}),
                           'registered': w['registered'], 'dice': w['dice']} for w in words]}
    return lines, paragraphs


def line_offsets(layout, H, slug, vector, reference):
    """One measured shift per display line and the headline, each registered whole on the
    refined archive. Kept when the registration is confident (Dice ≥ 0.6) and the shift reaches a
    working unit. The drop capitals keep their independently measured and audited boxes, and the
    small crest captions are too faint to register."""
    boxes = {}
    for item in word_items(layout, H, slug):
        line = next(l for l in layout['lines'] if l['id'] == item['line'])
        if item['font'] == 'body' or line['id'] == 'drop-cap' or line['group'] == 'crest':
            continue
        b = boxes.setdefault(item['line'], list(item['box']))
        b[:] = [min(b[0], item['box'][0]), min(b[1], item['box'][1]), max(b[2], item['box'][2]), max(b[3], item['box'][3])]
    corners = []
    for p in json.loads((build.SOURCE/f'{slug}-placements.json').read_text())['placements']:
        corners += [build.point(H, p['x'], p['y']), build.point(H, p['x']+p['width'], p['y']+p['height'])]
    boxes['headline'] = [min(c[0] for c in corners), min(c[1] for c in corners), max(c[0] for c in corners), max(c[1] for c in corners)]
    offsets = {}
    for key, box in boxes.items():
        r = register(vector, reference, box, search=10)
        if not r or r['at_limit'] or r['dice'] < 0.6:
            continue
        dx, dy = round(r['dx']*2)/2, round(r['dy']*2)/2
        if max(abs(dx), abs(dy)) >= 1:
            offsets[key] = {'shift': [dx, dy], 'dice': round(r['dice'], 3)}
    return offsets


def word_items(layout, H, slug):
    """Each typeset run's ink box in working units, by line."""
    items = []
    for line in layout['lines']:
        if line.get('working_ink_box'):
            continue
        key = line['font']
        for index, (text, d, sx, sy, tx, baseline) in enumerate(build.placements(line, H, slug)):
            if not d:
                continue
            b = build.outline(text, key)[1]
            box = (tx+b[0]*sx, baseline-b[3]*sy, tx+b[2]*sx, baseline-b[1]*sy)
            items.append({'line': line['id'], 'font': key, 'index': index, 'text': text, 'box': box})
    return items


def frame_anchors(vector, reference, size, inset=20, half=20):
    w, h = size
    anchors = []
    for x in np.linspace(80, w-80, 8):
        for y in (inset, h-inset):
            anchors.append(('dy', float(x), float(y)))
    for y in np.linspace(80, h-80, 14):
        for x in (inset, w-inset):
            anchors.append(('dx', float(x), float(y)))
    result = []
    for component, x, y in anchors:
        r = register(vector, reference, (x-half, y-half, x+half, y+half), search=12)
        # The hatching repeats along the rule, so only the perpendicular component is used.
        if r and r['dice'] > 0.6 and not r['at_limit']:
            result.append({'component': component, 'x': x, 'y': y, 'shift': r[component], 'dice': r['dice']})
    return result


def fit(design_matrix, values, weights):
    keep = np.ones(len(values), bool)
    for _ in range(4):
        sw = np.sqrt(weights[keep])
        coefficients, *_ = np.linalg.lstsq(design_matrix[keep]*sw[:, None], values[keep]*sw, rcond=None)
        residual = values-design_matrix@coefficients
        spread = np.sqrt(np.average(residual[keep]**2, weights=weights[keep]))
        keep = np.abs(residual) < max(2.0, 2.5*spread)
    return coefficients, residual, keep


def rms(values):
    values = np.asarray(values, float)
    return round(float(np.sqrt((values**2).mean())), 3) if len(values) else None


def main():
    build.USE_WORD_REGISTRATION = False
    summary = {}
    for slug in ['paul-bunyan', 'hold-that-match']:
        path = build.SOURCE/f'{slug}-registration.json'
        reg = json.loads(path.read_text())
        reg.pop('working_refinement', None)
        path.write_text(json.dumps(reg, indent=2)+'\n')
        size = reg['working_size']
        layout = json.loads((build.SOURCE/f'{slug}-layout.json').read_text())
        H = np.array(reg['supplied_to_working_homography'])
        vector = render_layout(layout, ANALYSIS_SCALE)
        plain = np.asarray(build.rectified(slug, ANALYSIS_SCALE, refine=False)) < 128

        items = word_items(layout, H, slug)
        for item in items:
            item['shift'] = register(vector, plain, item['box'])
        text = [i for i in items if i['shift'] and not i['shift']['at_limit'] and i['shift']['dice'] > MIN_DICE
                and i['box'][2]-i['box'][0] >= 10]
        frame = frame_anchors(vector, plain, size)

        refinement = {'working_size': size}
        report = {}
        for component, degree in FIELD_DEGREES.items():
            anchors = [(*((i['box'][0]+i['box'][2])/2, (i['box'][1]+i['box'][3])/2), i['shift'][component], 1.0) for i in text]
            anchors += [(f['x'], f['y'], f['shift'], FRAME_WEIGHT) for f in frame if f['component'] == component]
            x, y, v, w = (np.array(a) for a in zip(*anchors))
            A = design(x, y, size, degree)
            coefficients, residual, keep = fit(A, v, w)
            n = len(text)
            refinement[component] = {'terms': terms(degree), 'coefficients': [round(float(c), 6) for c in coefficients]}
            report[component] = {
                'text_rms_before': rms(v[:n]), 'text_rms_after': rms(residual[:n][keep[:n]]),
                'frame_rms_before': rms(v[n:]), 'frame_rms_after': rms(residual[n:]),
                'rejected_anchors': int((~keep).sum())}
        grid = [[round(float(c), 2) for c in build.refinement_field(refinement, x, y)]
                for y in (size[1]*0.25, size[1]*0.5, size[1]*0.75) for x in (size[0]*0.2, size[0]*0.5, size[0]*0.8)]
        reg['working_refinement'] = {
            **refinement,
            'model': 'Polynomial residual displacement after the homography: the archive point for working point p is H⁻¹(p + field(p)), with u = 2x/width − 1, v = 2y/height − 1, field = Σ c·u^i·v^j.',
            'method': f'Fitted by refine_registration.py to {len(text)} typeset-word and {len(frame)} frame registrations '
                      f'(Dice-maximising shift within ±{SEARCH} units at {ANALYSIS_SCALE}× working scale; frame segments '
                      f'weighted {FRAME_WEIGHT}× and used only across the rule). Corrects page and scan distortion; too '
                      'smooth to absorb individual word placement.',
            'fit': report,
            'sample_field_at_20_50_80_percent_by_25_50_75_percent': grid,
        }
        path.write_text(json.dumps(reg, indent=2)+'\n')

        refined = np.asarray(build.rectified(slug, ANALYSIS_SCALE), np.uint8) < 128
        fine = np.asarray(build.rectified(slug, PROFILE_SCALE), np.uint8) < 128
        lines, paragraphs = register_body(layout, H, slug, refined, fine)
        offsets = line_offsets(layout, H, slug, vector, refined)
        (build.SOURCE/f'{slug}-word-registration.json').write_text(json.dumps({
            'id': slug,
            'method': 'Per paragraph, the type height is measured from row-ink profiles averaged over its lines '
                      '(x-height and ascender edges, which do not depend on stroke weight) against the same '
                      'profiles of the drawing; height_scale multiplies the layout cap height. Each body word, '
                      'set at its natural width times one paragraph scale, was '
                      'registered on the refined archive by its Dice-maximising shift, left to right, each search '
                      'starting from the previous word’s shift, the plain setting and a normal space after the '
                      'previous word (a word below Dice 0.5 keeps the previous shift). A first word with a '
                      'measured first_word_x in the layout (beside a drop capital) is anchored there instead. Lines start plainly justified across their measured extent, a double space '
                      'after a sentence counting twice. The paragraph '
                      'scale is the one of largest mean word Dice between 0.90 and 1.06, and the words are '
                      'registered again at that scale. working_x is the ink start; baseline_shift is the median '
                      "vertical shift of the line's words, so each line keeps one straight baseline. Measured by "
                      'refine_registration.py; not a traced outline.',
            'offsets_method': 'Display lines and the headline keep their measured setting and move '
                              'by one registered shift each, in working units.',
            'paragraphs': paragraphs,
            'line_offsets': offsets,
            'lines': lines}, indent=2, ensure_ascii=False)+'\n')
        summary[slug] = report
        print(slug, json.dumps(report))
    return summary


if __name__ == '__main__':
    main()
