#!/usr/bin/env python3
"""Fixed, documented reference registration for before/after artwork comparisons."""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageDraw
from scipy.optimize import least_squares

OUT = Path(__file__).resolve().parent
ARTWORK = OUT.parent
OUT.mkdir(parents=True, exist_ok=True)
SIZE = 1000

# Hand-selected OUTER RIM landmarks, not lettering / artwork control points.
# A single affine ellipse normalization is used for every candidate.
points = np.array([
    [786, 42], [1090, 96], [1323, 246], [1475, 470],
    [1531, 723], [1466, 1006], [1257, 1240], [1038, 1354],
    [788, 1395], [539, 1350], [292, 1220], [115, 1020],
    [29, 753], [67, 469], [224, 245], [466, 100],
], dtype=float)

def residual(p):
    cx, cy, rx, ry, angle = p
    c, s = np.cos(angle), np.sin(angle)
    d = points - [cx, cy]
    local = d @ np.array([[c, -s], [s, c]])
    return (np.sqrt((local[:, 0] / rx) ** 2 + (local[:, 1] / ry) ** 2) - 1) * (rx + ry) / 2

fit = least_squares(residual, [781, 717, 753, 676, 0.04],
                    bounds=([740, 680, 710, 630, -.3], [820, 760, 790, 720, .3]),
                    loss='soft_l1', f_scale=5)
cx, cy, rx, ry, angle = fit.x
c, s = np.cos(angle), np.sin(angle)
a, b, d, e = c * rx / 500, -s * ry / 500, s * rx / 500, c * ry / 500
affine = [a, b, cx - 500 * (a + b), d, e, cy - 500 * (d + e)]

disk = Image.new('L', (SIZE, SIZE), 0)
ImageDraw.Draw(disk).ellipse((0, 0, SIZE-1, SIZE-1), fill=255)

photo = Image.open(ARTWORK/'reference-front.webp').convert('RGBA')
registered_photo = photo.transform((SIZE, SIZE), Image.Transform.AFFINE, affine,
                                    resample=Image.Resampling.BICUBIC)
registered_photo.putalpha(disk)
registered_photo.save(OUT/'reference-photo-registered.webp', quality=95, method=6)

# The clean guide is already circular and square. Preserve its complete 2048 px
# artboard, normalize to 1000 units, and clip only the noisy exterior alpha.
guide = Image.open(ARTWORK/'reference-clean-guide.webp').convert('RGBA')
registered_guide = guide.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
registered_guide.putalpha(Image.fromarray(np.minimum(np.array(disk), np.array(registered_guide)[:, :, 3])))
registered_guide.save(OUT/'reference-clean-registered.webp', quality=97, method=6)

registration = {
  'canvas': [SIZE, SIZE],
  'clean_guide': {
    'source': 'Gemini_Generated_Image_jv364ujv364ujv36.webp',
    'source_size': list(guide.size),
    'method': 'Whole square artboard resized to 1000 by 1000; circular exterior alpha clipped.',
    'source_to_canvas': [[SIZE/guide.width, 0, 0], [0, SIZE/guide.height, 0], [0, 0, 1]],
    'role': 'User-supplied clean layout guide; not historical source evidence.'
  },
  'photograph': {
    'source': 's-l1600 (1).webp', 'source_size': list(photo.size),
    'method': 'One affine ellipse normalization fitted to 16 outer-rim landmarks, fixed for all compared candidates.',
    'rim_points_px': points.tolist(),
    'ellipse': {'cx':cx,'cy':cy,'rx':rx,'ry':ry,'angle_degrees':float(np.degrees(angle))},
    'canvas_to_source_affine': affine,
    'rim_fit_rms_px': float(np.sqrt(np.mean(residual(fit.x)**2))),
    'limitations': 'Approximate rim registration. Lens perspective, dome distortion, glare, print texture and watermark remain. This is not a measured flat scan or exact planar rectification.'
  }
}
(OUT/'registration.json').write_text(json.dumps(registration, indent=2)+'\n')

# Show the landmarks and resulting ellipse, for an inspectable registration.
check = photo.copy()
draw = ImageDraw.Draw(check)
ellipse = []
for t in np.linspace(0, 2*np.pi, 720):
    x, y = rx*np.cos(t), ry*np.sin(t)
    ellipse.append((cx+c*x-s*y, cy+s*x+c*y))
draw.line(ellipse, fill=(240,50,170,255), width=3)
for x,y in points:
    draw.ellipse((x-5,y-5,x+5,y+5),fill=(25,200,245,255))
check.save(OUT/'photo-rim-registration.webp', quality=95, method=6)
print(json.dumps(registration['photograph'], indent=2))
