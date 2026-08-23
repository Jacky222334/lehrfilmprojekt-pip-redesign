import { useState, useEffect, useRef } from 'react';
import { X, MapPin, Navigation, Compass, IceCream } from 'lucide-react';
import { PipDoctor } from './PipDoctor';

interface OrientationModalProps {
  open: boolean;
  onClose: () => void;
}

const CAREUM_LAT = 47.3753251;
const CAREUM_LON = 8.5534968;
const CAREUM_NAME = 'Careum Bildungszentrum';
const CAREUM_ADDRESS_LINE_1 = 'Gloriastrasse 16';
const CAREUM_ADDRESS_LINE_2 = '8006 Zürich';
const NEST_OFFSET_X = 35;
const NEST_OFFSET_Y = -25;
const MAP_W = 200;
const MAP_H = 260;
const CAREUM_X = 100;
const CAREUM_Y = 130;
const MINI_MAP_SCALE = 50000;
const OSM_EMBED_SRC = (() => {
  const lonDelta = 0.012;
  const latDelta = 0.008;
  const left = CAREUM_LON - lonDelta;
  const right = CAREUM_LON + lonDelta;
  const bottom = CAREUM_LAT - latDelta;
  const top = CAREUM_LAT + latDelta;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${CAREUM_LAT}%2C${CAREUM_LON}`;
})();
const POI_MARKERS = [
  {
    id: 'careum',
    label: 'Careum',
    subtitle: 'Gloriastrasse 16',
    lat: CAREUM_LAT,
    lon: CAREUM_LON,
    color: '#e63946',
  },
  {
    id: 'psy-culmann',
    label: 'Psychiatrie Culmannstrasse',
    subtitle: 'Culmannstrasse 8',
    lat: 47.3795256,
    lon: 8.5473964,
    color: '#457b9d',
  },
  {
    id: 'usz-raemi',
    label: 'USZ Rämistrasse',
    subtitle: 'Rämistrasse 100',
    lat: 47.3777451,
    lon: 8.5514167,
    color: '#2a9d8f',
  },
  {
    id: 'usz-circle',
    label: 'Circle USZ',
    subtitle: 'The Circle 59',
    lat: 47.4491896,
    lon: 8.5658105,
    color: '#f4a261',
  },
] as const;

function projectToMiniMap(lat: number, lon: number) {
  const mapX = CAREUM_X + ((lon - CAREUM_LON) * MINI_MAP_SCALE) / 10;
  const mapY = CAREUM_Y - ((lat - CAREUM_LAT) * MINI_MAP_SCALE) / 10;
  return {
    x: Math.max(10, Math.min(MAP_W - 10, mapX)),
    y: Math.max(10, Math.min(MAP_H - 10, mapY)),
  };
}

export function OrientationModal({ open, onClose }: OrientationModalProps) {
  const [gpsState, setGpsState] = useState<'idle' | 'loading' | 'found' | 'denied' | 'unsupported'>('idle');
  const [userPos, setUserPos] = useState<{ x: number; y: number } | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [direction, setDirection] = useState<string>('');
  const [nestFound, setNestFound] = useState(false);
  const [nestRevealed, setNestRevealed] = useState(false);
  const [iceClaimed, setIceClaimed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const requestGps = () => {
    if (!navigator.geolocation) {
      setGpsState('unsupported');
      return;
    }
    setGpsState('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const dLat = (lat - CAREUM_LAT) * (Math.PI / 180);
        const dLon = (lon - CAREUM_LON) * (Math.PI / 180);
        const a =
          Math.sin(dLat / 2) ** 2 +
          Math.cos(CAREUM_LAT * (Math.PI / 180)) *
            Math.cos(lat * (Math.PI / 180)) *
            Math.sin(dLon / 2) ** 2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        setDistance(Math.round(6371000 * c));

        const y = Math.sin(dLon) * Math.cos(lat);
        const x =
          Math.cos(CAREUM_LAT * (Math.PI / 180)) * Math.sin(lat) -
          Math.sin(CAREUM_LAT * (Math.PI / 180)) * Math.cos(lat) * Math.cos(dLon);
        const bearing = (Math.atan2(y, x) * (180 / Math.PI) + 360) % 360;
        setDirection(bearingToCompass(bearing));

        setUserPos(projectToMiniMap(lat, lon));
        setUserCoords({ lat, lon });
        setGpsState('found');
      },
      () => setGpsState('denied'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const playNestSound = () => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      [523, 659, 784].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.15);
        osc.stop(ctx.currentTime + i * 0.15 + 0.2);
      });
    } catch {
      /* Audio optional (z. B. Browser-Policy). */
    }
  };

  const playIceSound = () => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      [659, 784, 988, 1175].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.1, ctx.currentTime + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.1);
        osc.stop(ctx.currentTime + i * 0.1 + 0.15);
      });
    } catch {
      /* Audio optional (z. B. Browser-Policy). */
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!open) {
      setGpsState('idle');
      setUserPos(null);
      setUserCoords(null);
      setDistance(null);
      setNestFound(false);
      setNestRevealed(false);
      setIceClaimed(false);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-gb-ink/80 flex flex-col lcd-scroll overflow-y-auto overscroll-contain">
      <div className="sticky top-0 bg-gb-ink px-3 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Compass size={14} className="text-gb-lcdBg" />
          <span className="lcd-text text-[13px] text-gb-lcdBg">Orientierung</span>
        </div>
        <button
          onClick={onClose}
          aria-label="Schliessen"
          className="text-gb-lcdBg active:translate-y-0.5 transition-transform"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-3 space-y-3">
        <div className="rounded-lg border-2 border-gb-lcdBgDark bg-gb-lcdBg overflow-hidden">
          <ZuerichMap
            userPos={userPos}
            nestRevealed={nestRevealed}
            reduceMotion={reduceMotion}
            onNestClick={() => {
              if (!nestFound) {
                setNestFound(true);
                setNestRevealed(true);
                playNestSound();
              }
            }}
          />
        </div>
        <div className="rounded-lg border-2 border-gb-lcdBgDark bg-gb-lcdBg overflow-hidden">
          <div className="px-2 py-1 border-b border-gb-lcdBgDark/40 bg-gb-lcdBgDark/10">
            <span className="lcd-text text-[10px] text-gb-lcdBg/80">Live-Karte · Careum</span>
          </div>
          <iframe
            title="Live-Karte Careum"
            src={OSM_EMBED_SRC}
            className="w-full h-44 block"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/20 px-3 py-2">
          {gpsState === 'idle' && (
            <button
              onClick={requestGps}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md border-2 border-gb-lcdBg bg-gb-lcdBg/20 px-3 py-2 active:translate-y-0.5 transition-transform"
            >
              <Navigation size={12} className="text-gb-lcdBg" />
              <span className="lcd-text text-[11px] text-gb-lcdBg">GPS-Standort abrufen</span>
            </button>
          )}
          {gpsState === 'loading' && (
            <p className="lcd-text text-[11px] text-gb-lcdBg/70 text-center animate-pulse">
              Standort wird gesucht…
            </p>
          )}
          {gpsState === 'found' && userPos && distance !== null && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="lcd-text text-[11px] text-gb-lcdBg/70">Dein Standort</span>
                <span className="lcd-text text-[11px] text-gb-lcdBg">{direction}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="lcd-text text-[11px] text-gb-lcdBg/70">Zum Careum</span>
                <span className="lcd-text text-[13px] text-gb-lcdBg">
                  {distance < 1000 ? `${distance} m` : `${(distance / 1000).toFixed(1)} km`}
                </span>
              </div>
              {userCoords ? (
                <p className="lcd-text text-[9px] text-gb-lcdBg/60">
                  GPS: {userCoords.lat.toFixed(5)}, {userCoords.lon.toFixed(5)}
                </p>
              ) : null}
              {userCoords ? (
                <a
                  href={`https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=${userCoords.lat}%2C${userCoords.lon}%3B${CAREUM_LAT}%2C${CAREUM_LON}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-1 inline-flex items-center justify-center gap-1.5 rounded-md border-2 border-gb-lcdBgDark px-2 py-1 active:translate-y-0.5 transition-transform"
                >
                  <Navigation size={10} className="text-gb-lcdBg" />
                  <span className="lcd-text text-[10px] text-gb-lcdBg">Route in Karte öffnen</span>
                </a>
              ) : null}
              <a
                href={`https://www.openstreetmap.org/?mlat=${CAREUM_LAT}&mlon=${CAREUM_LON}#map=17/${CAREUM_LAT}/${CAREUM_LON}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-1 inline-flex items-center justify-center gap-1.5 rounded-md border-2 border-gb-lcdBgDark px-2 py-1 active:translate-y-0.5 transition-transform"
              >
                <MapPin size={10} className="text-gb-lcdBg" />
                <span className="lcd-text text-[10px] text-gb-lcdBg">Careum in Live-Karte öffnen</span>
              </a>
              <button
                onClick={requestGps}
                className="w-full mt-1 inline-flex items-center justify-center gap-1.5 rounded-md border-2 border-gb-lcdBgDark px-2 py-1 active:translate-y-0.5 transition-transform"
              >
                <Navigation size={10} className="text-gb-lcdBg" />
                <span className="lcd-text text-[10px] text-gb-lcdBg">Aktualisieren</span>
              </button>
            </div>
          )}
          {gpsState === 'denied' && (
            <p className="lcd-text text-[11px] text-gb-accent text-center">
              GPS abgelehnt. Erlaube den Standortzugriff im Browser.
            </p>
          )}
          {gpsState === 'unsupported' && (
            <p className="lcd-text text-[11px] text-gb-accent text-center">
              GPS wird auf diesem Gerät nicht unterstützt.
            </p>
          )}
        </div>

        <div className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/20 px-3 py-2 space-y-2">
          <p className="lcd-text text-[11px] text-gb-lcdBg/70">Weitere Klinikorte</p>
          {POI_MARKERS.filter((poi) => poi.id !== 'careum').map((poi) => (
            <a
              key={poi.id}
              href={`https://www.openstreetmap.org/?mlat=${poi.lat}&mlon=${poi.lon}#map=16/${poi.lat}/${poi.lon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-between gap-2 rounded-md border-2 border-gb-lcdBgDark px-2 py-1 active:translate-y-0.5 transition-transform"
            >
              <span className="lcd-text text-[10px] text-gb-lcdBg">{poi.label}</span>
              <span className="lcd-text text-[9px] text-gb-lcdBg/70">{poi.subtitle}</span>
            </a>
          ))}
        </div>

        <div className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBgDark/20 px-3 py-2">
          <div className="flex items-start gap-2">
            <MapPin size={12} className="text-gb-lcdBg shrink-0 mt-0.5" />
            <div>
              <div className="lcd-text text-[13px] text-gb-lcdBg">{CAREUM_NAME}</div>
              <p className="text-[14px] text-gb-lcdBg/80 mt-1 leading-snug">
                {CAREUM_ADDRESS_LINE_1}<br />{CAREUM_ADDRESS_LINE_2}
              </p>
              <p className="lcd-text text-[10px] text-gb-lcdBg/60 mt-1.5">
                Schulungsräume im Erdgeschoss
              </p>
            </div>
          </div>
        </div>

        {nestFound && (
          <div className="space-y-2">
            <div className="rounded-md border-2 border-gb-gold bg-gb-gold/15 px-3 py-2.5">
              <div className="flex items-end gap-2 mb-2">
                <div className="shrink-0" style={{ width: 36, height: 36 }}>
                  <PipDoctor size={36} />
                </div>
                <div className="relative flex-1 bg-gb-lcdBgDark border-2 border-gb-lcdBg rounded-md px-3 py-2">
                  <span
                    className="absolute left-[-6px] bottom-2 w-2 h-2 bg-gb-lcdBgDark border-l-2 border-b-2 border-gb-lcdBg"
                    style={{ transform: 'rotate(45deg)' }}
                  />
                  <p className="lcd-text text-[13px] text-gb-lcdBg leading-relaxed">
                    Pip freut sich, dass du im Kurs bist! Das ist die USZ-Cafeteria. Zeige den Code an der Theke — there's a gratis Eis für dich!
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-md border-2 border-gb-lcdBgDark bg-gb-lcdBg px-3 py-3 flex flex-col items-center gap-2">
              <span className="lcd-text text-[10px] text-gb-lcdBg/60">Gratis-Eis QR-Code</span>
              <QrCode />
              <span className="lcd-text text-[10px] text-gb-lcdBg/50">USZ-Cafeteria · einmal pro Kurs</span>
            </div>

            {!iceClaimed ? (
              <button
                onClick={() => {
                  setIceClaimed(true);
                  playIceSound();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md border-2 border-gb-gold bg-gb-gold/20 px-3 py-2.5 active:translate-y-0.5 transition-transform"
              >
                <IceCream size={14} className="text-gb-lcdBg" />
                <span className="lcd-text text-[11px] text-gb-lcdBg">Eis abholen</span>
              </button>
            ) : (
              <div className="rounded-md border-2 border-gb-gold bg-gb-gold/20 px-3 py-3 flex flex-col items-center gap-2">
                <IceCreamPixel />
                <p className="lcd-text text-[11px] text-gb-lcdBg text-center leading-relaxed">
                  Hooray! Zeige diesen Code an der Cafeteria-Theke im USZ und hole dein gratis Eis ab. Pip sagt: Geniess es!
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="lcd-text text-[10px] text-gb-lcdBg/60">Status:</span>
                  <span className="lcd-text text-[11px] text-gb-gold font-bold">EINGELÖST</span>
                </div>
              </div>
            )}
          </div>
        )}

        {!nestFound && (
          <div className="rounded-md border-2 border-gb-lcdBgDark/50 bg-gb-lcdBgDark/10 px-3 py-2">
            <p className="lcd-text text-[10px] text-gb-lcdBg/50 leading-relaxed">
              Tipp: Manche Orte auf der Karte verbergen mehr, als sie zeigen…
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function QrCode() {
  const pattern = generateQrPattern();
  const cellSize = 4;
  const gridSize = 21;
  const totalSize = gridSize * cellSize;

  return (
    <svg
      viewBox={`-4 -4 ${totalSize + 8} ${totalSize + 8}`}
      className="w-32 h-32"
      shapeRendering="crispEdges"
    >
      <rect x="-4" y="-4" width={totalSize + 8} height={totalSize + 8} fill="#b8d4ee" />
      {pattern.map((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`${x}-${y}`}
              x={x * cellSize}
              y={y * cellSize}
              width={cellSize}
              height={cellSize}
              fill="#003057"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

function generateQrPattern(): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const isBorder = x === 0 || x === 6 || y === 0 || y === 6;
        const isCenter = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        grid[oy + y][ox + x] = isBorder || isCenter;
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(size - 7, 0);
  placeFinder(0, size - 7);

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  const seed = [3, 7, 11, 5, 13, 2, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder =
        (x < 8 && y < 8) ||
        (x >= size - 8 && y < 8) ||
        (x < 8 && y >= size - 8);
      const inTiming = x === 6 || y === 6;
      if (!inFinder && !inTiming) {
        grid[y][x] = (seed[(x * 3 + y * 7) % seed.length] + x + y) % 3 === 0;
      }
    }
  }

  const ax = 14, ay = 14;
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      const isBorder = x === 0 || x === 4 || y === 0 || y === 4;
      const isCenter = x === 2 && y === 2;
      grid[ay + y][ax + x] = isBorder || isCenter;
    }
  }

  return grid;
}

function IceCreamPixel() {
  return (
    <svg viewBox="0 0 16 24" className="w-16 h-24" shapeRendering="crispEdges">
      <rect x="4" y="2" width="8" height="5" fill="#f1faee" />
      <rect x="3" y="3" width="1" height="3" fill="#f1faee" />
      <rect x="12" y="3" width="1" height="3" fill="#f1faee" />
      <rect x="5" y="1" width="6" height="1" fill="#f1faee" />
      <rect x="3" y="7" width="10" height="5" fill="#e63946" />
      <rect x="2" y="8" width="1" height="3" fill="#e63946" />
      <rect x="13" y="8" width="1" height="3" fill="#e63946" />
      <rect x="4" y="6" width="8" height="1" fill="#e63946" />
      <rect x="5" y="12" width="1" height="2" fill="#e63946" />
      <rect x="10" y="12" width="1" height="2" fill="#e63946" />
      <rect x="4" y="12" width="8" height="2" fill="#f4a261" />
      <rect x="4" y="14" width="8" height="2" fill="#e9c46a" />
      <rect x="5" y="16" width="6" height="2" fill="#f4a261" />
      <rect x="5" y="18" width="6" height="2" fill="#e9c46a" />
      <rect x="6" y="20" width="4" height="2" fill="#f4a261" />
      <rect x="7" y="22" width="2" height="2" fill="#e9c46a" />
      <rect x="6" y="13" width="1" height="1" fill="#003057" opacity="0.3" />
      <rect x="9" y="13" width="1" height="1" fill="#003057" opacity="0.3" />
      <rect x="7" y="15" width="1" height="1" fill="#003057" opacity="0.3" />
      <rect x="6" y="17" width="1" height="1" fill="#003057" opacity="0.3" />
      <rect x="8" y="19" width="1" height="1" fill="#003057" opacity="0.3" />
    </svg>
  );
}

interface ZuerichMapProps {
  userPos: { x: number; y: number } | null;
  nestRevealed: boolean;
  reduceMotion: boolean;
  onNestClick: () => void;
}

function ZuerichMap({ userPos, nestRevealed, reduceMotion, onNestClick }: ZuerichMapProps) {
  const treasureX = CAREUM_X + NEST_OFFSET_X;
  const treasureY = CAREUM_Y + NEST_OFFSET_Y;

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className="w-full h-auto block"
      style={{ imageRendering: 'pixelated' }}
    >
      <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="#b8d4ee" />
      <path
        d="M 20 200 Q 50 180 80 210 Q 120 240 160 220 Q 180 210 190 240 L 190 260 L 10 260 L 10 220 Q 15 210 20 200 Z"
        fill="#0054A6"
        opacity="0.6"
      />
      <path
        d="M 90 0 Q 95 40 85 80 Q 80 120 100 160 Q 110 200 100 240 L 100 260 L 110 260 Q 120 200 115 160 Q 110 120 120 80 Q 125 40 120 0 Z"
        fill="#0054A6"
        opacity="0.5"
      />
      {[
        [30, 30, 40, 30], [80, 20, 50, 25], [140, 25, 45, 35],
        [20, 70, 35, 25], [70, 60, 45, 30], [130, 70, 50, 25],
        [25, 110, 40, 20], [75, 105, 45, 25], [135, 110, 50, 30],
        [30, 155, 35, 25], [130, 160, 45, 25],
      ].map((block, i) => (
        <rect
          key={i}
          x={block[0]}
          y={block[1]}
          width={block[2]}
          height={block[3]}
          fill="#003057"
          opacity="0.12"
        />
      ))}
      {[40, 80, 120, 160].map((y) => (
        <line key={`h${y}`} x1="10" y1={y} x2={MAP_W - 10} y2={y} stroke="#003057" strokeWidth="0.5" opacity="0.2" />
      ))}
      {[40, 80, 120, 160].map((x) => (
        <line key={`v${x}`} x1={x} y1="10" x2={x} y2={MAP_H - 10} stroke="#003057" strokeWidth="0.5" opacity="0.2" />
      ))}
      <text x="50" y="45" fill="#003057" fontSize="6" opacity="0.5" fontFamily="monospace">NORD</text>
      <text x="140" y="45" fill="#003057" fontSize="6" opacity="0.5" fontFamily="monospace">OST</text>
      <text x="30" y="195" fill="#003057" fontSize="6" opacity="0.4" fontFamily="monospace">SEE</text>

      {POI_MARKERS.map((poi) => {
        const pos = projectToMiniMap(poi.lat, poi.lon);
        const isPrimary = poi.id === 'careum';
        return (
          <g key={poi.id}>
            <circle cx={pos.x} cy={pos.y} r={isPrimary ? 8 : 5.5} fill={poi.color} stroke="#003057" strokeWidth="1.5" />
            <circle cx={pos.x} cy={pos.y} r={isPrimary ? 3 : 2} fill="#b8d4ee" />
            <text
              x={pos.x + 9}
              y={pos.y + 2}
              fill="#003057"
              fontSize={isPrimary ? '7' : '5.5'}
              fontWeight="bold"
              fontFamily="monospace"
            >
              {isPrimary ? 'CAREUM' : poi.label.replace('Psychiatrie ', 'PSY ')}
            </text>
          </g>
        );
      })}

      <g
        onClick={onNestClick}
        style={{ cursor: nestRevealed ? 'default' : 'pointer' }}
      >
        {nestRevealed ? (
          <g>
            <circle
              cx={treasureX}
              cy={treasureY}
              r="13"
              fill="none"
              stroke="#f4a261"
              strokeWidth="1.5"
              opacity="0.55"
              strokeDasharray="3 2"
            >
              {!reduceMotion ? <animate attributeName="r" values="11;14;11" dur="1.6s" repeatCount="indefinite" /> : null}
            </circle>
            <circle
              cx={treasureX}
              cy={treasureY}
              r="6"
              fill="#f4a261"
              stroke="#003057"
              strokeWidth="1.5"
            />
            <text
              x={treasureX + 10}
              y={treasureY + 3}
              fill="#003057"
              fontSize="6"
              fontWeight="bold"
              fontFamily="monospace"
            >
              SCHATZ · USZ CAFÉ
            </text>
            <path
              d={`M ${treasureX} ${treasureY - 8} L ${treasureX + 2} ${treasureY - 4} L ${treasureX + 6} ${treasureY - 2} L ${treasureX + 2} ${treasureY} L ${treasureX} ${treasureY + 4} L ${treasureX - 2} ${treasureY} L ${treasureX - 6} ${treasureY - 2} L ${treasureX - 2} ${treasureY - 4} Z`}
              fill="#f4a261"
              stroke="#003057"
              strokeWidth="0.5"
            />
          </g>
        ) : (
          <g>
            <circle
              cx={treasureX}
              cy={treasureY}
              r="5.2"
              fill="#ffd166"
              stroke="#003057"
              strokeWidth="1"
              opacity="0.9"
            >
              {!reduceMotion ? <animate attributeName="r" values="4.2;6.2;4.2" dur="1.4s" repeatCount="indefinite" /> : null}
            </circle>
            <text
              x={treasureX + 8}
              y={treasureY - 6}
              fill="#003057"
              fontSize="5"
              fontWeight="bold"
              fontFamily="monospace"
              opacity="0.8"
            >
              SCHATZ?
            </text>
          </g>
        )}
      </g>

      {userPos && (
        <g>
          <line
            x1={userPos.x}
            y1={userPos.y}
            x2={CAREUM_X}
            y2={CAREUM_Y}
            stroke="#003057"
            strokeDasharray="3 2"
            strokeWidth="1"
            opacity="0.55"
          />
          <circle cx={userPos.x} cy={userPos.y} r="6" fill="#457b9d" stroke="#b8d4ee" strokeWidth="1.5" opacity="0.8">
            {!reduceMotion ? <animate attributeName="r" values="6;8;6" dur="1.5s" repeatCount="indefinite" /> : null}
          </circle>
          <circle cx={userPos.x} cy={userPos.y} r="2.5" fill="#b8d4ee" />
          <text x={userPos.x + 8} y={userPos.y - 6} fill="#003057" fontSize="6" fontFamily="monospace" fontWeight="bold">
            DU
          </text>
        </g>
      )}

      <g transform="translate(10, 214)">
        <rect x="0" y="0" width="108" height="40" rx="3" fill="#b8d4ee" opacity="0.88" stroke="#003057" strokeWidth="0.8" />
        <text x="5" y="8" fill="#003057" fontSize="5" fontWeight="bold" fontFamily="monospace">LEGENDE</text>
        <circle cx="8" cy="16" r="2.6" fill="#e63946" stroke="#003057" strokeWidth="0.6" />
        <text x="14" y="18" fill="#003057" fontSize="4.7" fontFamily="monospace">Careum</text>
        <circle cx="8" cy="24" r="2.6" fill="#ffd166" stroke="#003057" strokeWidth="0.6" />
        <text x="14" y="26" fill="#003057" fontSize="4.7" fontFamily="monospace">Schatz / USZ Cafe</text>
        <circle cx="8" cy="32" r="2.6" fill="#457b9d" stroke="#003057" strokeWidth="0.6" />
        <text x="14" y="34" fill="#003057" fontSize="4.7" fontFamily="monospace">Du (GPS)</text>
      </g>

      <g transform="translate(175, 25)">
        <circle cx="0" cy="0" r="10" fill="none" stroke="#003057" strokeWidth="0.5" opacity="0.4" />
        <text x="-2" y="-12" fill="#003057" fontSize="5" opacity="0.5" fontFamily="monospace">N</text>
        <text x="-2" y="18" fill="#003057" fontSize="5" opacity="0.5" fontFamily="monospace">S</text>
        <text x="12" y="2" fill="#003057" fontSize="5" opacity="0.5" fontFamily="monospace">O</text>
        <text x="-14" y="2" fill="#003057" fontSize="5" opacity="0.5" fontFamily="monospace">W</text>
      </g>
    </svg>
  );
}

function bearingToCompass(bearing: number): string {
  const dirs = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(bearing / 45) % 8;
  return dirs[idx];
}
