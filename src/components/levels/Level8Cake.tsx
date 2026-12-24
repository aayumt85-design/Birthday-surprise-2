import { useState } from 'react';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { BIRTHDAY_PERSON } from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

// 16 candle positions arranged symmetrically across the two-tier Sweet 16 cake
const CANDLE_POSITIONS = [
  // Top tier: 7 candles
  { id: 1, x: 118, y: 112 },
  { id: 2, x: 145, y: 108 },
  { id: 3, x: 172, y: 105 },
  { id: 4, x: 200, y: 104 },
  { id: 5, x: 228, y: 105 },
  { id: 6, x: 255, y: 108 },
  { id: 7, x: 282, y: 112 },
  // Bottom tier rim: 9 candles
  { id: 8, x: 68, y: 186 },
  { id: 9, x: 101, y: 189 },
  { id: 10, x: 134, y: 192 },
  { id: 11, x: 167, y: 194 },
  { id: 12, x: 200, y: 195 },
  { id: 13, x: 233, y: 194 },
  { id: 14, x: 266, y: 192 },
  { id: 15, x: 299, y: 189 },
  { id: 16, x: 332, y: 186 },
];

const CANDLE_COLORS = ['#f4a7b9', '#f5d393', '#c8a6f7', '#ffd6e0'];

