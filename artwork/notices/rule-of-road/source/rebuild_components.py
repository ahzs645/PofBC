"""Rebuild both authored title components, then rebuild the notices."""
from pathlib import Path
import importlib.util, subprocess, sys

HERE=Path(__file__).resolve().parent
PACKAGE=HERE.parent
def module(name):
    spec=importlib.util.spec_from_file_location(name,HERE/(name+'.py'))
    result=importlib.util.module_from_spec(spec);spec.loader.exec_module(result);return result

a=module('headline1920')
svg='<svg xmlns="http://www.w3.org/2000/svg" width="1438" height="1473" viewBox="0 0 1438 1473"><title>1920 custom condensed Roman title</title>'+a.contents()+'</svg>'
(PACKAGE/'components/headline-1920.svg').write_text(svg)
b=module('headline1921')
(PACKAGE/'components/headline-1921.svg').write_text(b.svg(3,True,True))
subprocess.run([sys.executable,str(HERE/'build_notices.py')],check=True)
