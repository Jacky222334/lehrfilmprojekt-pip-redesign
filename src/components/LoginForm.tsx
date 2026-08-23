import { useState, type FormEvent } from 'react';
import { LogIn } from 'lucide-react';
import { openCourseInfo } from '@/data/courseInfo';
import { isValidEmail, saveSession } from '@/lib/session';

interface LoginFormProps {
  onLoggedIn: () => void;
}

export const LOGIN_FORM_ID = 'pip-login-form';

export function LoginForm({ onLoggedIn }: LoginFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const displayName = name.trim();
  const mail = email.trim();
  const canSubmit = displayName.length >= 2 && isValidEmail(mail);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (displayName.length < 2) {
      setError('Bitte mindestens den Namen eintragen.');
      return;
    }
    if (!isValidEmail(mail)) {
      setError('Wenn Sie eine E-Mail eintragen, muss sie gültig sein, z. B. name@uzh.ch.');
      return;
    }
    const saved = saveSession({ displayName, email: mail });
    if (!saved) {
      setError('Bitte mindestens den Namen eintragen.');
      return;
    }
    setError('');
    onLoggedIn();
  };

  return (
    <div className="home-scroll pip-login">
      <h1>Anmelden</h1>
      <figure className="pip-login-gruppe">
        <img
          src="/ui/gruppenbild-anmelden.png"
          alt="Anna, Jonas, Mira und Dr. Jordy mit Fahne am Schild Los geht's Flugroute"
          draggable={false}
        />
      </figure>
      <p className="home-intro-line">Testversion — Name reicht. E-Mail ist freiwillig.</p>

      <form id={LOGIN_FORM_ID} className="pip-login-form" onSubmit={submit}>
        <label className="pip-login-field">
          <span>Name *</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            autoFocus
            required
            minLength={2}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            placeholder="z. B. Max Muster"
          />
        </label>
        <label className="pip-login-field">
          <span>E-Mail (optional)</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            placeholder="name@uzh.ch"
          />
        </label>
        {error ? (
          <p className="pip-login-error" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          className="home-cta-btn pip-login-submit"
          disabled={!canSubmit}
        >
          <LogIn size={14} />
          Anmelden und starten
        </button>
      </form>

      <button type="button" className="home-link" onClick={openCourseInfo}>
        Kursinfo für Studierende
      </button>
      <p className="pip-login-fine">
        Testversion: ohne E-Mail weitergehen ist in Ordnung. Mit Adresse kann am Ende die Urkunde als Entwurf an dich gehen. Der Eintrag bleibt nur in diesem Browser.
      </p>
    </div>
  );
}
