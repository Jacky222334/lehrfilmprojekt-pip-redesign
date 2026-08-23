#!/usr/bin/env python3
"""Kompletter Screenshot-Auszug aller PIP-Screens als A4-PDF.

Jeder Screen wird in ganzer Ausführung aufgenommen (LCD nicht
abgeschnitten). Lange Screens werden über mehrere A4-Seiten gelegt.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

import img2pdf
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = Path("/home/jbs123/Dokumente/lehrfilmprojekt")
OUT = ROOT / "bolt-klinik-pip-redesign" / "docs" / "pip-seiten-auszug"
PDF = ROOT / "bolt-klinik-pip-redesign" / "docs" / "PIP-Seiten-Auszug.pdf"
BASE = "http://127.0.0.1:5176"
GENERATION = "2026-08-22-redesign"
STAMP = "PIP — Patient Interaction Practice  ·  Auszug 22.08.2026"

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
.stand-board-led { animation: none !important; }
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
.home-scroll, .anleitung-modal, .anleitung-page {
  flex: none !important;
  min-height: 0 !important;
  height: auto !important;
  max-height: none !important;
  overflow: visible !important;
}
video { pointer-events: none; }
"""


@dataclass(frozen=True)
class Screen:
    slug: str
    title: str
    path: str = "/"
    intro_done: bool = True
    logged_in: bool = True
    event: str | None = None
    click_next: bool = False
    node_id: str | None = None
    click: str | None = None


FILM_NODES = [
    ("diagnose_call", "Film · 1) Erstkonsultation"),
    ("telefon_akut", "Film · 2a) Akute Telefonmitteilung"),
    ("klinik_vorbereitung", "Film · 2b) Diagnosegespräch in der Klinik"),
    ("diagnose_spike", "Film · 2c) SPIKES-Versuch"),
    ("diagnose_unsensibel", "Film · 2d) Ungünstiger Verlauf"),
    ("familie_therapieplan", "Film · 3) Therapie-/Prognosegespräch"),
    ("familie_kommunikationsbruch", "Film · 3a) Kommunikationslücke"),
    ("rezidiv_ueberleitung", "Film · 4) Rezidiv / Überleitung"),
    ("nachtanruf_gut", "Film · 5) Notfallanruf — gut"),
    ("nachtanruf_kritisch", "Film · 5) Notfallanruf — kritisch"),
    ("sterbebett_empathisch", "Film · 6) Empathisch"),
    ("sterbebett_unempathisch", "Film · 6) Unempathisch"),
    ("patientin_verstorben", "Film · 7) Patientin verstorben"),
    ("wittwer_folge", "Film · 8) Wittwer-Folge"),
    ("debrief_diagnose", "Film · Debrief 1 Diagnose"),
    ("debrief_angehoerige", "Film · Debrief 2 Angehörige"),
    ("debrief_palliativ", "Film · Debrief 3 Palliativ"),
    ("debrief_transfer", "Film · Debrief 4 Transfer"),
    ("outro", "Film · Ende"),
]

SCREENS: list[Screen] = [
    Screen("01-willkommen", "Willkommen / Intro", intro_done=False, logged_in=False),
    Screen("02-anmelden", "Anmelden", logged_in=False),
    Screen("03-start", "Start (eingeloggt)"),
    *[
        Screen(
            f"04-{i:02d}-{nid.replace('_', '-')}",
            title,
            path="/#/film",
            node_id=nid,
        )
        for i, (nid, title) in enumerate(FILM_NODES, start=1)
    ],
    Screen("05-quiz", "Quiz", path="/#/quiz"),
    Screen("06-rollenspiel", "Rollenspiele", path="/#/agent"),
    Screen(
        "06b-rollenspiel-feedback",
        "Rollenspiel · Feedback geben",
        path="/#/agent",
        click="text=Feedback geben",
    ),
    Screen("07-podcast", "Podcast", path="/#/podcast"),
    Screen("08-wissensnest", "Wissensnest", path="/#/nest"),
    Screen("09-urkunde", "Urkunde", path="/#/manga"),
    Screen("10-anleitung", "Anleitung", event="pip-anleitung-open"),
    Screen(
        "11-anleitung-knoepfe",
        "Anleitung · Knöpfe",
        event="pip-anleitung-open",
        click_next=True,
    ),
    Screen("12-sos", "SOS / Care", event="pip-care-open"),
    Screen("13-ueber-pip", "Über PIP", event="pip-about-open"),
    Screen("14-kurs", "Kursinfo", event="pip-course-open"),
    Screen("15-karte", "Karte / Weg zum Careum", click="text=KARTE"),
]


