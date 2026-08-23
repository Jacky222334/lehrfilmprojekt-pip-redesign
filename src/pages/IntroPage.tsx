import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  ClipboardList,
  Feather,
  GraduationCap,
  Gamepad2,
  Headphones,
  ScrollText,
  NotebookPen,
  Star,
  Users,
} from 'lucide-react';
import { GameBoyShell } from '@/components/GameBoyShell';
import { DrJordyCheckin } from '@/components/DrJordyCheckin';
import { LoginForm, LOGIN_FORM_ID } from '@/components/LoginForm';
import { loadProgress } from '@/lib/progress';
import { nestCounts } from '@/lib/nest';
import { CST_START_ID, cstNodes } from '@/data/cstNodes';
import { openCourseInfo } from '@/data/courseInfo';
import { useSession } from '@/hooks/useSession';
import { useJourney } from '@/hooks/useJourney';
import { HomeOwl } from '@/components/HomeOwl';

const QUICK = [
  { id: 'role', label: 'Rollenspiele', to: '/agent', Icon: Users, tone: 'gold' },
  { id: 'quiz', label: 'Quiz', to: '/quiz', Icon: GraduationCap, tone: 'blue' },
  { id: 'ohren', label: '4-Ohren-Spiel', to: '/ohren', Icon: Gamepad2, tone: 'pink' },
  { id: 'podcast', label: 'Podcast', to: '/podcast', Icon: Headphones, tone: 'blue' },
  { id: 'fav', label: 'Wissensnest', to: '/nest', Icon: Feather, tone: 'pink' },
  { id: 'manga', label: 'Urkunde', to: '/manga', Icon: ScrollText, tone: 'gold' },
  { id: 'kurs', label: 'Kurs', action: 'course' as const, Icon: ClipboardList, tone: 'blue' },
] as const;

const TRAILER = '/audio/intro-trailer.mp3?v=vogelfaenger';
const TRAILER_SEEN = 'pip-intro-trailer-seen';

