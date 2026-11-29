"""Re-export the finished SVG masters to vector PDF and transparent PNG with Inkscape."""
from pathlib import Path
import subprocess
root=Path(__file__).resolve().parent
for kind in ['pdf','png']:(root/kind).mkdir(exist_ok=True)
for p in sorted((root/'svg').glob('*.svg')):
    for ext in ['pdf','png']:
        cmd=['inkscape',str(p),'--export-filename='+str(root/ext/(p.stem+'.'+ext))]
        if ext=='png':cmd.append('--export-width='+('3600' if 'corporate' in p.stem else '2400'))
        subprocess.run(cmd,check=True)
print('PDF and PNG exports refreshed from the SVG masters.')
