# PIP — Architektur und Verknüpfungen

Stand: 18. August 2026  
App: `bolt-klinik-pip` (Vite + React, Hash-Router)  
Live: https://bolt-klinik-pip.vercel.app  
Lokal: `http://localhost:5175/#/`

PIP = Patient Interaction Practice. Das hier ist der aktuelle Player. Der ältere CST-Player (`LEHRKREDIT/cst-player`) trägt denselben Fall, ist aber eine andere App.

---

## 1. Was das Programm ist

Vier Übungsflächen in einem Game-Boy-Gehäuse:

| Route | Seite | Aufgabe |
|-------|--------|---------|
| `#/` | `IntroPage` | 1. Intro-Song, 2. Anmeldung (Name + E-Mail Pflicht), 3. Start |
| `#/film` | `FilmPage` | Fall Frau Wittwer: Film → Wahl → Konsequenz → Reflexion → Podcast |
| `#/quiz` | `QuizPage` | MCQ-Durchgang |
| `#/agent` | `TrainingPage` | regelbasierte Gesprächsübungen |
| `#/podcast` | `PodcastPage` | Playlist zum Nachhören |
| `#/nest` | `NestPage` | Dein Wissensnest: Federn und offene Eier |

Alte URLs `#/flur` und `#/raum/…` leiten nur um. Es gibt keine Räume mehr.

---

## 2. Schichten

```
Browser
  index.html -> src/main.tsx -> App.tsx (HashRouter)
    GameBoyShell  (Rahmen, USZ-Logo, PIP!, KARTE, SOS, Pips)
      Seiten: Intro | Film | Quiz | Agent | Podcast
        Daten: src/data/*
        Speicher: localStorage
        Medien: public/videos, public/podcast, public/audio, public/ui
```

**Kein Server, keine Datenbank.** Supabase wurde entfernt (kein Import, keine geplante Funktion).

---

## 3. Dateien — wer wen braucht

```
src/main.tsx
  -> App.tsx
       -> pages/IntroPage.tsx
       -> pages/FilmPage.tsx
       -> pages/QuizPage.tsx
       -> pages/TrainingPage.tsx
       -> pages/PodcastPage.tsx
            |
            +-- alle in GameBoyShell
                 -> AboutModal          <- data/aboutPip.ts
                 -> OrientationModal    <- Careum-Karte, GPS
                 -> CareModal           <- data/careContacts.ts
                 -> PipsTrioWalk        <- public/ui/pips-trio-lauf.gif
                 -> CuriousPips         <- public/ui/pips/*.gif
                 -> BirdProgressRail    <- lib/progress.ts
                 -> InstitutionLogos    <- USZ-Link Psychiatrie
```

| Seite | liest | schreibt |
|-------|--------|----------|
| Intro | `lib/progress.ts` | sessionStorage Intro-Song |
| Film | `data/cstNodes.ts`, `data/podcast.ts` | `lib/reflections.ts`, `lib/journey.ts`, Fortschritt «film» |
| Quiz | `data/quizQuestions.ts` | `lib/progress.ts` Quiz-Score |
| Agent | `data/trainingScenarios.ts`, `lib/trainingEngine.ts` | Training-Scores |
| Podcast | `data/podcast.ts`, `data/podcastScripts`, `lib/journey.ts` | Fortschritt «podcast» |

Typen: `src/types/index.ts`. Farben: `tailwind.config.js` + `src/index.css`.

---

## 4. Filmzweig — was mit wem verknüpft ist

Quelle: `src/data/cstNodes.ts`. Start: `diagnose_call`.

