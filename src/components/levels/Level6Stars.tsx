import { useMemo, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { STAR_WISHES, type StarWish } from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

export function Level6Stars({ onNext, onUnlockBadge, onBurst }: LevelProps) {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);
  const [activeWish, setActiveWish] = useState<StarWish | null>(null);

  // Deterministic twinkling background sky
  const bgStars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        x: ((i * 37 + 13) % 96) + 2,
        y: ((i * 53 + 7) % 92) + 4,
        size: (i % 3) + 1.5,
        delay: (i % 7) * 0.45,
      })),
    []
  );

  const handleCollect = (star: StarWish, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isNew = !collectedIds.includes(star.id);
    soundEngine.playStarCollect(isNew ? collectedIds.length : star.id);
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'stars', 30);

    setActiveWish(star);
    if (isNew) {
      const next = [...collectedIds, star.id];
      setCollectedIds(next);
      if (next.length === STAR_WISHES.length) {
        onUnlockBadge('constellation');
        soundEngine.playFanfare();
      }
    }
  };

  const collectedStars = STAR_WISHES.filter((s) => collectedIds.includes(s.id));
  const allCollected = collectedIds.length === STAR_WISHES.length;

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-5xl flex-col items-center px-5 py-8 sm:px-8 animate-level-enter">
      <div className="mb-5 text-center">
        <p className="mb-2 text-sm font-medium text-[#f5d393]">
          Chapter 6 · Star Collection
        </p>
        <h2
          className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          Trace Your Sweet 16 Constellation
        </h2>
        <p className="mt-2 text-sm text-[#decde6]">
          Stars collected:{' '}
          <span className="font-semibold text-[#f5d393] tabular-nums">
            {collectedIds.length} / {STAR_WISHES.length}
          </span>
        </p>
      </div>

      {/* Interactive Night Sky */}
      <div className="relative h-[360px] w-full overflow-hidden rounded-[2rem] border border-[#f5d393]/25 bg-gradient-to-b from-[#0d071b] via-[#1b1033] to-[#26143b] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] sm:h-[420px]">
        {/* Distant twinkling star field */}
        {bgStars.map((st, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="absolute rounded-full bg-[#fff5e4] animate-twinkle"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: st.size,
              height: st.size,
              animationDelay: `${st.delay}s`,
            }}
          />
        ))}

        {/* Luminous constellation lines connecting collected stars */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {collectedStars.slice(1).map((st, idx) => {
            const prev = collectedStars[idx];
            return (
              <line
                key={`${prev.id}-${st.id}`}
                x1={prev.x}
                y1={prev.y}
                x2={st.x}
                y2={st.y}
                stroke="rgba(245,211,147,0.6)"
                strokeWidth="0.45"
                strokeDasharray="1.6 1.2"
              />
            );
          })}
        </svg>

        {/* 5 interactive glowing stars */}
        {STAR_WISHES.map((star) => {
          const isCollected = collectedIds.includes(star.id);
          return (
            <button
              key={star.id}
              type="button"
              onClick={(e) => handleCollect(star, e)}
              aria-label={`Collect ${star.name}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5d393]"
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 ${
                  isCollected
                    ? 'scale-105 bg-[#f5d393]/20 text-[#f5d393] shadow-[0_0_32px_rgba(245,211,147,0.75)]'
                    : 'bg-[#f4a7b9]/10 text-[#fff3d2] shadow-[0_0_24px_rgba(245,211,147,0.45)] group-hover:scale-115 animate-pulse-aura'
                }`}
              >
                <Star
                  className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12"
                  fill={isCollected ? '#f5d393' : 'rgba(255,243,210,0.65)'}
                />
              </span>
              <span className="whitespace-nowrap rounded-full bg-[#120a1f]/75 px-2.5 py-0.5 text-[11px] font-medium text-[#f5e7f7]">
                {isCollected ? star.name : 'Tap star'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Surprise message card */}
      <div className="mt-6 w-full max-w-2xl rounded-2xl border border-[#f5d393]/25 bg-[#231238]/75 px-6 py-4 text-center">
        {activeWish ? (
          <div className="animate-card-pop" key={activeWish.id}>
            <p className="font-display text-lg font-semibold text-[#f5d393]">
              {activeWish.name}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#f2e4f6] sm:text-base">
              {activeWish.message}
            </p>
          </div>
        ) : (
          <p className="text-sm text-[#cbb8d4]">
            Click all 5 glowing stars across the night sky to unveil their messages.
          </p>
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
            {allCollected ? 'Open the Treasure Chest' : 'Continue to Treasure Chest'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
