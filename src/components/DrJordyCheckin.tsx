import { useEffect, useRef, useState } from 'react';
import { Plane } from 'lucide-react';
import { openAnleitung } from '@/data/anleitung';
import { courseInfo } from '@/data/courseInfo';

const SCAN_MS = 640;

interface DrJordyCheckinProps {
  stand: string;
  started: boolean;
  passengerName: string;
  onOpenRoute: () => void;
}

function standRemark(stand: string, started: boolean) {
  if (stand === 'Ende') return 'Angekommen';
  if (started) return 'Unterwegs';
  return 'Einsteigen';
}

function birdSeat(name: string): string {
  const n = name.trim() || 'P';
  const row = (n.charCodeAt(0) % 18) + 4;
  const letter = 'ABC'[n.length % 3];
  return `${row}${letter}`;
}

export function DrJordyCheckin({ stand, started, passengerName, onOpenRoute }: DrJordyCheckinProps) {
  const remark = standRemark(stand, started);
  const passenger = passengerName.trim() || 'PIP-Passagier';
  const seat = birdSeat(passenger);
  const flight = courseInfo.flight;
  const [scanning, setScanning] = useState(false);
  const scanTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scanTimer.current) window.clearTimeout(scanTimer.current);
    };
  }, []);

  const handleStart = () => {
    if (scanning) return;
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quiet) {
      onOpenRoute();
      return;
    }
    setScanning(true);
    scanTimer.current = window.setTimeout(() => {
      onOpenRoute();
    }, SCAN_MS);
  };

  return (
    <section className="jordy-checkin" aria-label="Check-in mit Dr. Jordy">
      <button type="button" className="jordy-pad" onClick={handleStart}>
        <span className="jordy-scene">
          <img
            src="/ui/gruppenbild-anmelden.png"
            alt="Anna, Jonas, Mira und Dr. Jordy mit Fahne am Schild Los geht's Flugroute"
            draggable={false}
            className="jordy-gruppe"
          />
          <span className="stand-board">
            <span className="stand-board-head">
              <Plane size={12} strokeWidth={2.4} aria-hidden />
              <span className="lcd-text">Abflüge</span>
            </span>
            <span className="stand-board-cols" aria-hidden>
              <span className="lcd-text">Ziel</span>
              <span className="lcd-text">Flug</span>
              <span className="lcd-text">Status</span>
            </span>
            <span className="stand-board-row">
              <span className="stand-board-dest">{stand}</span>
              <span className="lcd-text stand-board-code">PIP</span>
              <span className="lcd-text stand-board-remark">{remark}</span>
            </span>
            <span className="stand-board-meta">
              <span className="lcd-text">Gate {flight.gate}</span>
              <span className="stand-board-boarding">
                <span className="stand-board-led" aria-hidden />
                <span className="lcd-text">Boarding {flight.boarding}</span>
              </span>
            </span>
          </span>
          <span
            className={`boarding-pass${scanning ? ' is-scanning' : ''}`}
            aria-label={`Boardingkarte ${flight.carrierLegal} für ${passenger}`}
          >
            <span className="bp-main">
              <span className="bp-banner">
                <span className="bp-plane-mark" aria-hidden>
                  <Plane size={11} strokeWidth={2.6} />
                </span>
                <span className="bp-banner-title">Boarding Pass</span>
                <span className="bp-banner-carrier">{flight.carrierLegal}</span>
              </span>
              <span className="bp-route">
                <span className="bp-city">
                  <span className="bp-iata">CRM</span>
                  <span className="bp-city-name">{flight.from}</span>
                </span>
                <span className="bp-flightpath" aria-hidden>
                  <span className="bp-dash" />
                  <Plane size={12} strokeWidth={2.4} />
                  <span className="bp-dash" />
                </span>
                <span className="bp-city bp-city-end">
                  <span className="bp-iata">WIT</span>
                  <span className="bp-city-name">{flight.to}</span>
                </span>
              </span>
              <span className="bp-when">
                <span>{flight.boarding}</span>
                <span>{flight.boarding}</span>
              </span>
              <span className="bp-facts">
                <span className="bp-fact">
                  <span className="bp-lab">Passenger</span>
                  <span className="bp-val">{passenger}</span>
                </span>
                <span className="bp-fact">
                  <span className="bp-lab">Flight</span>
                  <span className="bp-val">{flight.code}</span>
                </span>
                <span className="bp-fact">
                  <span className="bp-lab">Seat</span>
                  <span className="bp-val">{seat}</span>
                </span>
                <span className="bp-fact">
                  <span className="bp-lab">Gate</span>
                  <span className="bp-val">{flight.gate}</span>
                </span>
              </span>
              <span className="bp-vcode" aria-hidden />
            </span>
            <span className="bp-perf" aria-hidden />
            <span className="bp-stub">
              <span className="bp-banner bp-banner-stub">
                <span className="bp-banner-title">Boarding Pass</span>
              </span>
              <span className="bp-route bp-route-stub">
                <span className="bp-iata">CRM</span>
                <Plane size={9} strokeWidth={2.4} aria-hidden />
                <span className="bp-iata">WIT</span>
              </span>
              <span className="bp-fact">
                <span className="bp-lab">Passenger</span>
                <span className="bp-val">{passenger}</span>
              </span>
              <span className="bp-fact">
                <span className="bp-lab">Flight / Seat</span>
                <span className="bp-val">{flight.code} · {seat}</span>
              </span>
              <span className="bp-fact">
                <span className="bp-lab">Gate</span>
                <span className="bp-val">{flight.gate}</span>
              </span>
              <span className="bp-hbar" aria-hidden>
                <span className="bp-scan" />
              </span>
            </span>
          </span>
        </span>
        <span className="lcd-text jordy-flug-cta">{started ? 'Dort weiter' : 'Losfliegen'}</span>
      </button>
      <button
        type="button"
        className="home-cta-btn jordy-guide"
        onClick={() => openAnleitung()}
      >
        Safety first · Anleitung
      </button>
    </section>
  );
}