```
diagnose_call  (anfang-empathisch.mp4)
                              |
                    debrief_erstkonsultation  <- Podcast 0
                              |
                    diagnose_entscheidung
  - Wahl 1 Telefon      -> telefon_akut -> klinik_vorbereitung
                             - SPIKES     -> diagnose_spike
                             - unsensibel -> diagnose_unsensibel
  - Wahl 2 persoenlich  -> diagnose_spike
  - Wahl 3 + Psychoonk. -> diagnose_spike
                              |
                              v
                    debrief_diagnose  <- Podcast 1
                              |
                    familie_therapieplan
                      - Gefuehle   -> debrief_angehoerige
                      - Sachebene  -> familie_kommunikationsbruch
                                      -> debrief_angehoerige
                              |
                    rezidiv_ueberleitung
                      - transparent -> nachtanruf_gut -> sterbebett_empathisch
                      - vage        -> nachtanruf_kritisch
                                       - validieren -> sterbebett_empathisch
                                       - technisch  -> sterbebett_unempathisch
                              |
                    debrief_palliativ  <- Podcast 3
                              |
                    patientin_verstorben -> wittwer_folge
                              |
                    debrief_transfer  <- Podcast 4
                              |
                           outro
```

Knotenarten: `scene` (Video), `debrief` (Reflexion + Audio), `end`.

Code und gewünschter Ablauf stimmen überein. Beide Pfade (empathisch / unsensibel) gehen durch alle fünf Debriefs bis `outro`.

`quiz_reflection` war ein toter Knoten ohne eingehende Kante und ohne Import. Entfernt am 18. August 2026.

---

## 5. Reflexionszone und Podcast

An vier Stellen (`debrief_*`) gilt dieselbe Reihenfolge:

1. Ihre Beobachtung — Freitext, min. 8 Zeichen, keine Note
2. Eule, Mia, Jonas und Lea — Podcast erst danach
3. Merksatz — genau einer, unverändert aus dem bestehenden Text
4. Jetzt Sie — konkrete Transferformulierung
5. Weiter im Fall

Speicher: `pip-reflections-v1`. Transfertexte unter `debrief_*__transfer`.

| Knoten | Folge | Datei |
|--------|--------|--------|
| debrief_diagnose | Eine schlechte Nachricht… | `podcast-01-diagnose.mp3` |
| debrief_angehoerige | Was braucht mein Gegenüber… | `podcast-02-angehoerige.mp3` |
| debrief_palliativ | Manchmal kann man es nicht… | `podcast-03-palliativ.mp3` |
| debrief_transfer | Was nehmen wir mit… | `podcast-04-transfer.mp3` |

`debrief_transfer` zeigt zuerst die Diagnose-Reflexion und fragt, ob der Satz noch gilt.

`#/podcast` ist dieselbe Playlist plus ältere Folgen. Die vier Fall-Podcasts zeigen dort «Im Fall gehört» oder «Noch nicht im Fall erreicht». Nachhören bleibt möglich.

Transkript im Player, eingeklappt, aus denselben JSON-Skripten wie die Audioerzeugung.

Konzept: `Podcast-Konzept/grafik/Podcast_Debriefing_Konzept_Fall_Wittwer.pdf`

---

## 6. Medien

