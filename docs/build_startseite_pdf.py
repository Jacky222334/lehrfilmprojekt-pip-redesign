#!/usr/bin/env python3
"""PDF der kompletten Startseite (eingeloggt), inkl. Inhalt unter dem Displayrand."""

from __future__ import annotations

from pathlib import Path

import img2pdf
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = Path("/home/jbs123/Dokumente/lehrfilmprojekt")
OUT = ROOT / "bolt-klinik-pip" / "docs" / "pip-seiten-auszug"
PDF = ROOT / "bolt-klinik-pip" / "docs" / "PIP-Startseite.pdf"
SHOT = OUT / "03-start-voll.png"
BASE = "http://127.0.0.1:5175"

VIEW_W = 720
DPR = 2
A4_W, A4_H = 1240, 1754
MARGIN = 52
HEADER_H = 72
FOOTER_H = 36
PAPER = (244, 247, 250)
INK = (0, 47, 108)
MUTED = (90, 110, 130)
RULE = (210, 216, 224)

SESSION = {
    "displayName": "Max Muster",
    "email": "auszug@uzh.ch",
    "loggedInAt": 1_755_500_000_000,
}

EXPAND_CSS = """
.pips-trio-layer { display: none !important; }
.animate-blink { animation: none !important; opacity: 1 !important; }
html, body, #root {
  height: auto !important;
  max-height: none !important;
  overflow: visible !important;
}
.gb-stage, .gb-shell {
  height: auto !important;
  min-height: 0 !important;
  flex: none !important;
}
.pip-lcd-bezel, .pip-lcd-bezel > .relative {
  height: auto !important;
  flex: none !important;
  min-height: 0 !important;
}
.lcd-bg {
  position: relative !important;
  inset: auto !important;
  height: auto !important;
  overflow: visible !important;
}
.lcd-bg > div {
  height: auto !important;
  max-height: none !important;
  min-height: 0 !important;
  flex: none !important;
}
.home-scroll {
  flex: none !important;
  min-height: 0 !important;
  height: auto !important;
  overflow: visible !important;
}
"""


def fonts():
    try:
        return (
            ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 26),
            ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 14),
            ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13),
        )
    except OSError:
        fallback = ImageFont.load_default()
        return fallback, fallback, fallback


def capture() -> Image.Image:
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            executable_path="/snap/bin/chromium",
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        context = browser.new_context(
            viewport={"width": VIEW_W, "height": 1400},
            device_scale_factor=DPR,
        )
        page = context.new_page()
        page.add_init_script(
            "localStorage.setItem('pip-app-generation', '2026-08-19-reset');\n"
            "sessionStorage.setItem('pip-intro-trailer-seen', '1');\n"
            f"localStorage.setItem('pip-session-v1', JSON.stringify({SESSION!r}));"
        )
        page.goto(f"{BASE}/", wait_until="load", timeout=30000)
        page.wait_for_selector(".gb-shell", timeout=15000)
        page.evaluate("() => document.fonts.ready")
        skip = page.locator(".home-link", has_text="Intro überspringen")
        if skip.count():
            skip.click()
        page.wait_for_selector(".jordy-gruppe, .home-stats", timeout=15000)
        page.add_style_tag(content=EXPAND_CSS)
        page.wait_for_timeout(800)
        box = page.locator(".gb-shell").bounding_box()
        if not box:
            raise RuntimeError("Kein .gb-shell")
        need_h = int(box["y"] + box["height"] + 40)
        page.set_viewport_size({"width": VIEW_W, "height": max(1400, need_h)})
        page.wait_for_timeout(400)
        page.locator(".gb-shell").screenshot(path=str(SHOT), type="png")
        browser.close()
    print(f"PNG: {SHOT} ({SHOT.stat().st_size} Bytes)", flush=True)
    return Image.open(SHOT).convert("RGB")


def slice_pages(shot: Image.Image) -> list[Image.Image]:
    title_font, sub_font, foot_font = fonts()
    box_w = A4_W - 2 * MARGIN
    box_h = A4_H - HEADER_H - FOOTER_H - MARGIN - 8
    scale = box_w / shot.width
    scaled_h = int(shot.height * scale)
    scaled = shot.resize((box_w, scaled_h), Image.Resampling.LANCZOS)

    if scaled_h <= box_h:
        chunks = [scaled]
    else:
        chunks = []
        y = 0
        while y < scaled_h:
            piece = scaled.crop((0, y, box_w, min(scaled_h, y + box_h)))
            chunks.append(piece)
            y += box_h

    pages = []
    total = len(chunks)
    for i, chunk in enumerate(chunks, start=1):
        canvas = Image.new("RGB", (A4_W, A4_H), PAPER)
        draw = ImageDraw.Draw(canvas)
        draw.rectangle((0, 0, A4_W, 6), fill=INK)
        title = "Startseite (vollständig)" if total == 1 else f"Startseite (vollständig) · {i}"
        draw.text((MARGIN, 22), title, fill=INK, font=title_font)
        draw.text(
            (MARGIN, 52),
            "PIP — Patient Interaction Practice  ·  19.08.2026",
            fill=MUTED,
            font=sub_font,
        )
        draw.line((MARGIN, HEADER_H, A4_W - MARGIN, HEADER_H), fill=RULE, width=1)
        px = MARGIN
        py = HEADER_H + 10
        canvas.paste(chunk, (px, py))
        draw.line(
            (MARGIN, A4_H - FOOTER_H, A4_W - MARGIN, A4_H - FOOTER_H),
            fill=RULE,
            width=1,
        )
        draw.text(
            (MARGIN, A4_H - FOOTER_H + 12),
            "Komplette Startseite nach Login, ohne Abschneiden",
            fill=MUTED,
            font=foot_font,
        )
        label = f"{i} / {total}"
        tw = draw.textlength(label, font=foot_font)
        draw.text((A4_W - MARGIN - tw, A4_H - FOOTER_H + 12), label, fill=MUTED, font=foot_font)
        dest = OUT / f"03-start-voll-{i}-page.png"
        canvas.save(dest, "PNG")
        pages.append(dest)
    return pages


def main() -> None:
    shot = capture()
    pages = slice_pages(shot)
    PDF.write_bytes(img2pdf.convert([str(p) for p in pages]))
    print(f"PDF: {PDF} ({PDF.stat().st_size} Bytes, {len(pages)} Seite(n))", flush=True)


if __name__ == "__main__":
    main()
