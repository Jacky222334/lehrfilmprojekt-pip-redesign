import { useEffect, useState } from 'react';
import { JOURNEY_EVENT, loadJourney, type PipJourney } from '@/lib/journey';

export function useJourney(): PipJourney {
  const [journey, setJourney] = useState<PipJourney>(() => loadJourney());

  useEffect(() => {
    const sync = () => setJourney(loadJourney());
    window.addEventListener(JOURNEY_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(JOURNEY_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return journey;
}
