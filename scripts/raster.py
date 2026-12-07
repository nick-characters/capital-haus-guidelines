"""Raster pipeline: called by build-assets.ts with a JSON job list on stdin.
Jobs: {"kind": "jpg"|"webp"|"woff2", "src": path, "out": path, "max": int, "q": int, "bg": "#hex"}"""
import json
import sys

from PIL import Image


def flatten(im, bg):
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        base = Image.new("RGB", im.size, bg)
        base.paste(im, mask=im.split()[-1])
        return base
    return im.convert("RGB")


def fit(im, max_side):
    if max_side and max(im.size) > max_side:
        im = im.copy()
        im.thumbnail((max_side, max_side), Image.LANCZOS)
    return im


for job in json.load(sys.stdin):
    kind = job["kind"]
    if kind == "woff2":
        from fontTools.ttLib import TTFont

        f = TTFont(job["src"])
        f.flavor = "woff2"
        f.save(job["out"])
        continue
    im = fit(Image.open(job["src"]), job.get("max"))
    if kind == "jpg":
        flatten(im, job.get("bg", "#F5F2E9")).save(job["out"], "JPEG", quality=job.get("q", 84), optimize=True, progressive=True)
    elif kind == "webp":
        im.save(job["out"], "WEBP", quality=job.get("q", 82), method=6)
print(f"raster: done", file=sys.stderr)
