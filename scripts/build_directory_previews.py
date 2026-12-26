#!/usr/bin/env python3
"""Make a logo directory's previews: python3 scripts/build_directory_previews.py fire-departments

Each published raster in public/<directory>/logos gets a WebP no larger than 480 px on its long side
in public/<directory>/previews; the original stays the download. An SVG is its own preview. Used by
the fire departments and the First Nations. Run with --check to fail when a preview is missing or no
longer belongs to a logo.
"""
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DIRECTORIES = ('fire-departments', 'first-nations')
LONG_SIDE = 480
RASTER = {'.png', '.jpg', '.jpeg', '.gif', '.webp'}


def preview(source: Path, target: Path) -> None:
    with Image.open(source) as image:
        image.seek(0)
        has_alpha = image.mode in ('RGBA', 'LA') or 'transparency' in image.info
        frame = image.convert('RGBA' if has_alpha else 'RGB')
        frame.thumbnail((LONG_SIDE, LONG_SIDE), Image.LANCZOS)
        frame.save(target, 'WEBP', quality=88, method=6)


def main() -> int:
    check = '--check' in sys.argv
    names = [arg for arg in sys.argv[1:] if not arg.startswith('--')]
    if len(names) != 1 or names[0] not in DIRECTORIES:
        print(f'Name one directory: {", ".join(DIRECTORIES)}')
        return 2
    logos = ROOT / 'public' / names[0] / 'logos'
    previews = ROOT / 'public' / names[0] / 'previews'
    previews.mkdir(parents=True, exist_ok=True)
    wanted, todo, problems = set(), [], []
    for source in sorted(logos.iterdir()):
        if source.suffix.lower() not in RASTER:
            continue
        target = previews / f'{source.stem}.webp'
        wanted.add(target.name)
        if target.exists() and target.stat().st_mtime >= source.stat().st_mtime:
            continue
        if check:
            if not target.exists():
                problems.append(f'missing preview for {source.name}')
            continue
        todo.append((source, target))
    if todo:
        with ProcessPoolExecutor() as pool:
            list(pool.map(preview, *zip(*todo)))
    for stale in sorted(previews.iterdir()):
        if stale.name not in wanted:
            if check:
                problems.append(f'{stale.name} has no logo')
            else:
                stale.unlink()
    if problems:
        print('\n'.join(problems))
        return 1
    print(f'{names[0]} previews: {len(wanted)} in place' + ('' if check else f', {len(todo)} written'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
