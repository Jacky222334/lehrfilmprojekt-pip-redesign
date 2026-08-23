# PIP2 Changelog

## 2026-08-22

- Separate Redesign-Kopie erstellt: `bolt-klinik-pip-redesign/`
- Paketname gesetzt: `bolt-klinik-pip-redesign`
- Referenzgrafik abgelegt: `docs/design/pip-2-art-style-reference.png`
- Theme-Grundsystem eingefuehrt:
  - `retro`
  - `clinical` (Standard)
  - `pixel`
- Theme-Persistenz und URL-Auswertung:
  - Key: `pip-ui-theme-v1`
  - Query: `?theme=retro|clinical|pixel`
- Style-Lab-Basisroute (`#/style-lab`) im DEV-Modus angelegt
- Phase 3-5 umgesetzt (visuelles Redesign, ohne Funktionslogik-Aenderung):
  - neue Basiskomponenten: `PipScreenHeader`, `PipActionButton`
  - neue semantische UI-Klassen in `src/index.css` (`pip2-*`, z. B. Buttons, Panels, Choice-States, Felder)
  - Seiten redesign-tauglich vereinheitlicht: `FilmPage`, `QuizPage`, `TrainingPage`, `PodcastPage`, `NestPage`, `MangaPage`
  - Debriefing-Station visuell ueberarbeitet (`DebriefStation`)
  - Antwortauswahl in Film/Quiz klarer ausgezeichnet (A/B/C, richtig/falsch-Status)
  - Podcast-Fortschritt als natives `progress`-Element (zugaenglicher, konsistenter)
- Phase 6 umgesetzt (Responsive + Accessibility-Feinschliff):
  - `pip2-*` Typografie auf `clamp(...)` umgestellt (besseres Verhalten auf 360-430 px)
  - mobile Feinanpassung fuer sehr schmale Breiten (`@media (max-width: 380px)`)
  - durchgaengige Focus-Styles fuer Shell-Bedienelemente (`:focus-visible`)
  - reduzierte Bewegung respektiert (`prefers-reduced-motion`) inkl. Bird-Animationen
  - Standortmarker-Animation in `OrientationModal` bei Reduced Motion deaktivierbar
- Phase 7 umgesetzt (Cleanup):
  - Theme-Context aus `PipThemeProvider` ausgelagert (`PipThemeContext.ts`) zur Fast-Refresh-Bereinigung
  - verbleibende Lint-Probleme in `CareModal`, `CompanionSpeech`, `OrientationModal`, `progress.ts`, `GameBoyShell` behoben
  - Projektstatus jetzt: `typecheck`, `lint`, `build` alle erfolgreich
