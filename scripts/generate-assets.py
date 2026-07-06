#!/usr/bin/env python3
"""Generate AquaCards icon, adaptive icon foreground and splash icon.

Concept: rounded square pale aqua background with four small water cards
(morning / afternoon / evening / night tints), each carrying a small water
line mark. No text on the icon, "AquaCards" name on the splash image.

Run from the project root:  python3 scripts/generate-assets.py
Requires Pillow:            pip install pillow
"""

import os
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")

AQUA_BG = (223, 242, 239, 255)        # pale aqua
CARD_COLORS = [
    ((252, 243, 219, 255), (217, 166, 46, 255)),   # morning
    ((228, 241, 251, 255), (63, 135, 197, 255)),   # afternoon
    ((237, 232, 247, 255), (123, 104, 181, 255)),  # evening
    ((34, 48, 79, 255), (143, 180, 227, 255)),     # night
]
TEXT_COLOR = (46, 64, 87, 255)        # deep blue-gray
SPLASH_BG = (242, 250, 248, 255)      # near-white aqua


def rounded_rect(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_four_cards(draw, cx, cy, block, gap, radius_scale=0.18):
    """Draw the 2x2 four-card symbol centered at (cx, cy)."""
    half = gap // 2
    positions = [
        (cx - block - half, cy - block - half),  # top-left: morning
        (cx + half, cy - block - half),          # top-right: afternoon
        (cx - block - half, cy + half),          # bottom-left: evening
        (cx + half, cy + half),                  # bottom-right: night
    ]
    radius = int(block * radius_scale)
    for (x, y), (bg, accent) in zip(positions, CARD_COLORS):
        rounded_rect(draw, [x, y, x + block, y + block], radius, fill=bg)
        # small water line near the bottom of each card
        line_h = max(3, block // 9)
        margin = block // 6
        ly = y + block - margin - line_h
        rounded_rect(
            draw,
            [x + margin, ly, x + block - margin, ly + line_h],
            line_h // 2,
            fill=accent,
        )
        # small drop mark (circle) above the line
        drop_r = max(2, block // 10)
        dcx, dcy = x + block // 2, y + int(block * 0.38)
        draw.ellipse([dcx - drop_r, dcy - drop_r, dcx + drop_r, dcy + drop_r], fill=accent)


def make_icon(path, size=1024, transparent=False):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    if not transparent:
        rounded_rect(draw, [0, 0, size - 1, size - 1], size // 5, fill=AQUA_BG)
        block = int(size * 0.34)
        gap = int(size * 0.06)
    else:
        # Adaptive icon foreground: keep symbol inside the safe zone.
        block = int(size * 0.26)
        gap = int(size * 0.05)
    draw_four_cards(draw, size // 2, size // 2, block, gap)
    img.save(path)
    print("wrote", path)


def load_font(size):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf",
        "/Library/Fonts/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def make_splash_icon(path, size=1024):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    block = int(size * 0.27)
    gap = int(size * 0.05)
    draw_four_cards(draw, size // 2, int(size * 0.42), block, gap)
    font = load_font(int(size * 0.11))
    text = "AquaCards"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    draw.text(((size - tw) // 2, int(size * 0.80)), text, font=font, fill=TEXT_COLOR)
    img.save(path)
    print("wrote", path)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    make_icon(os.path.join(OUT_DIR, "icon.png"), 1024, transparent=False)
    make_icon(os.path.join(OUT_DIR, "adaptive-icon.png"), 1024, transparent=True)
    make_splash_icon(os.path.join(OUT_DIR, "splash-icon.png"), 1024)


if __name__ == "__main__":
    main()
