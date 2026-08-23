/** Einmaliger App-Reset. Generation anheben, wenn der Stand wieder leer sein soll. */
const MARK = 'pip-app-generation';
const GENERATION = '2026-08-22-reset';

const PREFIXES = ['pip-', 'cst-'];

export function applyAppReset(): void {
  try {
    if (localStorage.getItem(MARK) === GENERATION) return;

    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key) keys.push(key);
    }
    for (const key of keys) {
      if (PREFIXES.some((prefix) => key.startsWith(prefix))) {
        localStorage.removeItem(key);
      }
    }

    sessionStorage.removeItem('pip-intro-trailer-seen');
    localStorage.setItem(MARK, GENERATION);
  } catch {
    /* privat / voll */
  }
}
