import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BALLOON_COMPLIMENTS,
  BALLOON_PALETTES,
} from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

interface SkyBalloon {
  id: number;
  left: number; // %
  top: number; // %
  paletteIdx: number;
  compliment: string;
  size: number;
  delay: number;
  popped?: boolean;
}

const TARGET_POPS = 8;

function createBalloon(id: number, slot?: number): SkyBalloon {
  const columns = [11, 25, 39, 53, 67, 81, 18, 32, 46, 60, 74, 88];
  const rows = [24, 56, 30, 62, 22, 54, 68, 28, 60, 26, 66, 32];
  const idx = slot !== undefined ? slot % columns.length : id % columns.length;
  return {
    id,
    left: columns[idx] + (Math.random() - 0.5) * 5,
    top: rows[idx] + (Math.random() - 0.5) * 8,
    paletteIdx: id % BALLOON_PALETTES.length,
    compliment: BALLOON_COMPLIMENTS[id % BALLOON_COMPLIMENTS.length],
    size: 56 + (id % 3) * 10,
    delay: (id % 5) * 0.45,
  };
}

export function Level5Balloons({ onNext, onUnlockBadge, onBurst }: LevelProps) {
  const idCounterRef = useRef(12);
  const [balloons, setBalloons] = useState<SkyBalloon[]>(() =>
    Array.from({ length: 12 }, (_, i) => createBalloon(i, i))
  );
  const [poppedCount, setPoppedCount] = useState(0);
  const [revealed, setRevealed] = useState<string[]>([]);

  const handlePop = (b: SkyBalloon, e: React.MouseEvent<HTMLButtonElement>) => {
    if (b.popped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    soundEngine.playPop();
    onBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      'confetti',
      24
    );

    const nextCount = poppedCount + 1;
    setPoppedCount(nextCount);
    setRevealed((prev) => [b.compliment, ...prev.filter((c) => c !== b.compliment)].slice(0, 6));

    if (nextCount >= TARGET_POPS) {
      onUnlockBadge('sky-popper');
    }

    // Pop then regenerate a new colorful balloon in its slot
    setBalloons((prev) =>
      prev.map((item) => (item.id === b.id ? { ...item, popped: true } : item))
    );
    window.setTimeout(() => {
      const nextId = idCounterRef.current++;
      setBalloons((prev) =>
        prev.map((item) =>
          item.id === b.id ? createBalloon(nextId, b.id % 12) : item
        )
      );
    }, 900);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-5xl flex-col items-center px-5 py-8 sm:px-8 animate-level-enter">
      <div className="mb-5 text-center">
        <p className="mb-2 text-sm font-medium text-[#f5d393]">
          Chapter 5 · Balloon World
        </p>
        <h2
          className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          Pop the Balloons of Joy
        </h2>
        <p className="mt-2 text-sm text-[#decde6]">
          Balloons popped:{' '}
          <span className="font-semibold text-[#f5d393] tabular-nums">
            {poppedCount}
          </span>{' '}
          · Goal: <span className="tabular-nums">{TARGET_POPS}</span>
        </p>
      </div>

      {/* Interactive Sky Stage */}
      <div className="glass-surface relative h-[380px] w-full overflow-hidden rounded-[2rem] sm:h-[430px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(200,166,247,0.18),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(244,167,185,0.18),transparent_55%)]"
        />

        {balloons.map((b) => {
          const palette = BALLOON_PALETTES[b.paletteIdx];
          return (
            <button
              key={b.id}
              type="button"
              onClick={(e) => handlePop(b, e)}
              aria-label={`Pop balloon for compliment`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#f5d393] ${
                b.popped
                  ? 'scale-150 opacity-0 pointer-events-none'
                  : 'hover:scale-110 opacity-100'
              }`}
              style={{
                left: `${b.left}%`,
                top: `${b.top}%`,
              }}
            >
              <div
                className="animate-float-alt"
                style={{ animationDelay: `${b.delay}s` }}
              >
                <svg
                  width={b.size}
                  height={b.size * 1.48}
                  viewBox="0 0 60 90"
                  fill="none"
                >
                  <defs>
                    <radialGradient
                      id={`sky-bal-${b.id}`}
                      cx="34%"
                      cy="28%"
                      r="70%"
                    >
                      <stop offset="0%" stopColor={palette.highlight} />
                      <stop offset="52%" stopColor={palette.body} />
                      <stop offset="100%" stopColor={palette.shadow} />
                    </radialGradient>
                  </defs>
                  <path
                    d="M30 59 C26 70 35 76 29 88"
                    stroke="rgba(255,243,224,0.45)"
                    strokeWidth="1.4"
                  />
                  <ellipse
                    cx="30"
                    cy="30"
                    rx="23"
                    ry="27"
                    fill={`url(#sky-bal-${b.id})`}
                  />
                  <ellipse
                    cx="22"
                    cy="20"
                    rx="5"
                    ry="8"
                    transform="rotate(-24 22 20)"
                    fill="rgba(255,255,255,0.42)"
                  />
                  <polygon points="26,56 34,56 30,61" fill={palette.shadow} />
                </svg>
              </div>
            </button>
          );
        })}
      </div>

      {/* Revealed compliments strip (clean unboxed typographic display) */}
      <div className="mt-6 flex min-h-14 w-full max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
        {revealed.length === 0 ? (
          <p className="text-sm text-[#cbb8d4]">
            Every balloon hides an uplifting reminder just for you.
          </p>
        ) : (
          revealed.map((text, idx) => (
            <span
              key={text}
              className={`animate-card-pop text-sm sm:text-base ${
                idx === 0
                  ? 'font-display text-lg font-semibold text-[#f5d393] sm:text-xl'
                  : 'text-[#e3d2eb]'
              }`}
            >
              {text}
              {idx < revealed.length - 1 && (
                <span className="ml-4 text-[#f4a7b9]/50" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))
        )}
      </div>

      <div className="mt-7 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNext();
          }}
          className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
        >
          <span>
            {poppedCount >= TARGET_POPS ? 'Enter Star Collection' : 'Continue to Stars'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
