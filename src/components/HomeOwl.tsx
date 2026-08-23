import { useEffect, useState } from 'react';

const GREET = [
  '/ui/eule/welcome.png',
  '/ui/eule/cheer.png',
  '/ui/eule/walk.png',
  '/ui/eule/wave.png',
] as const;

interface HomeOwlProps {
  pose?: 'welcome' | 'cheer' | 'walk' | 'wave' | 'think' | 'point' | 'celebrate' | 'cycle' | 'gif';
  alt?: string;
  className?: string;
}

const STATIC: Record<Exclude<HomeOwlProps['pose'], 'cycle' | undefined>, string> = {
  welcome: '/ui/eule/welcome.png',
  cheer: '/ui/eule/cheer.png',
  walk: '/ui/eule/walk.png',
  wave: '/ui/eule/wave.png',
  think: '/ui/eule/think.png',
  point: '/ui/eule/point.png',
  celebrate: '/ui/eule/celebrate.png',
  gif: '/ui/eule/eule-intro.gif',
};

export function HomeOwl({ pose = 'welcome', alt = 'Professor Eule', className }: HomeOwlProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (pose !== 'cycle') return;
    const id = window.setInterval(() => {
      setIndex((n) => (n + 1) % GREET.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [pose]);

  const src = pose === 'cycle' ? GREET[index] : STATIC[pose];

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`home-owl ${className ?? ''}`}
    />
  );
}