export function Level8Cake({
  onNext,
  onUnlockBadge,
  onBurst,
  onFireworks,
}: LevelProps) {
  const [litIds, setLitIds] = useState<number[]>([]);
  const [celebrated, setCelebrated] = useState(false);

  const triggerCelebration = () => {
    setCelebrated(true);
    onUnlockBadge('cake-master');
    soundEngine.playFanfare();
    onFireworks(7);
    onBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 'confetti', 60);
    window.setTimeout(() => {
      onBurst(window.innerWidth * 0.35, window.innerHeight * 0.38, 'sparkles', 38);
      onBurst(window.innerWidth * 0.65, window.innerHeight * 0.38, 'hearts', 32);
    }, 350);
  };

  const handleLightCandle = (id: number, e: React.MouseEvent<SVGGElement>) => {
    if (litIds.includes(id)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const next = [...litIds, id];
    setLitIds(next);
    soundEngine.playCandleLight(next.length);
    onBurst(rect.left + rect.width / 2, rect.top, 'sparkles', 14);

    if (next.length === CANDLE_POSITIONS.length && !celebrated) {
      triggerCelebration();
    }
  };

  const handleLightAll = () => {
    const allIds = CANDLE_POSITIONS.map((c) => c.id);
    setLitIds(allIds);
    if (!celebrated) {
      triggerCelebration();
    }
  };

  const allLit = litIds.length === CANDLE_POSITIONS.length;

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-4xl flex-col items-center justify-center px-5 py-8 text-center animate-level-enter">
      <p className="mb-2 text-sm font-medium text-[#f5d393]">
        Chapter 8 · Birthday Cake
      </p>
      <h2
        className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
        style={{ textWrap: 'balance' }}
      >
        {allLit
          ? `Make a Wish, ${BIRTHDAY_PERSON.firstName}!`
          : 'Light All 16 Sweet Candles'}
      </h2>
      <p className="mt-2.5 max-w-lg text-sm text-[#decde6] sm:text-base">
        {allLit
          ? 'Every candle is glowing just for you—close your eyes and make your favorite Sweet 16 wish.'
          : `Tap every unlit candle to spark its flame · ${litIds.length} / 16 lit`}
      </p>

      {/* Cake Stage with ambient golden celebration aura */}
      <div className="relative mt-6 flex w-full max-w-[460px] flex-col items-center">
        {allLit && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(245,211,147,0.38)_0%,rgba(244,167,185,0.18)_45%,transparent_72%)] animate-pulse-aura"
          />
        )}

        <svg
          viewBox="0 0 400 320"
          className="w-full drop-shadow-[0_28px_45px_rgba(8,3,18,0.7)]"
          role="img"
          aria-label="Sweet 16 two-tier birthday cake with 16 interactive candles"
        >
          <defs>
            <linearGradient id="plate-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9c7c48" />
              <stop offset="50%" stopColor="#f5d393" />
              <stop offset="100%" stopColor="#9c7c48" />
            </linearGradient>
            <linearGradient id="tier-bottom" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8a3d61" />
              <stop offset="50%" stopColor="#d97598" />
              <stop offset="100%" stopColor="#7a3254" />
            </linearGradient>
            <linearGradient id="tier-top" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9e4d7a" />
              <stop offset="50%" stopColor="#f2a6bd" />
              <stop offset="100%" stopColor="#8d416a" />
            </linearGradient>
            <radialGradient id="flame-glow" cx="50%" cy="60%" r="60%">
              <stop offset="0%" stopColor="#fff9d6" />
              <stop offset="45%" stopColor="#ffd06b" />
              <stop offset="100%" stopColor="#ff7847" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Pedestal plate */}
          <ellipse cx="200" cy="276" rx="165" ry="22" fill="url(#plate-grad)" />
          <ellipse cx="200" cy="272" rx="152" ry="16" fill="#2e183f" />

          {/* Bottom tier */}
          <rect x="52" y="188" width="296" height="82" rx="18" fill="url(#tier-bottom)" />
          <ellipse cx="200" cy="188" rx="148" ry="22" fill="#fcebe6" />
          {/* Bottom icing drips */}
          <path
            d="M52 192 Q72 222 92 198 Q112 226 132 200 Q155 230 178 202 Q200 232 222 202 Q245 228 268 200 Q290 226 310 198 Q330 220 348 192 L348 184 L52 184 Z"
            fill="#fcebe6"
          />

          {/* Top tier */}
          <rect x="102" y="114" width="196" height="72" rx="16" fill="url(#tier-top)" />
          <ellipse cx="200" cy="114" rx="98" ry="18" fill="#fff5ef" />
          {/* Top icing drips */}
          <path
            d="M102 118 Q118 144 134 122 Q152 146 168 124 Q184 148 200 124 Q216 148 232 124 Q248 146 266 122 Q282 142 298 118 L298 110 L102 110 Z"
            fill="#fff5ef"
          />

          {/* Sweet 16 plaque on bottom tier */}
          <rect
            x="162"
            y="224"
            width="76"
            height="30"
            rx="15"
            fill="#271333"
            stroke="#f5d393"
            strokeWidth="1.5"
          />
          <text
            x="200"
            y="245"
            textAnchor="middle"
            fill="#f5d393"
            fontSize="16"
            fontWeight="700"
            fontFamily="Playfair Display, Georgia, serif"
          >
            Sweet 16
          </text>

          {/* 16 Interactive Candles */}
          {CANDLE_POSITIONS.map((c, idx) => {
            const isLit = litIds.includes(c.id);
            const color = CANDLE_COLORS[idx % CANDLE_COLORS.length];
            return (
              <g
                key={c.id}
                onClick={(e) => handleLightCandle(c.id, e)}
                className="cursor-pointer"
                role="button"
                aria-label={isLit ? `Candle ${c.id} lit` : `Light candle ${c.id}`}
              >
                {/* Invisible generous hit target */}
                <rect
                  x={c.x - 15}
                  y={c.y - 52}
                  width="30"
                  height="60"
                  fill="transparent"
                />
                {/* Candle stick */}
                <rect
                  x={c.x - 4.5}
                  y={c.y - 32}
                  width="9"
                  height="32"
                  rx="3"
                  fill={color}
                />
                {/* Subtle wick */}
                <line
                  x1={c.x}
                  y1={c.y - 32}
                  x2={c.x}
                  y2={c.y - 38}
                  stroke="#3a2033"
                  strokeWidth="1.8"
                />
                {/* Flame when lit */}
                {isLit && (
                  <g>
                    <circle
                      cx={c.x}
                      cy={c.y - 45}
                      r="17"
                      fill="url(#flame-glow)"
                      opacity="0.72"
                    />
                    <g
                      style={{
                        transformOrigin: `${c.x}px ${c.y - 37}px`,
                      }}
                    >
                      <path
                        d={`M${c.x} ${c.y - 56} C${c.x + 7} ${c.y - 45} ${c.x + 5} ${c.y - 37} ${c.x} ${c.y - 36} C${c.x - 5} ${c.y - 37} ${c.x - 7} ${c.y - 45} ${c.x} ${c.y - 56} Z`}
                        fill="#ffb647"
                      />
                      <ellipse
                        cx={c.x}
                        cy={c.y - 42}
                        rx="2.3"
                        ry="4.5"
                        fill="#fffbe0"
                      />
                    </g>
                  </g>
                )}
                {/* Soft unlit indicator shimmer */}
                {!isLit && (
                  <circle
                    cx={c.x}
                    cy={c.y - 40}
                    r="3.2"
                    fill="rgba(245,211,147,0.45)"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {!allLit && (
          <button
            type="button"
            onClick={handleLightAll}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f5d393]/40 bg-[#2a1640]/80 px-5 py-2.5 text-sm font-medium text-[#f5d393] transition hover:bg-[#3a1f56] cursor-pointer"
          >
            <Flame className="h-4 w-4" />
            <span>Light Remaining Candles</span>
          </button>
        )}

        {allLit && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNext();
            }}
            className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Open Your Secret Letter</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}
