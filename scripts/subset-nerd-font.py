#!/usr/bin/env python3
"""Subset the Nerd Font symbol font to the codepoints used by ICON_MAP.

Usage:
    python3 scripts/subset-nerd-font.py
    python3 scripts/subset-nerd-font.py --source path/to/SymbolsNerdFont-full.woff2

The full font is kept outside public/ (assets/fonts/SymbolsNerdFont-full.woff2)
so it is never served to visitors. Re-run this script whenever ICON_MAP in
components/ui/icon.tsx gains a new glyph.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.subset import main as subset_main

ROOT = Path(__file__).resolve().parent.parent
ICON_SOURCE = ROOT / "components" / "ui" / "icon.tsx"
DEFAULT_SOURCE = ROOT / "assets" / "fonts" / "SymbolsNerdFont-full.woff2"
DEFAULT_OUTPUT = ROOT / "public" / "fonts" / "SymbolsNerdFont.woff2"


def extract_codepoints(icon_source: Path) -> list[int]:
    source = icon_source.read_text(encoding="utf-8")
    match = re.search(r"export const ICON_MAP = \{(.*?)\} as const;", source, re.S)
    if not match:
        raise RuntimeError(f"Could not find ICON_MAP in {icon_source}")

    codepoints: set[int] = set()
    for braced, plain in re.findall(r"\\u\{([0-9a-fA-F]+)\}|\\u([0-9a-fA-F]{4})", match.group(1)):
        codepoints.add(int(braced or plain, 16))

    if not codepoints:
        raise RuntimeError("No Unicode codepoints found in ICON_MAP")
    return sorted(codepoints)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()

    if not args.source.exists():
        print(f"Full font not found: {args.source}", file=sys.stderr)
        return 1

    codepoints = extract_codepoints(ICON_SOURCE)
    args.output.parent.mkdir(parents=True, exist_ok=True)

    unicodes = ",".join(f"U+{cp:04X}" for cp in codepoints)
    subset_main(
        [
            str(args.source),
            f"--unicodes={unicodes}",
            f"--output-file={args.output}",
            "--flavor=woff2",
            "--layout-features=*",
        ]
    )

    subset = TTFont(args.output)
    cmap = subset.getBestCmap() or {}
    missing = [cp for cp in codepoints if cp not in cmap]
    if missing:
        print(
            "Subset is missing codepoints: " + ", ".join(f"U+{cp:04X}" for cp in missing),
            file=sys.stderr,
        )
        return 1

    print(
        f"Subset {len(codepoints)} codepoints -> {args.output.relative_to(ROOT)} "
        f"({args.output.stat().st_size / 1024:.1f} KB)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