export function IntroPage() {
  const navigate = useNavigate();
  const session = useSession();
  const journey = useJourney();
  const trailerRef = useRef<HTMLAudioElement | null>(null);
  const [intro, setIntro] = useState<'ready' | 'playing' | 'done'>(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem(TRAILER_SEEN)) {
      return 'done';
    }
    return 'ready';
  });

  const finishIntro = useCallback(() => {
    const audio = trailerRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    sessionStorage.setItem(TRAILER_SEEN, '1');
    setIntro('done');
  }, []);

  const startIntro = useCallback(() => {
    setIntro('playing');
    const audio = trailerRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => {
      /* Browser blockiert Autoplay — Nutzer kann überspringen. */
    });
  }, []);

  useEffect(() => {
    const audio = new Audio(TRAILER);
    audio.preload = 'auto';
    trailerRef.current = audio;
    const onEnded = () => finishIntro();
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.pause();
      audio.src = '';
      audio.removeEventListener('ended', onEnded);
      trailerRef.current = null;
    };
  }, [finishIntro]);

  const stats = useMemo(() => {
    const state = loadProgress();
    const lessons = state.completedModules.length;
    const badges = state.quizScore ? 1 : 0;
    const notes = nestCounts().total;
    const total = Math.round((Math.min(lessons, 20) / 20) * 100);
    return { lessons, badges, notes, total };
  }, []);

  const resume = useMemo(() => {
    const nodeId = cstNodes[journey.currentNodeId] ? journey.currentNodeId : CST_START_ID;
    const node = cstNodes[nodeId];
    const started = journey.visitedNodeIds.length > 1 || nodeId !== CST_START_ID;
    return {
      label: node.videoLabel,
      started,
      atStart: nodeId === CST_START_ID && !started,
    };
  }, [journey]);

  const onA = () => {
    if (intro === 'ready') startIntro();
    else if (intro === 'playing') finishIntro();
    else if (!session) {
      const form = document.getElementById(LOGIN_FORM_ID) as HTMLFormElement | null;
      if (!form) return;
      if (form.checkValidity()) form.requestSubmit();
      else form.reportValidity();
    } else {
      navigate('/film');
    }
  };

  return (
    <GameBoyShell
      onA={onA}
      showPips={false}
      showTrio={false}
    >
      {intro !== 'done' ? (
        <div className="home-scroll home-intro">
          <p className="home-intro-line">Professor Eule begrüsst euch herzlich.</p>
          <figure className="home-hero home-hero--scene">
            <img
              src="/ui/eule-pips-start.gif"
              alt="Professor Eule begrüsst Anna, Jonas und Mira im USZ"
              draggable={false}
            />
          </figure>
          {intro === 'ready' ? (
            <button type="button" className="home-cta-btn" onClick={startIntro}>
              Intro starten
            </button>
          ) : (
            <p className="home-intro-playing">Klaviertrio läuft…</p>
          )}
          <button type="button" className="home-link" onClick={finishIntro}>
            Intro überspringen
          </button>
        </div>
      ) : !session ? (
        <LoginForm onLoggedIn={() => undefined} />
      ) : (
      <div className="home-scroll">
        <header className="home-head">
          <div>
            <h1 className="home-greeting">Willkommen, {session.displayName}!</h1>
            <p>Professor Eule und die Pips begleiten dich durch den Fall Frau Wittwer.</p>
          </div>
        </header>

        <section className="home-takeoff-call home-block">
          <div className="home-takeoff-owl-wrap">
            <HomeOwl
              pose="gif"
              alt="Professor Eule fordert die PIPS zum Start auf"
              className="home-takeoff-owl"
            />
          </div>
          <p className="home-takeoff-line">
            Bereit? Beginne mit dem Videofall oder wähle unten eine Lernstation.
          </p>
          <button
            type="button"
            className="home-cta-btn home-takeoff-btn"
            onClick={() => navigate('/film')}
          >
            Videofall starten
          </button>
        </section>

        <DrJordyCheckin
          stand={resume.atStart ? 'Start · Fall Wittwer' : resume.label}
          started={resume.started}
          passengerName={session.displayName}
          onOpenRoute={() => navigate('/film')}
        />

        <section className="home-block">
          <h2>Dein Lernfortschritt</h2>
          <div className="home-stats">
            <div className="home-stat">
              <Check size={14} className="home-stat-ico" />
              <img src="/ui/stat-lektion.png" alt="" draggable={false} className="home-stat-pip" />
              <b>{stats.lessons}</b>
              <span>Lektionen erledigt</span>
            </div>
            <div className="home-stat">
              <Star size={14} className="home-stat-ico home-stat-ico--gold" />
              <img src="/ui/stat-abzeichen.png" alt="" draggable={false} className="home-stat-pip" />
              <b>{stats.badges}</b>
              <span>Abzeichen erhalten</span>
            </div>
            <div className="home-stat">
              <NotebookPen size={14} className="home-stat-ico" />
              <img src="/ui/stat-federn.png" alt="" draggable={false} className="home-stat-pip" />
              <b>{stats.notes}</b>
              <span>Federn im Nest</span>
            </div>
            <div className="home-stat">
              <span className="home-stat-pct">{stats.total}%</span>
              <img src="/ui/stat-fortschritt.png" alt="" draggable={false} className="home-stat-pip" />
              <span>Gesamtfortschritt</span>
            </div>
          </div>
        </section>

        <section className="home-block">
          <h2>Schnellzugriff</h2>
          <div className="home-quick">
            {QUICK.map((item) => {
              const Icon = item.Icon;
              const go = () => {
                if ('action' in item && item.action === 'course') openCourseInfo();
                else if ('to' in item) navigate(item.to);
              };
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`home-quick-btn home-quick-btn--${item.tone}`}
                  onClick={go}
                >
                  <Icon size={18} strokeWidth={2.1} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
      )}
    </GameBoyShell>
  );
}
