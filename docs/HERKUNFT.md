# Herkunft — PIP-Seiten-Auszug.pdf

| | |
|--|--|
| **Datum** | 22. August 2026 |
| **Datei** | `bolt-klinik-pip/docs/PIP-Seiten-Auszug.pdf` |
| **Umfang** | 45 A4-Seiten aus 34 Screen-Aufnahmen der laufenden App |
| **Erzeugung** | `docs/build_seiten_auszug.py` (Playwright + Chromium `/snap/bin/chromium`, Pillow, img2pdf) |
| **Rohbilder** | `docs/pip-seiten-auszug/` (`….png` Gehäuse komplett, `…-page-N.png` A4-Montage) |
| **Viewport** | Breite 720 CSS-Pixel, Höhe nach Inhalt (Device-Scale 2). Ab 640 px sitzt das Gerät zentriert auf blauem Hintergrund. |
| **PDF-Seite** | A4, 150 dpi (1240×1754 px). Lange Screens über mehrere Seiten, nicht gestreckt, nicht am Displayrand abgeschnitten. |
| **Session** | Login-Name «Max Muster», Mail `auszug@uzh.ch` (nur Auszug, kein echter Account). Generation `2026-08-22-reset`. |

Keine Texte aus der App kopiert, nur Bildschirmauszüge.

## Inhalt 22.08.2026

1. Willkommen / Intro  
2. Anmelden  
3. Start (eingeloggt), inkl. Boardingkarte  
4–22. Alle Filmstationen (1–8, Debriefs 1–4, Ende)  
23. Quiz  
24. Rollenspiele (Liste)  
25. Rollenspiel «Feedback geben»  
26. Podcast  
27. Wissensnest  
28. Urkunde  
29–30. Anleitung (App / Knöpfe)  
31. SOS / Care  
32. Über PIP  
33. Kursinfo  
34. Karte / Orientierung  

Lange Screens (Start, Urkunde, Overlays auf der Startseite) belegen mehr als eine A4-Seite.

## Veränderung gegenüber 19.08.2026

Vorher: festes Viewport 720×1040, Inhalt unter dem Displayrand fehlte. 14 Seiten (nur Hauptmenüs und Overlays).

Jetzt: LCD und Gehäuse in ganzer Höhe; alle Filmstationen; Rollenspiel geöffnet; Karte. Startseite-PDF (`PIP-Startseite.pdf`) ist damit im Sammelauszug enthalten, nicht separat neu erzeugt.
