#!/usr/bin/env python3
"""makeAndroidIcons.py — icona di ITALIA CHIAMÒ: tricolore a tutta icona + fumetto scuro con tre puntini.
Uso (in locale; le icone generate sono già nel repository):
  pip install cairocffi
  python3 tools/makeAndroidIcons.py android/app/src/main/res public/icons
"""
import os, sys, math
import cairocffi as cairo

S = 1024
GREEN = (0 / 255, 140 / 255, 69 / 255)    # verde bandiera
WHITE = (0.98, 0.98, 0.97)
RED = (205 / 255, 33 / 255, 42 / 255)     # rosso bandiera
INK = (23 / 255, 33 / 255, 43 / 255)
DENSITIES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
ADAPTIVE = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}


def rrect(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    c.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    c.close_path()


def flag(c):
    """Tricolore verticale a tutta icona."""
    for i, col in enumerate((GREEN, WHITE, RED)):
        c.set_source_rgb(*col)
        c.rectangle(i * S / 3, 0, S / 3 + 1, S)
        c.fill()


def bubble_path(c):
    w, h, r = 600, 400, 110
    x, y = -w / 2, -h / 2 - 40
    rrect(c, x, y, w, h, r)
    # coda del fumetto, attaccata al bordo inferiore sinistro
    c.move_to(-170, y + h - 2)
    c.line_to(-215, y + h + 120)
    c.line_to(-60, y + h - 2)
    c.close_path()


def bubble(c, scale):
    """Fumetto scuro con tre puntini nei colori della bandiera."""
    c.save()
    c.translate(S / 2, S / 2)
    c.scale(scale, scale)
    c.save(); c.translate(0, 18); bubble_path(c); c.set_source_rgba(0, 0, 0, 0.22); c.fill(); c.restore()  # ombra
    bubble_path(c); c.set_source_rgb(*INK); c.fill()
    for k, col in zip((-150, 0, 150), (GREEN, WHITE, RED)):
        c.set_source_rgb(*col); c.arc(k, -40, 50, 0, 2 * math.pi); c.fill()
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


def main(res, web):
    def square(c):
        rrect(c, 0, 0, S, S, S * 0.22); c.clip(); flag(c); bubble(c, 1.0)
    def rnd(c):
        c.arc(S / 2, S / 2, S / 2, 0, 2 * math.pi); c.clip(); flag(c); bubble(c, 0.9)
    def full(c):            # icona "maskable" del web: a tutta superficie
        flag(c); bubble(c, 0.8)
    def fg(c):              # zona sicura delle icone adattive Android
        bubble(c, 0.8)
    sq, rd, fo, bg, fl = surface(square), surface(rnd), surface(fg), surface(flag), surface(full)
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
    if web:
        save(sq, f"{web}/icon-192.png", 192)
        save(sq, f"{web}/icon-512.png", 512)
        save(fl, f"{web}/icon-maskable-512.png", 512)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "android/app/src/main/res", sys.argv[2] if len(sys.argv) > 2 else None)
