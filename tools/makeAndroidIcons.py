#!/usr/bin/env python3
"""makeAndroidIcons.py — disegna l'icona di ITALIA CHIAMÒ (due fumetti che si rispondono) per Android.
Uso (in locale; le icone generate sono già nel repository):
  pip install cairocffi
  python3 tools/makeAndroidIcons.py android/app/src/main/res
"""
import os, sys, math
import cairocffi as cairo

S = 1024
GREEN = (8 / 255, 107 / 255, 76 / 255)
GREEN_DARK = (5 / 255, 82 / 255, 58 / 255)
WHITE = (250 / 255, 249 / 255, 246 / 255)
RED = (200 / 255, 62 / 255, 73 / 255)
DENSITIES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
ADAPTIVE = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}


def rrect(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    c.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    c.close_path()


def background(c):
    g = cairo.LinearGradient(0, 0, S, S)
    g.add_color_stop_rgb(0, *GREEN)
    g.add_color_stop_rgb(1, *GREEN_DARK)
    c.set_source(g)
    c.paint()


def mark(c, scale):
    """Il simbolo del logo (coordinate originali 48x48), centrato e scalato sulla tela."""
    c.save()
    k = S * scale / 48
    c.translate(S / 2 - 24 * k, S / 2 - 24 * k)
    c.scale(k, k)
    # fumetto bianco
    rrect(c, 7, 13.5, 25, 16, 4)
    c.move_to(14, 29); c.line_to(13.5, 34); c.line_to(19.5, 29.5); c.close_path()
    c.set_source_rgb(*WHITE); c.fill()
    # fumetto rosso
    rrect(c, 20, 22, 21, 14.5, 4)
    c.move_to(31, 36); c.line_to(36, 40.5); c.line_to(36, 36); c.close_path()
    c.set_source_rgb(*RED); c.fill()
    # puntini verdi
    c.set_source_rgb(*GREEN)
    for x in (14.5, 19.5):
        c.arc(x, 21.5, 1.7, 0, 2 * math.pi); c.fill()
    c.restore()


def surface(draw):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S)
    draw(cairo.Context(s))
    return s


def save(src, path, size):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    t = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    c = cairo.Context(t)
    c.scale(size / S, size / S)
    p = cairo.SurfacePattern(src); p.set_filter(cairo.FILTER_BEST)
    c.set_source(p); c.paint()
    t.write_to_png(path)


def main(res):
    def square(c):
        rrect(c, 0, 0, S, S, S * 0.22); c.clip(); background(c); mark(c, 1.0)
    def rnd(c):
        c.arc(S / 2, S / 2, S / 2, 0, 2 * math.pi); c.clip(); background(c); mark(c, 0.9)
    def fg(c):
        mark(c, 0.66)   # zona sicura delle icone adattive
    sq, rd, fo, bg = surface(square), surface(rnd), surface(fg), surface(background)
    for d, px in DENSITIES.items():
        save(sq, f"{res}/mipmap-{d}/ic_launcher.png", px)
        save(rd, f"{res}/mipmap-{d}/ic_launcher_round.png", px)
    for d, px in ADAPTIVE.items():
        save(fo, f"{res}/mipmap-{d}/ic_launcher_foreground.png", px)
        save(bg, f"{res}/mipmap-{d}/ic_launcher_background.png", px)
    os.makedirs(f"{res}/mipmap-anydpi-v26", exist_ok=True)
    for name in ("ic_launcher", "ic_launcher_round"):
        with open(f"{res}/mipmap-anydpi-v26/{name}.xml", "w") as f:
            f.write('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
                    '    <background android:drawable="@mipmap/ic_launcher_background"/>\n'
                    '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n')


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "android/app/src/main/res")
