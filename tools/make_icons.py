#!/usr/bin/env python3
"""Generate favicon.ico + apple-touch-icon.png from the logo's truck mark.

Redraws the icon from assets/img/logo.svg (navy #1F3A93 truck with baseline
filler, orange #F7931E box and speed lines, white cut-outs, white wheel rings)
with Pillow, so the raster favicons match without needing an SVG renderer.
"""
from PIL import Image, ImageDraw

NAVY = (31, 58, 147)     # #1F3A93 — logo truck blue
ORANGE = (247, 147, 30)  # #F7931E — logo accents
WHITE = (255, 255, 255)

# Icon geometry taken from the logo SVG, in its local coordinate box:
# x -10..138, y -2..96  (148 x 98)
LW, LH = 148.0, 98.0


def draw_mark(px, pad_ratio=0.10):
    """Draw the truck mark into a px x px transparent RGBA image."""
    img = Image.new("RGBA", (px, px), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    s = px * (1 - 2 * pad_ratio) / LW      # uniform scale to fit the width
    ox = px * pad_ratio
    oy = (px - LH * s) / 2                 # center vertically

    def X(x): return ox + (x + 10) * s
    def Y(y): return oy + (y + 2) * s

    # Speed lines (orange)
    for x1, y1, x2, y2 in [(0, 32, 20, 32), (-10, 52, 15, 52), (5, 72, 25, 72)]:
        d.line([X(x1), Y(y1), X(x2), Y(y2)], fill=ORANGE, width=max(2, round(7 * s)))

    # Cargo body + flat baseline filler + cab (navy)
    d.rounded_rectangle([X(30), Y(20), X(103), Y(80)], radius=8 * s, fill=NAVY)
    d.rectangle([X(30), Y(72), X(138), Y(80)], fill=NAVY)
    d.polygon([(X(101), Y(42)), (X(124), Y(42)), (X(138), Y(56)),
               (X(138), Y(80)), (X(101), Y(80))], fill=NAVY)

    # Cab window (white)
    d.polygon([(X(108), Y(48)), (X(122), Y(48)), (X(128), Y(54)),
               (X(128), Y(60)), (X(108), Y(60))], fill=WHITE)

    # Forward arrow cut into the cargo side (white)
    aw = max(2, round(6 * s))
    d.line([X(42), Y(58), X(86), Y(58)], fill=WHITE, width=aw)
    d.line([X(76), Y(48), X(86), Y(58)], fill=WHITE, width=aw)
    d.line([X(76), Y(68), X(86), Y(58)], fill=WHITE, width=aw)

    # Cardboard box (orange) with navy tape lines
    d.rounded_rectangle([X(44), Y(-2), X(88), Y(38)], radius=5 * s, fill=ORANGE)
    tw = max(2, round(3 * s))
    d.line([X(44), Y(10), X(66), Y(16), X(88), Y(10)], fill=NAVY, width=tw, joint="curve")
    d.line([X(66), Y(16), X(66), Y(38)], fill=NAVY, width=tw)

    # Wheels: navy tire with white ring, white hub
    for cx in (55, 118):
        r = 14 * s
        d.ellipse([X(cx) - r, Y(82) - r, X(cx) + r, Y(82) + r],
                  fill=NAVY, outline=WHITE, width=max(2, round(3 * s)))
        r2 = 6 * s
        d.ellipse([X(cx) - r2, Y(82) - r2, X(cx) + r2, Y(82) + r2], fill=WHITE)

    return img


def on_white(img, bg=WHITE):
    out = Image.new("RGBA", img.size, bg + (255,))
    out.alpha_composite(img)
    return out


if __name__ == "__main__":
    import os
    root = os.path.join(os.path.dirname(__file__), "..", "assets", "img")

    # apple-touch-icon: 180x180, opaque (iOS dislikes transparency)
    on_white(draw_mark(180)).convert("RGB").save(os.path.join(root, "apple-touch-icon.png"))

    # favicon.ico: 16/32/48 (Pillow scales the largest frame down to each size)
    on_white(draw_mark(48)).save(
        os.path.join(root, "favicon.ico"),
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    print("apple-touch-icon.png + favicon.ico written (new truck mark)")
