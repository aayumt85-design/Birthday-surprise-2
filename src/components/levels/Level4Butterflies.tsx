import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BUTTERFLY_GOLDEN_SECRET,
  BUTTERFLY_MESSAGES,
} from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

interface FlyingButterfly {
  id: number;
  x: number; // %
  y: number; // %
  colorA: string;
  colorB: string;
  scale: number;
  golden?: boolean;
  caught?: boolean;
}

const WING_SETS = [
  ['#f4a7b9', '#d6688f'],
  ['#c8a6f7', '#8052c4'],
  ['#89d6d0', '#3f9694'],
  ['#f7b29c', '#d16852'],
  ['#ee9ccf', '#ad528c'],
  ['#9bc2f7', '#5273bd'],
];

const TARGET_CATCHES = 8;

function makeButterfly(id: number, golden = false): FlyingButterfly {
  const palette = golden
    ? ['#fff0a6', '#f5b841']
    : WING_SETS[id % WING_SETS.length];
  return {
    id,
    x: 12 + Math.random() * 76,
    y: 16 + Math.random() * 68,
    colorA: palette[0],
    colorB: palette[1],
    scale: golden ? 1.15 : 0.88 + Math.random() * 0.28,
    golden,
  };
}

export function Level4Butterflies({
  onNext,
  onUnlockBadge,
  onBurst,
}: LevelProps) {
  const nextIdRef = useRef(8);
  const [butterflies, setButterflies] = useState<FlyingButterfly[]>(() => [
    ...Array.from({ length: 6 }, (_, i) => makeButterfly(i + 1)),
    makeButterfly(7, true), // rare golden butterfly Easter egg
  ]);
  const [score, setScore] = useState(0);
  const [latestMessage, setLatestMessage] = useState<string>(
    'Tap any fluttering butterfly to uncover a hidden wish or compliment.'
  );
  const [isGoldenMsg, setIsGoldenMsg] = useState(false);

  // Gently glide butterflies to fresh coordinates across the garden arena
  useEffect(() => {
    const interval = window.setInterval(() => {
      setButterflies((prev) =>
        prev.map((b) =>
          b.caught
            ? b
            : {
                ...b,
                x: Math.min(88, Math.max(10, b.x + (Math.random() - 0.5) * 28)),
                y: Math.min(82, Math.max(14, b.y + (Math.random() - 0.5) * 26)),
              }
        )
      );
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  const handleCatch = useCallback(
    (b: FlyingButterfly, e: React.MouseEvent<HTMLButtonElement>) => {
      if (b.caught) return;
      const rect = e.currentTarget.getBoundingClientRect();
      soundEngine.playButterfly();
      onBurst(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        b.golden ? 'goldRing' : 'butterflies',
        b.golden ? 34 : 22
      );

      const newScore = score + 1;
      setScore(newScore);

      if (b.golden) {
        setLatestMessage(BUTTERFLY_GOLDEN_SECRET);
        setIsGoldenMsg(true);
        onUnlockBadge('easter-golden');
      } else {
        setLatestMessage(BUTTERFLY_MESSAGES[(newScore - 1) % BUTTERFLY_MESSAGES.length]);
        setIsGoldenMsg(false);
      }

      if (newScore >= TARGET_CATCHES) {
        onUnlockBadge('butterfly-whisperer');
      }

      setButterflies((prev) => prev.filter((item) => item.id !== b.id));
      // Respawn a replacement butterfly so play stays lively
      window.setTimeout(() => {
        const id = nextIdRef.current++;
        setButterflies((prev) => [...prev, makeButterfly(id, false)]);
      }, 650);
    },
    [onBurst, onUnlockBadge, score]
  );

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-5xl flex-col items-center px-5 py-8 sm:px-8 animate-level-enter">
      <div className="mb-5 text-center">
        <p className="mb-2 text-sm font-medium text-[#f5d393]">
          Chapter 4 · Butterfly Challenge
        </p>
        <h2
          className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          Catch the Fluttering Wishes
        </h2>
        <p className="mt-2 text-sm text-[#decde6]">
          Butterflies caught:{' '}
          <span className="font-semibold text-[#f5d393] tabular-nums">
            {score}
          </span>{' '}
          · Goal:{' '}
          <span className="tabular-nums">{TARGET_CATCHES}</span>
        </p>
      </div>

      {/* Latest unlocked whisper readout */}
      <div
        className={`mb-5 w-full max-w-2xl rounded-2xl border px-6 py-4 text-center text-sm sm:text-base transition-colors ${
          isGoldenMsg
            ? 'border-[#f5d393]/60 bg-[#3a2540]/85 text-[#fff2d2]'
            : 'border-[#f4a7b9]/25 bg-[#26143b]/75 text-[#f2e4f6]'
        }`}
      >
        {latestMessage}
      </div>

      {/* Interactive Butterfly Garden Arena */}
      <div className="glass-surface relative h-[360px] w-full overflow-hidden rounded-[2rem] sm:h-[430px]">
        {/* Soft moonbeam vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,211,147,0.12),transparent_60%)]"
        />

        {butterflies.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={(e) => handleCatch(b, e)}
            aria-label={b.golden ? 'Catch rare golden butterfly' : 'Catch butterfly'}
            className="absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5d393]"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transition: 'left 2.4s ease-in-out, top 2.4s ease-in-out',
            }}
          >
            <svg
              width={56 * b.scale}
              height={46 * b.scale}
              viewBox="0 0 64 52"
              fill="none"
              className={
                b.golden
                  ? 'drop-shadow-[0_0_16px_rgba(245,211,147,0.9)]'
                  : 'drop-shadow-[0_0_10px_rgba(244,167,185,0.45)]'
              }
            >
              {/* Left wing */}
              <g className="animate-wing-left">
                <path
                  d="M32 26 C20 6 2 8 6 24 C8 32 19 32 32 26 Z"
                  fill={b.colorA}
                />
                <path
                  d="M32 26 C22 31 12 42 18 46 C24 49 30 39 32 26 Z"
                  fill={b.colorB}
                />
              </g>
              {/* Right wing */}
              <g className="animate-wing-right">
                <path
                  d="M32 26 C44 6 62 8 58 24 C56 32 45 32 32 26 Z"
                  fill={b.colorA}
                />
                <path
                  d="M32 26 C42 31 52 42 46 46 C40 49 34 39 32 26 Z"
                  fill={b.colorB}
                />
              </g>
              {/* Body */}
              <ellipse cx="32" cy="27" rx="2.2" ry="10" fill="#2c1736" />
              <path
                d="M31 17 Q28 11 25 10 M33 17 Q36 11 39 10"
                stroke="#f5d393"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ))}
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
            {score >= TARGET_CATCHES ? 'Enter Balloon World' : 'Continue to Balloons'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
        {score < TARGET_CATCHES && (
          <p className="text-xs text-[#cbb8d4]">
            Catch {TARGET_CATCHES - score} more for the Wing Catcher badge (keep an eye out for the golden one!)
          </p>
        )}
      </div>
    </section>
  );
}
