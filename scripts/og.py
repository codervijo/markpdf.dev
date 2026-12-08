# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow>=10"]
# ///
"""Generate 1200x630 Open Graph cards for every indexable page.

Reads the built site (dist/), takes each page's H1, and writes
public/og/<slug>.png (slug: path with "/" -> "--", "home" for "/"),
plus public/og/default.png. Layout.astro picks the card up by path
at build time, so: build -> run this -> build again -> commit PNGs.

    uv run scripts/og.py            # reads ./dist
    uv run scripts/og.py path/to/dist
"""

from __future__ import annotations

import html
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "og-fonts"
OUT = ROOT / "public" / "og"

W, H = 1200, 630
PAD = 80
PAPER = (251, 250, 247)  # --background (warm paper)
INK = (24, 24, 32)  # --foreground (near-ink)
MUTED = (110, 110, 122)
ACCENT = (168, 85, 247)  # favicon purple
RULE = (226, 224, 218)


def inter(size: int, weight: str = "SemiBold") -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(FONTS / "Inter.ttf"), size)
    f.set_variation_by_name(weight)
    return f


def serif(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / "InstrumentSerif-Regular.ttf"), size)


def wrap(draw: ImageDraw.ImageDraw, text: str, font, width: int) -> list[str]:
    lines, cur = [], ""
    for word in text.split():
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=font) <= width:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def eyebrow(path: str) -> str:
    if path == "/":
        return "Markdown to PDF"
    if path.startswith("/templates/") and path != "/templates/":
        return "Free markdown template"
    if path.startswith("/guide/") or path == "/save-webpage-as-pdf/":
        return "Guide"
    if path.startswith("/markdown/"):
        return "Markdown syntax"
    if path.endswith("-calculator/"):
        return "Calculator"
    return "Markpdf"


def card(title: str, label: str, dest: Path) -> None:
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    # Brand mark: purple rounded square with "M", wordmark beside it.
    d.rounded_rectangle((PAD, PAD, PAD + 56, PAD + 56), radius=12, fill=ACCENT)
    d.text((PAD + 28, PAD + 29), "M", font=inter(34, "Bold"), fill="white", anchor="mm")
    d.text((PAD + 76, PAD + 28), "Markpdf", font=inter(30, "SemiBold"), fill=INK, anchor="lm")

    # Title: largest serif size that fits in 3 lines.
    max_w = W - 2 * PAD
    for size in (92, 84, 76, 68, 60):
        font = serif(size)
        lines = wrap(d, title, font, max_w)
        if len(lines) <= 3:
            break
    line_h = int(size * 1.08)
    block_h = line_h * len(lines)
    top = 210 + (250 - block_h) // 2
    d.text((PAD, top - 46), label.upper(), font=inter(22, "SemiBold"), fill=ACCENT)
    for i, line in enumerate(lines):
        d.text((PAD, top + i * line_h), line, font=font, fill=INK)

    # Footer rule + domain.
    d.line((PAD, H - PAD - 40, W - PAD, H - PAD - 40), fill=RULE, width=2)
    d.text((PAD, H - PAD), "markpdf.dev", font=inter(24, "Medium"), fill=MUTED, anchor="ls")
    d.text(
        (W - PAD, H - PAD),
        "Markdown in, client-ready PDF out",
        font=inter(24, "Regular"),
        fill=MUTED,
        anchor="rs",
    )
    img.save(dest, optimize=True)


def slug(path: str) -> str:
    return path.strip("/").replace("/", "--") or "home"


def main() -> int:
    dist = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist"
    if not (dist / "index.html").exists():
        print(f"✗ {dist}/index.html missing — run the build first", flush=True)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    count = 0
    for page in sorted(dist.rglob("index.html")):
        src = page.read_text(encoding="utf-8")
        path = "/" + str(page.parent.relative_to(dist)).replace(".", "").strip("/")
        path = path if path == "/" else path + "/"
        if re.search(r'name="robots" content="noindex', src):
            print(f"↷ {path} (noindex)", flush=True)
            continue
        body = re.sub(r"(?is)<(script|style)\b[^>]*>.*?</\1>", " ", src)
        m = re.search(r"(?is)<h1\b[^>]*>(.*?)</h1>", body)
        if not m:
            print(f"↷ {path} (no h1)", flush=True)
            continue
        h1 = re.sub(r"<br\s*/?>", " ", m.group(1))
        title = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", h1))).strip()
        card(title, eyebrow(path), OUT / f"{slug(path)}.png")
        count += 1
        print(f"✓ {path} → og/{slug(path)}.png  “{title}”", flush=True)
    card("Markdown in, branded client PDF out.", "Markpdf", OUT / "default.png")
    print(f"✓ og/default.png — {count} page cards written", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
