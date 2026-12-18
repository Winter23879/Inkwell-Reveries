"""Generate the Inkwell app icons. Requires Pillow."""

from pathlib import Path
from PIL import Image, ImageDraw

PUBLIC = Path(__file__).resolve().parents[1] / "public"
INK = (20, 18, 15)
GOLD = (194, 155, 97)


def bezier(a, b, c, d, steps=40):
    points = []
    for i in range(steps + 1):
        t = i / steps
        u = 1 - t
        points.append((
            u**3 * a[0] + 3 * u**2 * t * b[0] + 3 * u * t**2 * c[0] + t**3 * d[0],
            u**3 * a[1] + 3 * u**2 * t * b[1] + 3 * u * t**2 * c[1] + t**3 * d[1],
        ))
    return points


def icon(size, maskable=False):
    scale = 4
    canvas = Image.new("RGB", (size * scale, size * scale), INK)
    draw = ImageDraw.Draw(canvas)
    s = size * scale
    inset = 0.12 if maskable else 0.075
    draw.rounded_rectangle(
        (s * inset, s * inset, s * (1 - inset), s * (1 - inset)),
        radius=s * 0.075, outline=(104, 82, 51), width=max(2, round(s * 0.004)),
    )

    def point(pair):
        return (pair[0] * s, pair[1] * s)

    leaf = (
        bezier((.69, .22), (.47, .23), (.35, .37), (.34, .65))
        + bezier((.34, .65), (.48, .62), (.68, .49), (.69, .22))[1:]
    )
    draw.polygon([point(p) for p in leaf], fill=GOLD)
    draw.line(
        [point(p) for p in bezier((.28, .78), (.39, .55), (.52, .38), (.67, .24))],
        fill=(241, 218, 176), width=round(s * .012), joint="curve",
    )
    draw.ellipse((s*.67, s*.20, s*.70, s*.23), fill=(241, 218, 176))
    return canvas.resize((size, size), Image.Resampling.LANCZOS)


for name, pixels, maskable in (
    ("app-icon-192.png", 192, False),
    ("app-icon-512.png", 512, False),
    ("app-icon-maskable-512.png", 512, True),
    ("apple-touch-icon.png", 180, False),
):
    icon(pixels, maskable).save(PUBLIC / name, optimize=True)
