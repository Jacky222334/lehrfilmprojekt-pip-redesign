/** Credits und Kurztext. Quelle: Drehbuch Psychoonkologie Kommunikation, 9. Mai 2023. */

export const PIP_NAME = 'PIP';
export const PIP_LONG = 'Patient Interaction Practice';

export const pipAbout = {
  meaning:
    'PIP heisst Patient Interaction Practice: Üben, wie man mit Patientinnen, Patienten und Angehörigen spricht — bevor es im echten Gespräch ernst wird.',
  what:
    'Videobasiertes Lernspiel zur Kommunikation in der Psychoonkologie. Zielgruppe: Medizinstudierende und weitere Gesundheitsberufe. Fall Frau Wittwer, Modul Kommunikation und Interaktion (UZH). Proof of Concept — kein Ersatz für VAM/OLAT.',
  software:
    'PIP spielt den CST-Zweig (Communication Skills Training) im Browser: verzweigte Filmszenen, Debrief, Podcast, Wissensnest. Kein Server, Daten bleiben auf diesem Gerät. Kein Ersatz für VAM/OLAT.',
  production: {
    title: 'Psychoonkologie Kommunikation',
    date: 'Dienstag, 9. Mai 2023, 09:00–ca. 15:00',
    language: 'Hochdeutsch mit Schweizer Zungenschlag',
    place: 'Simulationszentrum USZ, Huttenstr. 46, 8006 Zürich',
    sets: 'Wohnung der Patientin, Arztpraxis, Patientenzimmer',
    source: 'Drehbuch_20230509',
  },
  cast: [
    { role: 'Dr. Adrian Hurni (Arzt, Gynäkologie/Onkologie)', name: 'Dr. med. Dirk Sikorski' },
    { role: 'Nadine Keller Hämmerli (Patientin)', name: 'Giorgina' },
    { role: 'Stefano Pibiri (Partner)', name: 'Oliver Müller' },
    { role: 'Dr. Jordanovic (Konsiliarpsychiatrie, Telefon)', name: 'Dr. Katja-Daniela Jordan' },
    { role: 'Psychoonkologin (Telefon)', name: 'Dr. phil. Isabella Schwab' },
  ],
  crew: [
    { role: 'Fachlich', name: 'Jan Schulze' },
    { role: 'Fachlich und Verpflegung', name: 'Katja-Daniela Jordan' },
    { role: 'Technik', name: 'Lukas Kandler' },
    { role: 'Unterstützung Möbel und Räume', name: 'Gennaro' },
  ],
} as const;

export const PIP_ABOUT_EVENT = 'pip-about-open';

export function openPipAbout() {
  window.dispatchEvent(new Event(PIP_ABOUT_EVENT));
}
