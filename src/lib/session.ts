/** Lokale Anmeldung. Kein Server — nur Identifikation in diesem Browser. */

export const SESSION_KEY = 'pip-session-v1';
export const SESSION_EVENT = 'pip-session-change';

export interface PipSession {
  displayName: string;
  email: string;
  loggedInAt: number;
}

export function userStorageKey(user: Pick<PipSession, 'displayName' | 'email'>): string {
  const email = user.email.trim().toLowerCase();
  const name = user.displayName.trim().toLowerCase();
  return email || name;
}

export function firstName(displayName: string): string {
  const part = displayName.trim().split(/\s+/)[0];
  return part || displayName;
}

export function loadSession(): PipSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PipSession>;
    const displayName = typeof parsed.displayName === 'string' ? parsed.displayName.trim() : '';
    const email = typeof parsed.email === 'string' ? parsed.email.trim() : '';
    if (displayName.length < 2 || !isValidEmail(email)) {
      return null;
    }
    return {
      displayName,
      email,
      loggedInAt: typeof parsed.loggedInAt === 'number' ? parsed.loggedInAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveSession(input: { displayName: string; email: string }): PipSession | null {
  const displayName = input.displayName.trim();
  const email = input.email.trim().toLowerCase();
  if (displayName.length < 2) return null;
  if (!isValidEmail(email)) return null;
  const session: PipSession = {
    displayName,
    email,
    loggedInAt: Date.now(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(SESSION_EVENT));
  return session;
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(trimmed);
}
