import { useEffect, useState } from 'react';
import { loadSession, SESSION_EVENT, type PipSession } from '@/lib/session';

export function useSession(): PipSession | null {
  const [session, setSession] = useState<PipSession | null>(() => loadSession());

  useEffect(() => {
    const sync = () => setSession(loadSession());
    window.addEventListener(SESSION_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SESSION_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return session;
}
