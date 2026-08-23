# PIP2 QA (Initial)

## Build/Checks

- [x] `npm run build` (ok)
- [x] `npm run lint` (ok)
- [x] `npm run typecheck` (ok)

## Routen-Smoke-Test

- [x] `#/`
- [x] `#/film`
- [x] `#/quiz`
- [x] `#/agent`
- [x] `#/podcast`
- [ ] `#/style-lab` (DEV/Flag)
- Ergebnisdatei: `docs/smoke-viewport/report.json`

## Theme-Test (geplant)

- [ ] `?theme=retro`
- [ ] `?theme=clinical`
- [ ] `?theme=pixel`

## Lint-Status

- keine offenen Lint-Fehler mehr

## Phase 3-5 Verifikation

- [x] `FilmPage` visuell auf `pip2-*` Komponenten umgestellt
- [x] `DebriefStation` visuell ueberarbeitet, ohne Ablaufaenderung
- [x] `QuizPage` + `QuizCard` States klar ausgezeichnet (A/B/C, richtig/falsch)
- [x] `TrainingPage` Auswahlansicht redesign-tauglich
- [x] `PodcastPage` + `PodcastPlayer` aktualisiert (inkl. Fortschrittsanzeige)
- [x] `NestPage` und `MangaPage` auf neuen UI-Rahmen gebracht

## Responsive (geplant)

- [x] CSS-Feinschliff fuer 360x800 vorbereitet (`clamp(...)`, kompaktere Abstaende)
- [x] CSS-Feinschliff fuer 390x844 vorbereitet
- [x] CSS-Feinschliff fuer 430x932 vorbereitet
- [x] Screenshot-Smoke-Test fuer 360x800 / 390x844 / 430x932 durchgefuehrt
