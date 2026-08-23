import { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Mic, MicOff, RotateCcw, Check, AlertCircle } from 'lucide-react';
import type {
  TrainingScenario,
  TrainingMessage,
  TrainingPhaseStatus,
} from '@/types';
import { evaluatePhase, feedbackForPhase, computeResult, resultGrade } from '@/lib/trainingEngine';

interface TrainingChatProps {
  scenario: TrainingScenario;
  onFinish: (totalScore: number, maxScore: number, phaseResults: TrainingPhaseStatus[]) => void;
  onExit: () => void;
}

type ChatState = 'intro' | 'chatting' | 'phase-feedback' | 'debrief';

export function TrainingChat({ scenario, onFinish, onExit }: TrainingChatProps) {
  const [messages, setMessages] = useState<TrainingMessage[]>([]);
  const [input, setInput] = useState('');
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseResults, setPhaseResults] = useState<TrainingPhaseStatus[]>([]);
  const [lastFeedback, setLastFeedback] = useState<{ status: TrainingPhaseStatus; text: string } | null>(null);
  const [chatState, setChatState] = useState<ChatState>('intro');
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hasApi = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    const secure = window.isSecureContext;
    setVoiceSupported(hasApi && secure);
    if (!secure) {
      // HTTP im WLAN: App läuft, Sprache auf iPhone oft nicht — Tippen bleibt
      setVoiceError(null);
    } else if (!hasApi) {
      setVoiceError('Spracherkennung hier nicht verfügbar — bitte tippen.');
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, lastFeedback, chatState]);

  const startScenario = useCallback(() => {
    const firstPhase = scenario.phases[0];
    setMessages([
      {
        id: 'intro-npc',
        role: 'npc',
        text: `Ich bin ${scenario.npcName}, ${scenario.npcRole}. ${firstPhase.npcLine}`,
      },
    ]);
    setChatState('chatting');
    setPhaseIndex(0);
    setPhaseResults([]);
    setLastFeedback(null);
  }, [scenario]);

  const handleSubmit = useCallback(
    (text: string) => {
      if (!text.trim() || chatState !== 'chatting') return;
      const userMsg: TrainingMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: text.trim(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');

      const phase = scenario.phases[phaseIndex];
      const result = evaluatePhase(text, phase);
      const feedback = feedbackForPhase(result.status, phase);

      setLastFeedback({ status: result.status, text: feedback });
      setChatState('phase-feedback');
      setPhaseResults((prev) => [...prev, result.status]);
    },
    [chatState, phaseIndex, scenario],
  );

  const advancePhase = useCallback(() => {
    const nextIndex = phaseIndex + 1;
    if (nextIndex < scenario.phases.length) {
      const nextPhase = scenario.phases[nextIndex];
      const npcMsg: TrainingMessage = {
        id: `npc-${Date.now()}`,
        role: 'npc',
        text: nextPhase.npcLine,
      };
      setMessages((prev) => [...prev, npcMsg]);
      setPhaseIndex(nextIndex);
      setLastFeedback(null);
      setChatState('chatting');
    } else {
      const finalResults = phaseResults;
      const result = computeResult(scenario, finalResults);
      setMessages((prev) => [
        ...prev,
        {
          id: 'debrief',
          role: 'system',
          text: scenario.debrief,
        },
      ]);
      setChatState('debrief');
      onFinish(result.totalScore, result.maxScore, finalResults);
    }
  }, [phaseIndex, scenario, phaseResults, onFinish]);

  const restart = useCallback(() => {
    setMessages([]);
    setPhaseIndex(0);
    setPhaseResults([]);
    setLastFeedback(null);
    setInput('');
    setChatState('intro');
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (listening) {
      stopListening();
      return;
    }

    if (!window.isSecureContext) {
      setVoiceError('Auf dem iPhone geht Sprache meist nur mit HTTPS. Tippen funktioniert immer.');
      return;
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setVoiceError('Spracherkennung nicht verfügbar — bitte tippen.');
      setVoiceSupported(false);
      return;
    }

    try {
      const rec = new SR();
      rec.lang = 'de-DE';
      // continuous oft problematisch auf iOS — Einzelsätze + interim
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      const base = input.trim();
      let finalText = '';

      rec.onresult = (event: SpeechRecognitionEvent) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText = `${finalText} ${piece}`.trim();
          } else {
            interim += piece;
          }
        }
        const spoken = [finalText, interim].filter(Boolean).join(' ').trim();
        setInput([base, spoken].filter(Boolean).join(' ').trim());
      };
      rec.onerror = (event: SpeechRecognitionErrorEvent) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceError('Mikrofon blockiert — in den Browser-Einstellungen erlauben oder tippen.');
        } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
          setVoiceError(`Sprache: ${event.error} — du kannst auch tippen.`);
        }
        setListening(false);
      };
      rec.onend = () => {
        setListening(false);
      };

      recognitionRef.current = rec;
      setVoiceError(null);
      setVoiceSupported(true);
      rec.start();
      setListening(true);
    } catch {
      setVoiceError('Spracherkennung konnte nicht starten — bitte tippen.');
      setListening(false);
    }
  }, [listening, stopListening, input]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  if (chatState === 'intro') {
    return (
      <div className="h-full min-h-0 overflow-y-auto lcd-scroll overscroll-contain p-3 space-y-3">
        <div className="rounded-lg border-2 border-gb-ink/40 bg-gb-lcdBgDark/20 p-4">
          <div className="lcd-text text-[15px] text-gb-ink mb-2">{scenario.title}</div>
          <p className="text-[15px] text-gb-ink/80 leading-snug">{scenario.description}</p>
          <div className="mt-3 pt-3 border-t-2 border-gb-ink/20">
            <p className="lcd-text text-[11px] text-gb-ink/70">Gesprächspartner</p>
            <p className="text-[15px] text-gb-ink mt-1">{scenario.npcName} · {scenario.npcRole}</p>
          </div>
        </div>
        <div className="rounded-md border-2 border-gb-ink/30 bg-gb-lcdBgDark/20 px-3 py-2">
          <p className="lcd-text text-[11px] text-gb-ink/70 mb-1">So funktioniert es</p>
          <ul className="text-[14px] text-gb-ink/80 space-y-1 leading-snug">
            <li>· {scenario.npcName} spricht zuerst.</li>
            <li>· Du antwortest im eigenen Worten (Text oder Sprache).</li>
            <li>· Pip gibt dir Feedback zu jeder Antwort.</li>
            <li>· {scenario.phases.length} Phasen · dann Auswertung.</li>
          </ul>
        </div>
        <button
          onClick={startScenario}
          className="w-full rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/30 px-3 py-2.5 active:translate-y-0.5 transition-transform"
        >
          <span className="lcd-text text-[14px] text-gb-ink">Training starten</span>
        </button>
      </div>
    );
  }

  if (chatState === 'debrief') {
    const result = computeResult(scenario, phaseResults);
    const grade = resultGrade(result);
    return (
      <div className="h-full min-h-0 overflow-y-auto lcd-scroll overscroll-contain p-3 space-y-3">
        <div className="rounded-lg border-2 border-gb-ink bg-gb-lcdBgDark/30 p-4 text-center">
          <div className="lcd-text text-[15px] text-gb-ink mb-2">Auswertung</div>
          <div className="lcd-text text-[20px] text-gb-ink my-3">
            {result.totalScore}/{result.maxScore}
          </div>
          <div className="lcd-text text-[13px] text-gb-ink/80">{grade}</div>
        </div>
        <div className="space-y-1">
          {phaseResults.map((status, i) => (
            <div key={i} className="flex items-center gap-2 rounded-md border-2 border-gb-ink/20 px-2 py-1.5">
              <PhaseDot status={status} />
              <span className="lcd-text text-[11px] text-gb-ink/70">Phase {i + 1}</span>
              <span className="text-[14px] text-gb-ink/80 ml-auto">
                {status === 'good' ? 'Stark' : status === 'okay' ? 'Okay' : 'Mager'}
              </span>
            </div>
          ))}
        </div>
        <div className="rounded-md border-2 border-gb-ink/40 bg-gb-lcdBgDark/20 px-3 py-2">
          <p className="lcd-text text-[11px] text-gb-ink/70 mb-1">Reflexion</p>
          <p className="text-[15px] text-gb-ink leading-snug">{scenario.debrief}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={restart}
            className="flex-1 rounded-md border-2 border-gb-ink/40 px-3 py-2 active:translate-y-0.5 transition-transform inline-flex items-center justify-center gap-1"
          >
            <RotateCcw size={12} className="text-gb-ink" />
            <span className="lcd-text text-[11px] text-gb-ink">Nochmal</span>
          </button>
          <button
            onClick={onExit}
            className="flex-1 rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/30 px-3 py-2 active:translate-y-0.5 transition-transform inline-flex items-center justify-center gap-1"
          >
            <Check size={12} className="text-gb-ink" />
            <span className="lcd-text text-[11px] text-gb-ink">Fertig</span>
          </button>
        </div>
      </div>
    );
  }

  const currentPhase = scenario.phases[phaseIndex];

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b-2 border-gb-ink/20 shrink-0">
        <div>
          <span className="lcd-text text-[13px] text-gb-ink">{scenario.npcName}</span>
          <span className="lcd-text text-[10px] text-gb-ink/60 ml-1">· {scenario.npcRole}</span>
        </div>
        <span className="lcd-text text-[11px] text-gb-ink/70">
          Phase {phaseIndex + 1}/{scenario.phases.length}
        </span>
      </div>
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden lcd-scroll p-3 space-y-2 overscroll-contain touch-pan-y"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            npcRole={scenario.npcRole}
            typewriter={msg.role === 'npc'}
            onTypeTick={() => {
              if (scrollRef.current) {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
              }
            }}
          />
        ))}
        {chatState === 'phase-feedback' && lastFeedback && (
          <div className="pt-2">
            <div
              className={`rounded-md border-2 px-3 py-2 ${
                lastFeedback.status === 'good'
                  ? 'border-gb-ink bg-gb-lcdBgDark/30'
                  : lastFeedback.status === 'okay'
                    ? 'border-gb-gold bg-gb-gold/10'
                    : 'border-gb-accent bg-gb-accent/10'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <PhaseDot status={lastFeedback.status} />
                <span className="lcd-text text-[11px] text-gb-ink/70">Pip feedback</span>
              </div>
              <p className="text-[14px] text-gb-ink leading-snug">{lastFeedback.text}</p>
            </div>
            {phaseIndex + 1 < scenario.phases.length && (
              <div className="mt-2 rounded-md border-2 border-gb-ink/20 bg-gb-lcdBgDark/10 px-3 py-2">
                <p className="lcd-text text-[10px] text-gb-ink/60">Tipp für nächste Phase</p>
                <p className="text-[14px] text-gb-ink/70 mt-0.5">{scenario.phases[phaseIndex + 1].hint}</p>
              </div>
            )}
            <button
              onClick={advancePhase}
              className="mt-2 w-full rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/30 px-3 py-2 active:translate-y-0.5 transition-transform"
            >
              <span className="lcd-text text-[13px] text-gb-ink">
                {phaseIndex + 1 < scenario.phases.length ? 'Weiter' : 'Zur Auswertung'}
              </span>
            </button>
          </div>
        )}
      </div>
      {chatState === 'chatting' && (
        <div className="px-3 py-1.5 border-t-2 border-gb-ink/10 shrink-0">
          <p className="lcd-text text-[10px] text-gb-ink/50">
            Tipp: {currentPhase.hint}
          </p>
        </div>
      )}
      {voiceError && (
        <div className="px-3 py-1 shrink-0">
          <p className="lcd-text text-[10px] text-gb-accent inline-flex items-center gap-1">
            <AlertCircle size={10} /> {voiceError}
          </p>
        </div>
      )}
      <div className="p-2 border-t-2 border-gb-ink/20 shrink-0 space-y-2">
        <div className="flex gap-2">
          <span className="lcd-text text-[9px] text-gb-ink/50 px-1">Tippen</span>
          <span className="lcd-text text-[9px] text-gb-ink/50 px-1">oder Sprache</span>
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              if (listening) stopListening();
              handleSubmit(input);
            }
          }}
          disabled={chatState !== 'chatting'}
          rows={2}
          placeholder={listening ? 'Ich höre zu…' : 'Antwort tippen oder Mikrofon tippen…'}
          className="w-full min-w-0 rounded-md border-2 border-gb-ink/40 bg-gb-lcdBgDark/10 px-3 py-2 text-[15px] text-gb-ink placeholder:text-gb-ink/40 focus:outline-none focus:border-gb-ink disabled:opacity-50 resize-none"
        />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleListening}
            disabled={chatState !== 'chatting'}
            className={`flex-1 h-10 rounded-md border-2 inline-flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 ${
              listening
                ? 'border-gb-accent bg-gb-accent/25'
                : 'border-gb-ink/40 bg-gb-lcdBgDark/10'
            } disabled:opacity-50`}
            aria-label={listening ? 'Aufnahme stoppen' : 'Spracheingabe starten'}
          >
            {listening ? (
              <MicOff size={16} className="text-gb-accent" />
            ) : (
              <Mic size={16} className="text-gb-ink" />
            )}
            <span className="lcd-text text-[11px] text-gb-ink">
              {listening ? 'Stop' : 'Sprechen'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (listening) stopListening();
              handleSubmit(input);
            }}
            disabled={chatState !== 'chatting' || !input.trim()}
            className="flex-1 h-10 rounded-md border-2 border-gb-ink bg-gb-lcdBgDark/30 inline-flex items-center justify-center gap-2 active:translate-y-0.5 transition-transform disabled:opacity-50"
            aria-label="Senden"
          >
            <Send size={16} className="text-gb-ink" />
            <span className="lcd-text text-[11px] text-gb-ink">Senden</span>
          </button>
        </div>
        {!voiceSupported && (
          <p className="lcd-text text-[9px] text-gb-ink/40 px-0.5">
            Hinweis: Sprache braucht oft Safari/Chrome + Mikrofon-Erlaubnis.
          </p>
        )}
      </div>
    </div>
  );
}

function TypewriterText({
  text,
  msPerChar = 28,
  onTick,
}: {
  text: string;
  msPerChar?: number;
  onTick?: () => void;
}) {
  const [shown, setShown] = useState(0);
  const tickRef = useRef(onTick);
  tickRef.current = onTick;

  useEffect(() => {
    setShown(0);
    if (!text) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      tickRef.current?.();
      if (i >= text.length) window.clearInterval(id);
    }, msPerChar);
    return () => window.clearInterval(id);
  }, [text, msPerChar]);

  const done = shown >= text.length;
  return (
    <p className="text-[15px] leading-snug whitespace-pre-wrap">
      {text.slice(0, shown)}
      {!done && (
        <img
          src="/ui/pips/pip-walk.gif"
          alt=""
          aria-hidden
          draggable={false}
          className="type-pip"
        />
      )}
    </p>
  );
}

function MessageBubble({
  message,
  npcRole,
  typewriter = false,
  onTypeTick,
}: {
  message: TrainingMessage;
  npcRole?: string;
  typewriter?: boolean;
  onTypeTick?: () => void;
}) {
  if (message.role === 'system') {
    return (
      <div className="rounded-md border-2 border-gb-ink/40 bg-gb-lcdBgDark/20 px-3 py-2">
        <p className="lcd-text text-[10px] text-gb-ink/60 mb-1">Reflexion</p>
        <p className="text-[14px] text-gb-ink leading-snug">{message.text}</p>
      </div>
    );
  }

  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-md border-2 px-3 py-2 ${
          isUser
            ? 'border-gb-ink bg-gb-ink text-gb-lcdBg'
            : 'border-gb-ink/40 bg-gb-lcdBgDark/20 text-gb-ink'
        }`}
      >
        {!isUser && npcRole && (
          <p className="lcd-text text-[9px] text-gb-ink/50 mb-1">{npcRole}</p>
        )}
        {typewriter && !isUser ? (
          <TypewriterText text={message.text} onTick={onTypeTick} />
        ) : (
          <p className="text-[15px] leading-snug">{message.text}</p>
        )}
      </div>
    </div>
  );
}

function PhaseDot({ status }: { status: TrainingPhaseStatus }) {
  const color =
    status === 'good'
      ? 'bg-gb-ink'
      : status === 'okay'
        ? 'bg-gb-gold'
        : 'bg-gb-accent';
  return <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${color}`} />;
}
