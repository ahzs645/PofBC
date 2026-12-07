"""Render the actual GLB for visual review, using Blender 4.x in background mode.

Run from the repository root:
  blender --background --python artwork/pins/three-billionth-tree/source/render_model.py

Optional arguments after --: --input FILE --output DIR --samples 32 --resolution 900
The imported mesh, materials and embedded image are not replaced or retouched.
"""
import argparse
import hashlib
import json
from pathlib import Path
import sys

import bpy
from mathutils import Vector


HERE = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--input', type=Path, default=HERE.parent / 'three-billionth-tree-1993.glb')
parser.add_argument('--output', type=Path, default=HERE.parent / 'qa')
parser.add_argument('--samples', type=int, default=32)
parser.add_argument('--resolution', type=int, default=900)
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
args.output.mkdir(parents=True, exist_ok=True)

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(args.input.resolve()))
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = args.samples
# CPU Blender builds do not all include OpenImageDenoise; keep this reproducible without it.
scene.cycles.use_denoising = False
scene.cycles.use_adaptive_sampling = True
scene.render.threads_mode = 'FIXED'
scene.render.threads = 4
scene.render.resolution_x = args.resolution
scene.render.resolution_y = args.resolution
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.film_transparent = False
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'

world = bpy.data.worlds.new('Neutral studio')
world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.78, 0.77, 0.73, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.6
scene.world = world


def aim(obj, point=(0, 0, 0)):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat('-Z', 'Y').to_euler()


def area(name, position, energy, size, size_y=None):
    light = bpy.data.lights.new(name, 'AREA')
    light.energy = energy
    light.shape = 'RECTANGLE'
    light.size = size
    light.size_y = size if size_y is None else size_y
    obj = bpy.data.objects.new(name, light)
    scene.collection.objects.link(obj)
    obj.location = position
    aim(obj)


# Softboxes provide metal reflections without changing the imported material definitions.
area('Front key', (-0.065, -0.085, 0.095), 0.65, 0.085)
area('Back key', (0.060, 0.085, 0.095), 0.75, 0.085)
area('Side strip', (-0.085, 0.025, 0.025), 0.22, 0.025, 0.09)
area('Top softbox', (0, 0, 0.12), 0.30, 0.08)

camera_data = bpy.data.cameras.new('Review camera')
camera_data.type = 'ORTHO'
camera_data.ortho_scale = 0.073
camera_data.clip_start = 0.001
camera_data.clip_end = 10
camera = bpy.data.objects.new('Review camera', camera_data)
scene.collection.objects.link(camera)
scene.camera = camera

# glTF +Y becomes Blender +Z; the printed face (+Z in glTF) faces Blender -Y.
views = {
    'front': (0.026, -0.120, 0.028),
    'back': (-0.030, 0.120, 0.036),
}
for name, position in views.items():
    camera.location = position
    aim(camera, (0, 0.002, 0))
    scene.render.filepath = str((args.output / f'model-{name}.png').resolve())
    bpy.ops.render.render(write_still=True)

report = {
    'input': args.input.name,
    'inputSha256': hashlib.sha256(args.input.read_bytes()).hexdigest(),
    'renderer': f'Blender {bpy.app.version_string}, Cycles CPU',
    'samples': args.samples,
    'resolution': [args.resolution, args.resolution],
    'units': 'metres',
    'geometryAndMaterials': 'Imported from the actual GLB without replacement or modification.',
    'views': {name: {'cameraMetres': position, 'image': f'model-{name}.png'} for name, position in views.items()},
    'scope': 'Independent offline visual review. This is not a browser/WebGL acceptance test or a measured manufacturing model.',
}
(args.output / 'model-render.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps({'result': 'rendered', 'output': str(args.output), 'images': list(views)}, indent=2))
