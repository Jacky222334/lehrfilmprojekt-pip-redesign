import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Mail } from 'lucide-react';
import { GameBoyShell } from '@/components/GameBoyShell';
import { CommManga } from '@/components/CommManga';
import { CompanionSpeech } from '@/components/CompanionSpeech';
import { PipActionButton } from '@/components/pip2/PipActionButton';
import { PipScreenHeader } from '@/components/pip2/PipScreenHeader';
import { isValidEmail } from '@/lib/session';
import {
  buildMangaStory,
  downloadBlob,
  mangaFilename,
  openMailDraft,
  renderMangaPng,
  shareMangaFile,
} from '@/lib/manga';

type Status = 'idle' | 'drawing' | 'ok' | 'fail';

export function MangaPage() {
  const navigate = useNavigate();
  const sheetRef = useRef<HTMLElement | null>(null);
  const story = useMemo(() => buildMangaStory(), []);
  const [mail, setMail] = useState(story.email);
  const [status, setStatus] = useState<Status>('idle');
  const [note, setNote] = useState('');

  const mailOk = isValidEmail(mail) && mail.trim().length > 0;

  const draw = async () => {
    const root = sheetRef.current;
    if (!root) throw new Error('Die Urkunde ist noch nicht bereit.');
    setStatus('drawing');
    setNote('Die Grafik wird gezeichnet…');
    return renderMangaPng(root);
  };

  const handleSave = async () => {
    try {
      const blob = await draw();
      downloadBlob(blob, mangaFilename(story));
      setStatus('ok');
      setNote('Die Urkunde liegt als Bild im Download-Ordner.');
    } catch {
      setStatus('fail');
      setNote('Zeichnen hat nicht geklappt. Bitte noch einmal versuchen.');
    }
  };

  const handleMail = async () => {
    if (!mailOk) {
      setStatus('fail');
      setNote('Für den Versand braucht es eine gültige Adresse, z. B. name@uzh.ch.');
      return;
    }
    try {
      const blob = await draw();
      const shared = await shareMangaFile(blob, story);
      if (shared) {
        setStatus('ok');
        setNote('Wenn das Teilen-Fenster kam: die Datei an die eigene Mail legen.');
        return;
      }
      downloadBlob(blob, mangaFilename(story));
      openMailDraft(story, mail.trim());
      setStatus('ok');
      setNote(
        'Kein Mailserver in PIP. Die Grafik ist heruntergeladen. Im Mailentwurf die Datei anhängen.',
      );
    } catch {
      setStatus('fail');
      setNote('Zeichnen hat nicht geklappt. Bitte noch einmal versuchen.');
    }
  };

  return (
    <GameBoyShell onB={() => navigate('/')}>
      <div className="pip2-screen">
        <PipScreenHeader kicker="Urkunde" title="Kommunikations-Manga speichern" />
        <CompanionSpeech
          text="Dein Kommunikations-Manga. Speichern, oder als Anhang an dich selbst schicken."
          size="sm"
          owlSize="sm"
        />

        <CommManga ref={sheetRef} story={story} />

        <label className="manga-mail-field">
          <span>E-Mail für den Entwurf</span>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            value={mail}
            onChange={(event) => {
              setMail(event.target.value);
              setStatus('idle');
              setNote('');
            }}
            placeholder="name@uzh.ch"
          />
        </label>

        <div className="flex gap-2">
          <PipActionButton
            type="button"
            onClick={() => void handleSave()}
            disabled={status === 'drawing'}
            className="flex-1 inline-flex items-center justify-center gap-1 disabled:opacity-50"
          >
            <Download size={14} /> Bild
          </PipActionButton>
          <PipActionButton
            type="button"
            onClick={() => void handleMail()}
            disabled={status === 'drawing'}
            variant="primary"
            className="flex-1 inline-flex items-center justify-center gap-1 disabled:opacity-50"
          >
            <Mail size={14} /> An mich
          </PipActionButton>
        </div>

        {note ? (
          <p
            className={`text-[13px] leading-snug ${status === 'fail' ? 'text-red-800' : 'text-gb-ink'}`}
            role="status"
          >
            {note}
          </p>
        ) : (
          <p className="text-[13px] text-gb-ink/70 leading-snug">
            PIP verschickt nichts selbst. Die Grafik wird lokal erzeugt.
          </p>
        )}
      </div>
    </GameBoyShell>
  );
}
