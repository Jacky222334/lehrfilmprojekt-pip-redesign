import { useEffect, useRef, useState, useCallback } from 'react';

type Dir = 'ltr' | 'rtl';

interface Pip {
  id: number;
  dir: Dir;
  duration: number;
  delay: number;
  isStraggler: boolean;
  isGross: boolean;
  collected: boolean;
  panic: boolean;
  yJitter: number;
}

let nextId = 0;

function groupSize(): number {
  const r = Math.random();
  if (r < 0.08) return 2;
  if (r < 0.25) return 3;
  if (r < 0.50) return 4;
  if (r < 0.72) return 5;
  if (r < 0.86) return 6;
  if (r < 0.94) return 7;
  return 8;
}

function spawnGroup(): Pip[] {
  const dir: Dir = Math.random() > 0.5 ? 'ltr' : 'rtl';
  const total = groupSize();
  const stragglerCount = total <= 2
    ? (Math.random() > 0.6 ? 1 : 0)
    : 1 + Math.floor(Math.random() * Math.min(2, total - 1));
  const packCount = total - stragglerCount;

  const packDuration = 2800 + Math.random() * 1800;
  const stragglerDuration = 6500 + Math.random() * 2500;
  const stagger = 90 + Math.random() * 50;

  const pips: Pip[] = [];

  for (let i = 0; i < packCount; i++) {
    pips.push({
      id: ++nextId, dir, duration: packDuration, delay: i * stagger,
      isStraggler: false, isGross: false, collected: false, panic: false,
      yJitter: (Math.random() - 0.5) * 10,
    });
  }

  for (let i = 0; i < stragglerCount; i++) {
    pips.push({
      id: ++nextId, dir, duration: stragglerDuration,
      delay: packCount * stagger + 600 + i * 500,
      isStraggler: true, isGross: false, collected: false,
      panic: Math.random() > 0.45,
      yJitter: (Math.random() - 0.5) * 10,
    });
  }

  return pips;
}

function spawnGrossPip(dir: Dir): Pip {
  return {
    id: ++nextId, dir,
    duration: 4500 + Math.random() * 2000, delay: 0,
    isStraggler: false, isGross: true, collected: false, panic: false,
    yJitter: 0,
  };
}

interface CuriousPipsProps {
  onActiveChange?: (active: boolean) => void;
}

