#!/usr/bin/env python3
"""Generate Astra real launcher icons + splash PNGs from the approved 2C logo.

Source: ~/workspace/astra-app/media-generation-astra-logo-2c-trail-0-570a1ab5-338c-4f88-be6f-2dded9390a8f.webp
  1600x1600, dark violet nebula rounded-square with starlight 'A' + cyan
  shooting-star trail. The four corners OUTSIDE the rounded square are white
  (opaque) - they are removed (border-connected white -> transparent) before
  compositing so no white box ever appears on the violet backgrounds.
  NOTE: PIL ImageDraw.floodfill proved a no-op on this image (verified
  2026-12-03), so corner removal uses iterative numpy dilation instead.
Output: android/app/src/main/res/ tree + scripts/icon-assets.json
"""
import base64
import json
import os
from PIL import Image, ImageDraw, ImageFilter

LOGO = os.path.expanduser(
    "~/workspace/astra-app/media-generation-astra-logo-2c-trail-0-570a1ab5-338c-4f88-be6f-2dded9390a8f.webp")
RES = os.path.expanduser(
    "~/workspace/astra-app/astra/android/app/src/main/res")
OUT_JSON = os.path.expanduser(
    "~/workspace/astra-app/astra/scripts/icon-assets.json")

TOP = (124, 58, 237)      # #7C3AED violet
BOTTOM = (76, 29, 149)    # #4C1D95 deep violet

DENSITIES = ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"]
LEGACY = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
FOREGROUND = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}
# Existing splash.png dimensions per density (read from the current res tree)
SPLASH = {
    "drawable": (480, 320),
    "drawable-land-mdpi": (480, 320), "drawable-land-hdpi": (800, 480),
    "drawable-land-xhdpi": (1280, 720), "drawable-land-xxhdpi": (1600, 960),
    "drawable-land-xxxhdpi": (1920, 1280),
    "drawable-port-mdpi": (320, 480), "drawable-port-hdpi": (480, 800),
    "drawable-port-xhdpi": (720, 1280), "drawable-port-xxhdpi": (960, 1600),
    "drawable-port-xxxhdpi": (1280, 1920),
}


def load_logo():
    """Return the logo as RGBA with the white outside-corner regions transparent.

    Keeps only white-ish pixels CONNECTED to the image border (iterative
    numpy dilation from border seeds). Bright stars inside the artwork are
    enclosed by dark pixels, so they are untouched.
    """
    import numpy as np
    im = Image.open(LOGO).convert("RGBA")
    w, h = im.size
    rgb = im.convert("RGB")
    arr = np.asarray(rgb).astype(np.int16)
    white = arr.min(axis=2) > 235  # near-white pixels (corners ~249-255)
    mask = np.zeros((h, w), dtype=bool)
    mask[0, :] = white[0, :]
    mask[-1, :] = white[-1, :]
    mask[:, 0] = white[:, 0]
    mask[:, -1] = white[:, -1]
    while True:
        grown = mask.copy()
        grown[1:, :] |= mask[:-1, :]
        grown[:-1, :] |= mask[1:, :]
        grown[:, 1:] |= mask[:, :-1]
        grown[:, :-1] |= mask[:, 1:]
        grown &= white
        if (grown == mask).all():
            break
        mask = grown
    print(f"corner-white pixels removed: {int(mask.sum())} "
          f"({100.0 * mask.sum() / mask.size:.2f}% of frame)")
    m_img = Image.fromarray((mask * 255).astype("uint8"), "L")
    # Feather the cut edge slightly so the rounded corner stays smooth.
    m_img = m_img.filter(ImageFilter.GaussianBlur(radius=2))
    alpha = im.getchannel("A")
    a = np.asarray(alpha).astype(np.int16)
    m = np.asarray(m_img).astype(np.int16)
    new_a = (a * (255 - m) // 255).astype("uint8")
    im.putalpha(Image.fromarray(new_a, "L"))
    return im


def gradient(w, h):
    import numpy as np
    t = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    top = np.array(TOP, dtype=np.float32)
    bot = np.array(BOTTOM, dtype=np.float32)
    arr = (top[None, None, :] * (1 - t) + bot[None, None, :] * t).astype("uint8")
    arr = np.repeat(arr, w, axis=1)
    return Image.fromarray(arr, "RGB").convert("RGBA")


def paste_centered(base, logo, frac):
    """Paste logo scaled so its width = frac * base width, centered."""
    w, h = base.size
    lw = int(round(w * frac))
    lh = int(round(logo.height * lw / logo.width))
    small = logo.resize((lw, lh), Image.LANCZOS)
    base.alpha_composite(small, ((w - lw) // 2, (h - lh) // 2))
    return base


def main():
    logo = load_logo()
    print("logo prepared:", logo.size, logo.mode)
    made = []  # res-relative paths

    # 1. Legacy + round launcher icons
    for d in DENSITIES:
        s = LEGACY[d]
        bg = gradient(s, s)
        full = logo.resize((s, s), Image.LANCZOS)
        bg.alpha_composite(full)
        rel = f"mipmap-{d}/ic_launcher.png"
        bg.save(os.path.join(RES, rel), optimize=True)
        made.append(rel)
        # Round: circular crop of the legacy icon
        circ = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        m = Image.new("L", (s, s), 0)
        ImageDraw.Draw(m).ellipse((0, 0, s - 1, s - 1), fill=255)
        circ.paste(bg, (0, 0), m)
        rel_r = f"mipmap-{d}/ic_launcher_round.png"
        circ.save(os.path.join(RES, rel_r), optimize=True)
        made.append(rel_r)
        # 2. Adaptive foreground: transparent bg, logo in 66dp safe zone (66%)
        f = FOREGROUND[d]
        fg = Image.new("RGBA", (f, f), (0, 0, 0, 0))
        paste_centered(fg, logo, 0.66)
        rel_f = f"mipmap-{d}/ic_launcher_foreground.png"
        fg.save(os.path.join(RES, rel_f), optimize=True)
        made.append(rel_f)

    # 3. Splash screens (match existing dimensions per density)
    for folder, (w, h) in SPLASH.items():
        bg = gradient(w, h)
        # Logo width = 40% of the smaller side (frac is relative to width).
        paste_centered(bg, logo, 0.40 * min(w, h) / w)
        rel = f"{folder}/splash.png"
        bg.save(os.path.join(RES, rel), optimize=True)
        made.append(rel)

    # 4. Verify every PNG + build the base64 bundle
    entries = []
    for rel in made:
        p = os.path.join(RES, rel)
        with Image.open(p) as im:
            im.verify()
        with Image.open(p) as im:
            size_px = f"{im.width}x{im.height}"
        nbytes = os.path.getsize(p)
        with open(p, "rb") as fh:
            b64 = base64.b64encode(fh.read()).decode("ascii")
        entries.append({"file": rel, "base64": b64, "size": nbytes,
                        "pixels": size_px})
        print(f"{rel:45s} {size_px:>10s} {nbytes:>7d} bytes")
    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w") as fh:
        json.dump(entries, fh)
    print(f"wrote {OUT_JSON} ({os.path.getsize(OUT_JSON)} bytes, "
          f"{len(entries)} files)")
    return made


if __name__ == "__main__":
    main()
