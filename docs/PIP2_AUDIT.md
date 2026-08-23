# PIP 2.0 Audit

Datum: 22.08.2026  
Pfad: `/home/jbs123/Dokumente/lehrfilmprojekt/bolt-klinik-pip-redesign`

## 1) Struktur und Kernarchitektur

- Buildsystem: Vite + React + TypeScript + Tailwind
- Router: `HashRouter` in `src/App.tsx`
- Kernseiten:
  - `src/pages/IntroPage.tsx`
  - `src/pages/FilmPage.tsx`
  - `src/pages/QuizPage.tsx`
  - `src/pages/TrainingPage.tsx`
  - `src/pages/PodcastPage.tsx`
  - Zusatz: `NestPage`, `MangaPage`
- Shell: `src/components/GameBoyShell.tsx`
- Zentrale Styles: `src/index.css`

## 2) Funktionale Routen (Ist)

- `#/`
- `#/film`
- `#/quiz`
- `#/agent`
- `#/podcast`
- `#/nest`
- `#/manga`
- Redirects:
  - `#/flur` -> `#/film`
  - `#/raum/:roomId/*` -> jeweilige Hauptroute

## 3) Datenquellen und Inhalte

- Fall-/Branchinglogik: `src/data/cstNodes.ts`
- Podcasts: `src/data/podcast.ts`, `src/data/podcastScripts/*`
- Quiz: `src/data/quizQuestions.ts`
- Training: `src/data/trainingScenarios.ts`
- UI-Overlays: `anleitung`, `aboutPip`, `careContacts`, `courseInfo`

## 4) Lokale Speicherkeys (beibehalten)

- `cst-boy-progress-v1`
- `pip-reflections-v1`
- `pip-journey-v1`
- `pip-session-v1`
- `pip-intro-trailer-seen`
- App-Reset-Mark: `pip-app-generation`

Neu fuer Theme erlaubt:

- `pip-ui-theme-v1`

## 5) Fonts und Typografie

- Import in `src/index.css`:
  - Press Start 2P
  - Nunito
  - Cormorant Garamond
- Aktuelle Regel im Code bereits dokumentiert:
  - Pixel fuer Persoenlichkeit
  - Nunito fuer Information
  - Serif nur fuer Urkunde

## 6) Abhaengigkeiten / UI

- Iconbibliothek: `lucide-react`
- Keine grosse Component-Library aktiv
- Keine Server-/DB-Abhaengigkeit fuer Kernfunktion

## 7) Risiken fuer Redesign

1. **Sehr grosse Zentral-CSS (`src/index.css`)** mit vielen hart codierten Farben.
2. **Tailwind Utility-Mix in Komponenten** erschwert globale Theme-Umschaltung ohne Variablen.
3. **GameBoyShell + Modal-Stack** muss fuer alle Themes stabil bleiben (Fokus, Scroll, Accessibility).
4. **Inhalte und Logik sind didaktisch fix**; nur visuelle Aenderungen erlaubt.

## 8) Bereits umgesetzt in Phase 2

- Sichere Kopie vorhanden: `bolt-klinik-pip-redesign`
- Paketname geaendert auf `bolt-klinik-pip-redesign`
- Referenzgrafik abgelegt:
  - `docs/design/pip-2-art-style-reference.png`
- Theme-Basis angelegt:
  - `src/design/pipThemes.ts`
  - `src/design/PipThemeProvider.tsx`
  - `src/design/usePipTheme.ts`
- Style-Lab-Basisroute angelegt:
  - Komponente `src/components/pip2/PipStyleLab.tsx`
  - Route `#/style-lab` nur in DEV/Flag

