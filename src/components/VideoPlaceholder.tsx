import { useEffect, useRef } from 'react';
import { Play, Film } from 'lucide-react';

interface VideoPlaceholderProps {
  label: string;
  title: string;
  src?: string;
}

export function VideoPlaceholder({ label, title, src }: VideoPlaceholderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !src) return;
    el.load();
  }, [src]);

  if (src) {
    return (
      <div className="pip-crt">
        <video
          ref={videoRef}
          key={src}
          className="pip-crt-video"
          src={src}
          controls
          playsInline
          preload="metadata"
        >
          Dein Browser unterstützt keine Videowiedergabe.
        </video>
        <div className="pip-crt-label">
          <span className="lcd-text text-[10px] text-gb-ink">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pip-crt pip-crt--empty">
      <div className="absolute inset-0 dithered opacity-20" />
      <div className="relative z-10 text-center px-2">
        <Film size={28} className="text-gb-ink mx-auto mb-2" />
        <div className="lcd-text text-[13px] text-gb-ink">{label}</div>
        <div className="text-[15px] text-gb-ink/80 mt-1">{title}</div>
        <div className="mt-3 inline-flex items-center gap-1 lcd-text text-[11px] text-gb-ink/60">
          <Play size={10} /> Platzhalter-Video
        </div>
      </div>
    </div>
  );
}