def journey_payload(node_id: str) -> dict:
    return {
        "v": 1,
        "currentNodeId": node_id,
        "history": [],
        "visitedNodeIds": [node_id],
        "decisions": [],
        "debriefsReached": [],
        "podcastsHeard": {},
    }


def boot(page, screen: Screen) -> None:
    lines = [
        f"localStorage.setItem('pip-app-generation', {json.dumps(GENERATION)});",
    ]
    if screen.intro_done:
        lines.append("sessionStorage.setItem('pip-intro-trailer-seen', '1');")
    else:
        lines.append("sessionStorage.removeItem('pip-intro-trailer-seen');")
    if screen.logged_in:
        lines.append(
            f"localStorage.setItem('pip-session-v1', JSON.stringify({json.dumps(SESSION)}));"
        )
    else:
        lines.append("localStorage.removeItem('pip-session-v1');")
    if screen.node_id:
        lines.append(
            "localStorage.setItem('pip-journey-v1', "
            f"JSON.stringify({json.dumps(journey_payload(screen.node_id))}));"
        )
    else:
        lines.append("localStorage.removeItem('pip-journey-v1');")
    page.add_init_script("\n".join(lines))


def settle(page) -> None:
    page.wait_for_selector(".gb-shell", timeout=20000)
    page.evaluate("() => document.fonts.ready")
    page.evaluate(
        """() => Promise.all(
            [...document.images].map((img) =>
              img.complete ? Promise.resolve() : new Promise((res) => {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
              })
            )
        )"""
    )
    page.evaluate(
        """() => {
            document.querySelectorAll('video').forEach((v) => {
              v.pause();
              v.muted = true;
              try { v.currentTime = 0.4; } catch (e) {}
            });
        }"""
    )
    page.add_style_tag(content=EXPAND_CSS)
    page.wait_for_timeout(700)
    box = page.locator(".gb-shell").bounding_box()
    if not box:
        raise RuntimeError("Kein .gb-shell")
    need_h = int(box["y"] + box["height"] + 48)
    page.set_viewport_size({"width": VIEW_W, "height": max(1400, need_h)})
    page.wait_for_timeout(350)


def capture() -> list[tuple[Path, str]]:
    if OUT.exists():
        for old in OUT.glob("*.png"):
            old.unlink()
    OUT.mkdir(parents=True, exist_ok=True)
    shots: list[tuple[Path, str]] = []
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
        for screen in SCREENS:
            dest = OUT / f"{screen.slug}.png"
            print(f"{screen.slug} …", flush=True)
            page = context.new_page()
            boot(page, screen)
            page.goto(f"{BASE}{screen.path}", wait_until="load", timeout=40000)
            if screen.event:
                page.evaluate(
                    f"() => window.dispatchEvent(new Event({json.dumps(screen.event)}))"
                )
                page.wait_for_timeout(400)
            if screen.click_next:
                page.locator(".anleitung-nav-btn.is-next").click()
                page.wait_for_timeout(350)
            if screen.click:
                target = page.locator(screen.click).first
                if target.count() > 0:
                    target.click()
                    page.wait_for_timeout(500)
                else:
                    print(f"  Hinweis: Klickziel fehlt, überspringe: {screen.click}", flush=True)
            settle(page)
            page.locator(".gb-shell").screenshot(path=str(dest), type="png")
            shots.append((dest, screen.title))
            page.close()
        browser.close()
    return shots


