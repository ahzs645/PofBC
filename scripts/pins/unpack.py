"""Extract the matched source frames in sequence, ignoring Mac resource forks."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

source, output = map(Path, sys.argv[1:])
frames = json.loads(Path(__file__).with_name('frames.json').read_text())
output.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(source) as archive:
    for frame, info in frames.items():
        raw = archive.read('untitled folder/' + info['file'])
        if hashlib.sha256(raw).hexdigest() != info['sha256']:
            raise ValueError(info['file'])
        (output / f'{int(frame):02d}{Path(info["file"]).suffix}').write_bytes(raw)
