#!/usr/bin/env python3
"""Make the directory previews for the fire department emblems.

Each published raster in public/fire-departments/logos gets a WebP no larger than 480 px on its
long side in public/fire-departments/previews; the original stays the download. An SVG is its own
preview. Run with --check to fail when a preview is missing or no longer belongs to a logo.
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
LOGOS = ROOT / 'public/fire-departments/logos'
PREVIEWS = ROOT / 'public/fire-departments/previews'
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
    PREVIEWS.mkdir(parents=True, exist_ok=True)
    wanted, made, problems = set(), 0, []
    for source in sorted(LOGOS.iterdir()):
        if source.suffix.lower() not in RASTER:
            continue
        target = PREVIEWS / f'{source.stem}.webp'
        wanted.add(target.name)
        if target.exists() and target.stat().st_mtime >= source.stat().st_mtime:
            continue
        if check:
            if not target.exists():
                problems.append(f'missing preview for {source.name}')
            continue
        preview(source, target)
        made += 1
    for stale in sorted(PREVIEWS.iterdir()):
        if stale.name not in wanted:
            if check:
                problems.append(f'{stale.name} has no logo')
            else:
                stale.unlink()
    if problems:
        print('\n'.join(problems))
        return 1
    print(f'Fire department previews: {len(wanted)} in place' + ('' if check else f', {made} written'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
