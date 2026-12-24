import { useState } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { BIRTHDAY_PERSON } from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

const FLOAT_BALLOONS = [
  { left: '6%', top: '62%', color: '#f4a7b9', delay: '0s', size: 44 },
  { left: '14%', top: '26%', color: '#c8a6f7', delay: '1.2s', size: 36 },
  { left: '84%', top: '24%', color: '#f5d393', delay: '0.6s', size: 40 },
  { left: '90%', top: '60%', color: '#ee9ccf', delay: '1.8s', size: 46 },
];

const FLOAT_HEARTS = [
  { left: '18%', top: '76%', delay: '0.3s', size: 18 },
  { left: '26%', top: '18%', delay: '1.4s', size: 14 },
  { left: '74%', top: '16%', delay: '0.8s', size: 16 },
  { left: '80%', top: '74%', delay: '2.1s', size: 20 },
  { left: '50%', top: '86%', delay: '1.1s', size: 14 },
];

export function Level1Welcome({ onNext, onUnlockBadge, onBurst }: LevelProps) {
  const [moonClicks, setMoonClicks] = useState(0);
  const [secretFound, setSecretFound] = useState(false);

  const handleMoonTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nextCount = moonClicks + 1;
    setMoonClicks(nextCount);
    soundEngine.playSparkle();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'stars', 14);
    if (nextCount >= 3 && !secretFound) {
      setSecretFound(true);
      onUnlockBadge('easter-moon');
      onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'hearts', 28);
    }
  };

  const handleStart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    soundEngine.playDoorOpen();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'confetti', 40);
    onNext();
  };

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] w-full flex-col items-center justify-center px-6 py-12 text-center animate-level-enter">
      {/* Subtle floating decorative balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOAT_BALLOONS.map((b, idx) => (
          <div
            key={idx}
            className="absolute hidden sm:block animate-float-alt opacity-75"
            style={{
              left: b.left,
              top: b.top,
              animationDelay: b.delay,
            }}
          >
            <svg width={b.size} height={b.size * 1.45} viewBox="0 0 44 64" fill="none">
              <defs>
                <radialGradient id={`wl-bal-${idx}`} cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fff7ed" stopOpacity="0.85" />
                  <stop offset="55%" stopColor={b.color} />
                  <stop offset="100%" stopColor="#3c1b42" stopOpacity="0.85" />
                </radialGradient>
              </defs>
              <path
                d="M22 44 C22 50 18 56 22 63"
                stroke="rgba(245,211,147,0.45)"
                strokeWidth="1.2"
              />
              <ellipse cx="22" cy="22" rx="17" ry="20" fill={`url(#wl-bal-${idx})`} />
              <polygon points="19,42 25,42 22,45" fill={b.color} />
            </svg>
          </div>
        ))}

        {FLOAT_HEARTS.map((h, idx) => (
          <Heart
            key={idx}
            className="absolute animate-float text-[#f4a7b9]/45"
            style={{
              left: h.left,
              top: h.top,
              width: h.size,
              height: h.size,
              animationDelay: h.delay,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      {/* Main focal welcome stage */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        {/* Interactive crescent-star crest (hidden Easter egg: click 3x) */}
        <button
          type="button"
          onClick={handleMoonTap}
          title="Tap gently"
          className="group mb-7 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#f5d393]/35 bg-[#2a1642]/65 text-[#f5d393] shadow-[0_0_32px_rgba(245,211,147,0.28)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#f5d393]"
        >
          <Sparkles className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" />
        </button>

        <p className="mb-3 text-sm font-medium tracking-wide text-[#f5d393]">
          Sweet {BIRTHDAY_PERSON.age} Celebration · Crafted with love by {BIRTHDAY_PERSON.createdBy}
        </p>

        <h1
          className="font-display text-glow-gold text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          Welcome,{' '}
          <span className="italic text-[#f4a7b9]">{BIRTHDAY_PERSON.name}</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#e9dced] sm:text-lg">
          Step inside an enchanted twilight adventure made solely to celebrate your
          16th birthday. Behind every door, floating gift, butterfly, and glowing star
          awaits a wish created just for you.
        </p>

        {secretFound && (
          <div className="mt-5 max-w-md rounded-2xl border border-[#f5d393]/35 bg-[#2d1744]/80 px-5 py-3 text-sm text-[#fdebd2] animate-card-pop">
            Secret note unlocked: May your curiosity always lead you to hidden magic,{' '}
            {BIRTHDAY_PERSON.firstName}.
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleStart}
            className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-8 py-3.5 text-base font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>Start the Surprise</span>
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
          <p className="text-xs text-[#cbb8d4]">
            9 interactive chapters · Best enjoyed with sound on
          </p>
        </div>
      </div>
    </section>
  );
}