| Was | Wo |
|-----|-----|
| CST-Filme | `public/videos/psychoonkologie/*.mp4` |
| Podcasts | `public/podcast/*.mp3` (Kopien aus `Podcast-Konzept/audio/`) |
| Intro-Song | `public/audio/intro-trailer.mp3` (Quelle: `Text_to_Speak_api/intro-trailer/`) |
| Eule | `public/ui/eule-arzt.png` |
| Pips | `public/ui/pip-anna.png`, `pips-trio-lauf.gif`, `public/ui/pips/` |
| Anmelden-Gruppe | `public/ui/gruppenbild-anmelden.png` (Anna, Jonas, Mira, Dr. Jordy, Fahne, Schild Los geht's / Flugroute) |

Videos zeigt `VideoPlaceholder`. Audio im Zweig: `PodcastPlayer`.

---

## 7. Speicher (nur Browser)

| Schlüssel | Inhalt | Datei |
|-----------|--------|--------|
| `cst-boy-progress-v1` | Module erledigt, Quiz, Training | `lib/progress.ts` |
| `pip-reflections-v1` | Reflexions- und Transfertexte | `lib/reflections.ts` |
| `pip-journey-v1` | aktueller Knoten, Verlauf, Entscheide, Debriefs, gehörte Podcasts | `lib/journey.ts` |
| `pip-wissensnest-v1` | Wissensfedern, eigene Federn, offene Eier | `lib/nest.ts` |
| `pip-session-v1` | Name + E-Mail (nur dieses Gerät) | `lib/session.ts` |
| `pip-intro-trailer-seen` | Intro schon gehört | `IntroPage` |

Kein Server-Tracking. PoC, keine Prüfungsnote.

Abweichung zum älteren Auftragstext «Kein Login»: die App hat bewusst eine lokale Anmeldung nach dem Intro (Name und E-Mail Pflicht). `pip-journey-v1` speichert keine Personendaten.

---

## 8. Gehäuse und Einstiege

`GameBoyShell` umschliesst jede Seite.

| Element | Ziel |
|---------|------|
| USZ-Logo | https://www.usz.ch/fachbereich/konsiliarpsychiatrie-psychosomatik/ |
| PIP! | `AboutModal` (Credits, Dreh 9.5.2023) |
| KARTE | `OrientationModal` |
| SOS | `CareModal` (Platzhalter-Kontakte) |

Farben: helles Stahlblau-Gehäuse, LCD `#b8d4ee`, Marke `#0054A6`.

---

## 9. Verhältnis zum Rest des Repos

```
lehrfilmprojekt/
  bolt-klinik-pip/               dieses Programm
  LEHRKREDIT/cst-player/         aelterer Next.js-Player, gleicher Fall
  Podcast-Konzept/               Skripte, Audio, Debriefing-PDF
  Lehrfilm_literatur_questions/  Literatur-PDFs, MCQ-Generator
  audio-wittwer/                 Whisper-Rohtranskripte
  LEHRFILM_PROJELT.pdf           Gesamtdoku
```

Zwei Apps, ein Fall. Optimierung zuerst in `bolt-klinik-pip`, nicht parallel in beiden, ausser die CST-Logik soll bewusst gleich bleiben.

---

## 10. ElevenLabs-Workflow

Bestehender Weg bleibt: `Podcast-Konzept/produktion/build_4pods_dialogue.py` liest `4pods.txt`.

Zusätzlich, ohne zweite API-Infrastruktur:

| Datei | Aufgabe |
|-------|---------|
| `Podcast-Konzept/elevenlabs/*.json` | maschinenlesbare Skripte, Voice-Platzhalter statt IDs |
| `bolt-klinik-pip/src/data/podcastScripts/*.json` | gleiche Dateien für Transkript in der App |
| `produktion/export_4pods_json.py` | 4pods.txt → JSON (kein API-Aufruf) |
| `produktion/build_podcasts_from_json.py` | JSON → MP3, kopiert nach `public/podcast/` |

Umgebung, siehe `Podcast-Konzept/elevenlabs/ENV.example`:

```
ELEVENLABS_API_KEY
ELEVENLABS_VOICE_EULE
ELEVENLABS_VOICE_MIA
ELEVENLABS_VOICE_JONAS
ELEVENLABS_VOICE_LEA
```

Bestehende MP3s werden ohne `--force` nicht überschrieben. Die App ruft ElevenLabs nicht auf.

Dramaturgie (Fading) steckt schon in `4pods.txt`: Podcast 1 führt Eule stärker, Podcast 4 fast die drei Studierenden. Audio nicht neu erzeugt.

---

## 11. Neu, entfernt, offen

Neu:

- `lib/journey.ts`, `hooks/useJourney.ts`
- `data/podcastScripts/` und `Podcast-Konzept/elevenlabs/`
- Transferphase in `DebriefStation`
- Transkript im `PodcastPlayer`

Entfernt nach Prüfung:

- `quiz_reflection` (keine Referenz, nicht auf dem Pfad)
- `@supabase/supabase-js` (kein Import)
- ungenutzte `.bh-*`-CSS-Klassen

Erhalten:

- Redirects `#/flur` und `#/raum/…`
- `GameBoyShell` in diesem Durchgang unangetastet
- bestehende Merksätze
- bestehende MP3s und Filme (nicht neu encodiert)

Offen:

- Drei Filmclips mit auffälliger Audio-/Containerlänge: nicht schneiden, nur merken
- `.nest-*`-CSS ist ebenfalls ungenutzt, aber nicht angefasst
- Studienauswertung über Geräte hinweg braucht mehr als localStorage
- Podcasts 1–4 wurden nicht neu gesprochen; JSON ist für den nächsten Render vorbereitet