def fonts() -> tuple[ImageFont.ImageFont, ImageFont.ImageFont, ImageFont.ImageFont]:
    try:
        return (
            ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 26),
            ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 14),
            ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13),
        )
    except OSError:
        fallback = ImageFont.load_default()
        return fallback, fallback, fallback


def labeled_chunks(src: Path, title: str) -> list[Path]:
    shot = Image.open(src).convert("RGB")
    title_font, sub_font, foot_font = fonts()
    box_w = A4_W - 2 * MARGIN
    box_h = A4_H - HEADER_H - FOOTER_H - MARGIN - 8
    scale = min(1.0, box_w / shot.width)
    scaled_w = max(1, int(shot.width * scale))
    scaled_h = max(1, int(shot.height * scale))
    scaled = shot.resize((scaled_w, scaled_h), Image.Resampling.LANCZOS)

    if scaled_h <= box_h:
        chunks = [scaled]
    else:
        chunks = []
        y = 0
        while y < scaled_h:
            piece = scaled.crop((0, y, scaled_w, min(scaled_h, y + box_h)))
            chunks.append(piece)
            y += box_h

    pages: list[Path] = []
    total = len(chunks)
    for i, chunk in enumerate(chunks, start=1):
        canvas = Image.new("RGB", (A4_W, A4_H), PAPER)
        draw = ImageDraw.Draw(canvas)
        draw.rectangle((0, 0, A4_W, 6), fill=INK)
        heading = title if total == 1 else f"{title} · {i}"
        draw.text((MARGIN, 22), heading, fill=INK, font=title_font)
        draw.text((MARGIN, 52), STAMP, fill=MUTED, font=sub_font)
        draw.line((MARGIN, HEADER_H, A4_W - MARGIN, HEADER_H), fill=RULE, width=1)
        px = MARGIN + (box_w - chunk.width) // 2
        py = HEADER_H + 10
        canvas.paste(chunk, (px, py))
        draw.line(
            (MARGIN, A4_H - FOOTER_H, A4_W - MARGIN, A4_H - FOOTER_H),
            fill=RULE,
            width=1,
        )
        draw.text(
            (MARGIN, A4_H - FOOTER_H + 12),
            "Kompletter Screen, ohne Abschneiden am Displayrand",
            fill=MUTED,
            font=foot_font,
        )
        dest = src.with_name(f"{src.stem}-page-{i}.png")
        canvas.save(dest, "PNG")
        pages.append(dest)
    return pages


def make_pdf(shots: list[tuple[Path, str]]) -> None:
    pages: list[Path] = []
    for shot, title in shots:
        pages.extend(labeled_chunks(shot, title))
    # Seitenzahlen nachträglich: neu zeichnen wäre teuer.
    # Fusszeile je Montage ergänzen.
    title_font, sub_font, foot_font = fonts()
    total = len(pages)
    numbered: list[Path] = []
    for i, path in enumerate(pages, start=1):
        canvas = Image.open(path).convert("RGB")
        draw = ImageDraw.Draw(canvas)
        label = f"{i} / {total}"
        tw = draw.textlength(label, font=foot_font)
        draw.rectangle(
            (A4_W - MARGIN - tw - 8, A4_H - FOOTER_H + 8, A4_W - MARGIN, A4_H - 8),
            fill=PAPER,
        )
        draw.text(
            (A4_W - MARGIN - tw, A4_H - FOOTER_H + 12),
            label,
            fill=MUTED,
            font=foot_font,
        )
        canvas.save(path, "PNG")
        numbered.append(path)
    PDF.parent.mkdir(parents=True, exist_ok=True)
    PDF.write_bytes(img2pdf.convert([str(p) for p in numbered]))
    print(f"PDF: {PDF} ({PDF.stat().st_size} Bytes, {len(numbered)} Seite(n))", flush=True)


def main() -> None:
    shots = capture()
    make_pdf(shots)


if __name__ == "__main__":
    main()
