#!/usr/bin/env python3
"""makeOgImage.py — anteprima social 1200x630 (WhatsApp, Facebook, Telegram…).
Uso: python3 tools/makeOgImage.py public/og-image.png
"""
import sys, math
import cairocffi as cairo

W, H = 1200, 630
GREEN = (0 / 255, 140 / 255, 69 / 255)
RED = (205 / 255, 33 / 255, 42 / 255)
INK = (23 / 255, 33 / 255, 43 / 255)
PAPER = (250 / 255, 249 / 255, 246 / 255)
SERIF = "Lora"
SANS = "DM Sans"


def rrect(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    c.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    c.close_path()


def text(c, s, x, y, size, font=SANS, bold=True, color=INK):
    c.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size)
    c.set_source_rgb(*color)
    c.move_to(x, y)
    c.show_text(s)
    return c.text_extents(s)


def main(out):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(s)
    c.set_source_rgb(*PAPER); c.paint()
    # banda tricolore a sinistra
    for i, col in enumerate((GREEN, (1, 1, 1), RED)):
        c.set_source_rgb(*col); c.rectangle(0, i * H / 3, 26, H / 3 + 1); c.fill()
    # logo
    text(c, "ITALIA CHIAMÒ", 80, 150, 78, SERIF)
    for i, col in enumerate((GREEN, (0.85, 0.84, 0.8), RED)):
        c.set_source_rgb(*col); c.rectangle(84 + i * 70, 178, 70, 8); c.fill()
    text(c, "Ogni giorno, l’Italia risponde.", 80, 260, 40, SANS, False, (0.24, 0.28, 0.32))
    # card domanda
    rrect(c, 80, 320, 1040, 230, 34); c.set_source_rgb(1, 1, 1); c.fill_preserve()
    c.set_source_rgb(0.9, 0.89, 0.86); c.set_line_width(2); c.stroke()
    text(c, "La domanda di oggi", 120, 380, 28, SANS, True, GREEN)
    text(c, "Una domanda, due risposte.", 120, 440, 44)
    text(c, "Vota in un tocco e scopri cosa pensa la tua regione.", 120, 500, 30, SANS, False, (0.36, 0.41, 0.46))
    # pulsante
    rrect(c, 840, 388, 240, 76, 38); c.set_source_rgb(*GREEN); c.fill()
    c.select_font_face(SANS, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); c.set_font_size(36)
    xb, _, w, _, _, _ = c.text_extents("E tu?")
    text(c, "E tu?", 960 - w / 2 - xb, 438, 36, SANS, True, (1, 1, 1))
    s.write_to_png(out)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "public/og-image.png")