export function CuriousPips({ onActiveChange }: CuriousPipsProps) {
  const [pips, setPips] = useState<Pip[]>([]);
  const pipsRef = useRef<Pip[]>([]);
  const pipEls = useRef<Map<number, HTMLDivElement>>(new Map());
  const collectedSet = useRef<Set<number>>(new Set());
  const wasActive = useRef(false);

  useEffect(() => { pipsRef.current = pips; }, [pips]);

  useEffect(() => {
    const isActive = pips.length > 0;
    if (isActive !== wasActive.current) {
      wasActive.current = isActive;
      onActiveChange?.(isActive);
    }
  }, [pips.length, onActiveChange]);

  const removePip = useCallback((id: number) => {
    setPips((prev) => prev.filter((p) => p.id !== id));
    pipEls.current.delete(id);
    collectedSet.current.delete(id);
  }, []);

  useEffect(() => {
    let active = true;
    let timer: number;

    const loop = () => {
      if (!active) return;
      const group = spawnGroup();
      setPips((prev) => [...prev, ...group]);

      const lostStragglers = group.filter((p) => p.isStraggler && !p.panic);
      if (lostStragglers.length > 0) {
        const grossDelay = 2500 + Math.random() * 2000;
        window.setTimeout(() => {
          if (!active) return;
          setPips((prev) => [...prev, spawnGrossPip(group[0].dir)]);
        }, grossDelay);
      }

      timer = window.setTimeout(loop, 60000 + Math.random() * 60000);
    };

    timer = window.setTimeout(loop, 2000 + Math.random() * 2500);
    return () => { active = false; clearTimeout(timer); };
  }, []);

  useEffect(() => {
    let raf: number;
    const check = () => {
      raf = requestAnimationFrame(check);
      const current = pipsRef.current;
      const grossPips = current.filter((p) => p.isGross && !p.collected);
      if (grossPips.length === 0) return;

      const toCollect: number[] = [];
      for (const gp of grossPips) {
        const gEl = pipEls.current.get(gp.id);
        if (!gEl) continue;
        const gr = gEl.getBoundingClientRect();
        const gx = gr.left + gr.width / 2;
        const gy = gr.top + gr.height / 2;
        for (const p of current) {
          if (p.isGross || p.collected || collectedSet.current.has(p.id)) continue;
          const el = pipEls.current.get(p.id);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          if (Math.hypot(cx - gx, cy - gy) < 36) toCollect.push(p.id);
        }
      }
      if (toCollect.length > 0) {
        for (const id of toCollect) collectedSet.current.add(id);
        setPips((prev) => prev.map((p) =>
          toCollect.includes(p.id) ? { ...p, collected: true } : p
        ));
      }
    };
    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, []);

  const registerEl = useCallback((id: number, el: HTMLDivElement | null) => {
    if (el) pipEls.current.set(id, el);
    else pipEls.current.delete(id);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes pip-hop { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px)} }
        @keyframes gross-hop { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
        @keyframes pip-pop { 0%{transform:scale(1);opacity:1} 40%{transform:scale(1.6);opacity:0.7} 100%{transform:scale(0);opacity:0} }
        @keyframes pip-bounce { 0%{transform:translateY(0)} 100%{transform:translateY(-2px)} }
      `}</style>
      {pips.map((p) => (
        <WanderingPip key={p.id} pip={p} onDone={() => removePip(p.id)} registerEl={registerEl} />
      ))}
    </div>
  );
}

function WanderingPip({ pip, onDone, registerEl }: {
  pip: Pip;
  onDone: () => void;
  registerEl: (id: number, el: HTMLDivElement | null) => void;
}) {
  const { dir, duration, delay, isStraggler, isGross, collected, panic, yJitter } = pip;

  const startPct = dir === 'ltr' ? -15 : 115;
  const endPct = dir === 'ltr' ? 115 : -15;
  const sx = (d: Dir) => (d === 'ltr' ? 1 : -1);
  const t = `translateY(-50%)`;

  const elRef = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback((el: HTMLDivElement | null) => {
    elRef.current = el;
    registerEl(pip.id, el);
  }, [pip.id, registerEl]);

  useEffect(() => {
    if (collected) return;
    const el = elRef.current;
    if (!el) return;

    let keyframes: Keyframe[];

    if (isGross) {
      keyframes = [
        { left: `${startPct}%`, transform: `${t} scaleX(${sx(dir)})` },
        { left: `${endPct}%`, transform: `${t} scaleX(${sx(dir)})` },
      ];
    } else if (isStraggler && panic) {
      keyframes = [
        { left: `${startPct}%`, transform: `${t} scaleX(${sx(dir)})` },
        { left: '22%', transform: `${t} scaleX(${sx(dir)})`, offset: 0.35 },
        { left: '22%', transform: `${t} scaleX(${sx(dir === 'ltr' ? 'rtl' : 'ltr')})`, offset: 0.40 },
        { left: '22%', transform: `${t} scaleX(${sx(dir)})`, offset: 0.46 },
        { left: `${endPct}%`, transform: `${t} scaleX(${sx(dir)})` },
      ];
    } else if (isStraggler) {
      keyframes = [
        { left: `${startPct}%`, transform: `${t} scaleX(${sx(dir)})` },
        { left: '35%', transform: `${t} scaleX(${sx(dir)})`, offset: 0.22 },
        { left: '35%', transform: `${t} scaleX(${sx(dir === 'ltr' ? 'rtl' : 'ltr')})`, offset: 0.28 },
        { left: '35%', transform: `${t} scaleX(${sx(dir)})`, offset: 0.44 },
        { left: '35%', transform: `${t} scaleX(${sx(dir)})`, offset: 0.55 },
        { left: `${endPct}%`, transform: `${t} scaleX(${sx(dir)})` },
      ];
    } else {
      keyframes = [
        { left: `${startPct}%`, transform: `${t} scaleX(${sx(dir)})` },
        { left: `${endPct}%`, transform: `${t} scaleX(${sx(dir)})` },
      ];
    }

    const anim = el.animate(keyframes, { duration, delay, easing: 'ease-in-out', fill: 'both' });
    anim.onfinish = onDone;
    return () => anim.cancel();
  }, [collected]); // eslint-disable-line react-hooks/exhaustive-deps

  const size = isGross ? 40 : 24;

  return (
    <div ref={setRef} className="absolute" style={{ top: `calc(50% + ${yJitter}px)`, width: `${size}px`, height: `${size}px`, zIndex: 0 }}>
      <div
        className="w-full h-full"
        style={collected ? { animation: 'pip-pop 0.4s ease-out forwards' } : undefined}
        onAnimationEnd={collected ? onDone : undefined}
      >
        {isGross ? (
          <img src="/ui/pips/pip-doctor.gif" alt="" className="w-full h-full pixelated" draggable={false} style={{ imageRendering: 'pixelated' }} />
        ) : (
          <img src={pipAnimSrc(pip.id)} alt="" className="w-full h-full pixelated" draggable={false} style={{ imageRendering: 'pixelated' }} />
        )}
      </div>
      {isStraggler && !collected && (
        <span
          className="absolute left-1/2 -translate-x-1/2 lcd-text"
          style={{ top: -10, fontSize: '7px', color: panic ? '#e63946' : '#0054A6', animation: 'pip-bounce 0.4s ease-in-out infinite alternate' }}
        >
          {panic ? '!' : '?'}
        </span>
      )}
    </div>
  );
}

const SMALL_ANIMS = [
  '/ui/pips/pip-walk.gif',
  '/ui/pips/pip-hop.gif',
  '/ui/pips/pip-fly.gif',
  '/ui/pips/pip-eat.gif',
] as const;

function pipAnimSrc(id: number): string {
  return SMALL_ANIMS[id % SMALL_ANIMS.length];
}
