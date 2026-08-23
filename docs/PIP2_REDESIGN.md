# PIP 2.0 Redesign

Dieses Verzeichnis ist die separate UI-Redesign-Kopie von `../bolt-klinik-pip`.

## Ziel

- Inhalte und Logik bleiben unveraendert.
- Oberflaeche, Hierarchie, Farben, Typografieeinsatz und Accessibility werden verbessert.

## Theme-Strategie

- `retro` (A)
- `clinical` (B, Standard)
- `pixel` (C)

Aktivierung:

- URL in Hash-Query, z. B. `#/film?theme=pixel`
- Persistenz in `localStorage` unter `pip-ui-theme-v1`

## Status

Die Umsetzungsphasen 3-7 sind abgeschlossen. Detailnachweise und Testergebnisse stehen in:

- `docs/PIP2_CHANGELOG.md`
- `docs/PIP2_QA.md`
- `docs/PIP2_FINAL_REPORT.md`

## Nächste Schritte (optional)

1. Optionaler Tiefentest aller Film-Zweige inkl. inhaltlicher Edge-Cases
2. Optionaler visueller Abgleich mit Referenz je Theme als Freigabe-Runde
