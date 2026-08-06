from __future__ import annotations

import os
from pathlib import Path

from reportlab.graphics.barcode import qr


TARGET_URL = os.environ.get("QR_TARGET_URL", "http://localhost:3000/").strip()
OUTPUT_PATH = Path("public/qr-birokovacs.svg")
QUIET_ZONE = 4
MODULE_SIZE = 10
BACKGROUND = "#fffaf0"
FOREGROUND = "#283325"


def build_svg(target_url: str) -> str:
    widget = qr.QrCodeWidget(target_url)
    widget.qr.make()

    module_count = widget.qr.getModuleCount()
    canvas_modules = module_count + QUIET_ZONE * 2
    canvas_size = canvas_modules * MODULE_SIZE

    rects: list[str] = []
    for row in range(module_count):
        for column in range(module_count):
            if widget.qr.isDark(row, column):
                x = (column + QUIET_ZONE) * MODULE_SIZE
                y = (row + QUIET_ZONE) * MODULE_SIZE
                rects.append(
                    f'<rect x="{x}" y="{y}" width="{MODULE_SIZE}" height="{MODULE_SIZE}" />'
                )

    return "\n".join(
        [
            '<?xml version="1.0" encoding="UTF-8"?>',
            f'<!-- Target URL: {target_url} -->',
            (
                f'<svg xmlns="http://www.w3.org/2000/svg" '
                f'viewBox="0 0 {canvas_size} {canvas_size}" role="img" '
                f'aria-label="QR-kód a Katalin és Zsombor esküvői oldal kezdőlapjához">'
            ),
            f'<rect width="{canvas_size}" height="{canvas_size}" fill="{BACKGROUND}" />',
            f'<g fill="{FOREGROUND}">',
            *rects,
            "</g>",
            "</svg>",
            "",
        ]
    )


def main() -> None:
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(build_svg(TARGET_URL), encoding="utf-8")
    print(f"Wrote {OUTPUT_PATH} for {TARGET_URL}")


if __name__ == "__main__":
    main()
