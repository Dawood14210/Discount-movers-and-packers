#!/usr/bin/env python3
"""Composite the real Discount Movers & Packers livery onto the site photos.
Exact text (no AI spelling risk): DISCOUNT MOVERS & PACKERS / 0505091592."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONT_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

BLUE = (21, 101, 192)      # #1565C0  DISCOUNT
NAVY = (27, 60, 137)       # #1B3C89  MOVERS & PACKERS / phone
RED = (216, 35, 42)        # #D8232A  accents
WHITE = (255, 255, 255)


def find_coeffs(dst, src):
    """Homography mapping dst (output quad) -> src (input rect) for PIL PERSPECTIVE."""
    A, B = [], []
    for (x, y), (u, v) in zip(dst, src):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.append(u)
        A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); B.append(v)
    return tuple(np.linalg.solve(np.array(A, float), np.array(B, float)))


def tw(d, t, f):
    b = d.textbbox((0, 0), t, font=f)
    return b[2] - b[0]


def fit_font(t, maxw, start, path=FONT_B):
    for s in range(start, 7, -1):
        f = ImageFont.truetype(path, s)
        d = ImageDraw.Draw(Image.new("RGBA", (8, 8)))
        if tw(d, t, f) <= maxw:
            return f
    return ImageFont.truetype(path, 8)


def ctext(d, cx, y, t, font, fill, alpha=255):
    w = tw(d, t, font)
    col = fill + (alpha,)
    d.text((cx - w / 2, y), t, font=font, fill=col)


def dm_icon(px, alpha=255):
    """House outline with DM, like the truck door logo."""
    img = Image.new("RGBA", (px, px), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    lw = max(3, px // 12)
    roof = [(px * 0.08, px * 0.44), (px * 0.5, px * 0.06), (px * 0.92, px * 0.44)]
    d.line([roof[0], roof[1], roof[2]], fill=RED + (alpha,), width=lw, joint="curve")
    m = px * 0.06
    d.rectangle([px * 0.18, px * 0.44, px * 0.82, px * 0.92],
                outline=NAVY + (alpha,), width=lw)
    f = ImageFont.truetype(FONT_B, int(px * 0.34))
    b = d.textbbox((0, 0), "DM", font=f)
    d.text((px / 2 - (b[2] - b[0]) / 2, px * 0.51), "DM", font=f, fill=NAVY + (alpha,))
    return img


def livery_stack(w, h, with_icon=False):
    """Stacked livery for truck side panels: name + services + phone."""
    dec = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(dec)
    pad = max(8, w // 22)
    maxw = w - 2 * pad
    f1 = fit_font("DISCOUNT", maxw, int(h * 0.24))
    f2 = fit_font("MOVERS & PACKERS", maxw, int(h * 0.135))
    f3 = fit_font("Packing • Shifting • Handyman", maxw, int(h * 0.085), FONT_R)
    f4 = fit_font("0505091592", maxw, int(h * 0.17))
    h1, h2, h3, h4 = f1.size * 1.15, f2.size * 1.2, f3.size * 1.35, f4.size * 1.15
    gap = h * 0.03
    total = h1 + h2 + h3 + h4 + 3 * gap
    y = (h - total) / 2
    cx = w / 2
    if with_icon:
        pass  # icon handled by caller band layout
    ctext(d, cx, y, "DISCOUNT", f1, BLUE); y += h1 + gap
    ctext(d, cx, y, "MOVERS & PACKERS", f2, NAVY); y += h2 + gap
    ctext(d, cx, y, "Packing • Shifting • Handyman", f3, NAVY); y += h3 + gap
    ctext(d, cx, y, "0505091592", f4, NAVY)
    return dec


def livery_band(w, h):
    """Horizontal band: icon + two-color name, services+phone line below (about-team)."""
    dec = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(dec)
    ic = dm_icon(int(h * 0.62))
    d._image = None
    # line 1
    f1 = fit_font("DISCOUNT", w * 0.5, int(h * 0.42))
    f2 = fit_font("MOVERS & PACKERS", w * 0.42, int(h * 0.27))
    line1 = "DISCOUNT"  # drawn two-color after icon
    w1 = tw(d, "DISCOUNT", f1)
    w2 = tw(d, "MOVERS & PACKERS", f2)
    gap1 = int(h * 0.08)
    icon_w = int(h * 0.62)
    tot = icon_w + gap1 + w1 + int(h * 0.12) + w2
    x = (w - tot) / 2
    y1 = h * 0.04
    dec.alpha_composite(ic, (int(x), int(y1 + (f1.size * 1.1 - icon_w) / 2)))
    x += icon_w + gap1
    d.text((x, y1), "DISCOUNT", font=f1, fill=BLUE + (255,)); x += w1 + int(h * 0.12)
    d.text((x, y1), "MOVERS & PACKERS", font=f2, fill=NAVY + (255,))
    # line 2
    f3 = fit_font("Packing • Shifting • Handyman  ·  0505091592",
                  w * 0.9, int(h * 0.3), FONT_R)
    # draw services navy and phone red for pop
    s1, s2 = "Packing • Shifting • Handyman  ·  ", "0505091592"
    w3 = tw(d, s1 + s2, f3)
    x2 = (w - w3) / 2
    y2 = h * 0.56
    d.text((x2, y2), s1, font=f3, fill=NAVY + (255,))
    d.text((x2 + tw(d, s1, f3), y2), s2, font=f3, fill=RED + (255,))
    return dec


def box_stamp(w, h):
    """Print-style stamp for cardboard boxes."""
    dec = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(dec)
    pad = max(6, w // 16)
    maxw = w - 2 * pad
    f1 = fit_font("DISCOUNT", maxw, int(h * 0.20))
    f2 = fit_font("MOVERS & PACKERS", maxw, int(h * 0.115))
    f3 = fit_font("We help you move", maxw, int(h * 0.075), FONT_R)
    f4 = fit_font("Packing • Shifting • Handyman", maxw, int(h * 0.065), FONT_R)
    f5 = fit_font("0505091592", maxw, int(h * 0.14))
    gap = h * 0.035
    total = sum(f.size * 1.2 for f in (f1, f2, f3, f4, f5)) + 4 * gap
    y = (h - total) / 2
    cx = w / 2
    ctext(d, cx, y, "DISCOUNT", f1, BLUE, 235); y += f1.size * 1.2 + gap
    ctext(d, cx, y, "MOVERS & PACKERS", f2, NAVY, 235); y += f2.size * 1.2 + gap
    ctext(d, cx, y, "We help you move", f3, RED, 225); y += f3.size * 1.2 + gap
    ctext(d, cx, y, "Packing • Shifting • Handyman", f4, NAVY, 225); y += f4.size * 1.2 + gap
    ctext(d, cx, y, "0505091592", f5, NAVY, 240)
    return dec


def mini_stamp(w, h):
    """Small stamp for small box faces."""
    dec = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(dec)
    pad = 6
    maxw = w - 2 * pad
    f1 = fit_font("DISCOUNT", maxw, int(h * 0.32))
    f2 = fit_font("MOVERS & PACKERS", maxw, int(h * 0.17))
    f3 = fit_font("0505091592", maxw, int(h * 0.22))
    gap = h * 0.05
    total = f1.size * 1.15 + f2.size * 1.2 + f3.size * 1.15 + 2 * gap
    y = (h - total) / 2
    ctext(d, w / 2, y, "DISCOUNT", f1, BLUE, 235); y += f1.size * 1.15 + gap
    ctext(d, w / 2, y, "MOVERS & PACKERS", f2, NAVY, 235); y += f2.size * 1.2 + gap
    ctext(d, w / 2, y, "0505091592", f3, NAVY, 240)
    return dec


def place(img, decal, quad, alpha=255):
    """Perspective-paste decal onto quad TL,TR,BR,BL of RGBA img."""
    if alpha < 255:
        a = decal.getchannel("A").point(lambda p: int(p * alpha / 255))
        decal.putalpha(a)
    src = [(0, 0), (decal.width, 0), (decal.width, decal.height), (0, decal.height)]
    coeffs = find_coeffs([tuple(p) for p in quad], src)
    warped = decal.transform(img.size, Image.Transform.PERSPECTIVE, coeffs)
    img.alpha_composite(warped)


def load(name):
    im = Image.open(f"assets/img/{name}.jpg").convert("RGBA")
    return im


def save(im, name):
    im.convert("RGB").save(f"assets/img/{name}.jpg", quality=93)
    print("branded", name)


def main(targets):
    # ---------------- about-team: band above heads (640x102) ----------------
    if "about-team" in targets:
        im = load("about-team")
        dec = livery_band(640, 102)
        place(im, dec, [(550, 70), (1190, 70), (1190, 172), (550, 172)])
        save(im, "about-team")

    # ---------------- hero-shifting: flat side panel ----------------
    if "hero-shifting" in targets:
        im = load("hero-shifting")
        dec = livery_stack(274, 223)
        place(im, dec, [(918, 243), (1192, 245), (1192, 466), (918, 468)])
        save(im, "hero-shifting")

    # ---------------- service-loading: angled flank ----------------
    if "service-loading" in targets:
        im = load("service-loading")
        dec = livery_stack(266, 324)
        place(im, dec, [(938, 167), (1204, 181), (1204, 478), (938, 491)])
        save(im, "service-loading")

    # ---------------- service-office: small side panel ----------------
    if "service-office" in targets:
        im = load("service-office")
        dec = livery_stack(177, 153)
        place(im, dec, [(155, 313), (332, 318), (332, 466), (155, 470)])
        save(im, "service-office")

    # ---------------- service-packing: big box front face ----------------
    if "service-packing" in targets:
        im = load("service-packing")
        dec = box_stamp(338, 400)
        place(im, dec, [(1022, 258), (1360, 244), (1360, 652), (1022, 655)], alpha=245)
        save(im, "service-packing")

    # ---------------- hero-packing: top box front face (inset) ----------------
    if "hero-packing" in targets:
        im = load("hero-packing")
        dec = mini_stamp(126, 68)
        place(im, dec, [(1097, 244), (1221, 240), (1221, 307), (1097, 310)], alpha=245)
        save(im, "hero-packing")


if __name__ == "__main__":
    import sys
    all_targets = ["about-team", "hero-shifting", "service-loading",
                   "service-office", "service-packing", "hero-packing"]
    t = sys.argv[1:] or all_targets
    print("NOTE: images already stamped must not be re-run;",
          "targets:", t)
    main(t)
    print("done")
