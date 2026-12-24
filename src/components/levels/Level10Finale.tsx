import { useEffect } from 'react';
import { Award, Heart, RotateCcw, Sparkles, Star } from 'lucide-react';
import { BIRTHDAY_PERSON } from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';

interface FinaleProps {
  onFireworks: (count?: number) => void;
  onBurst: (
    x: number,
    y: number,
    type?: 'confetti' | 'hearts' | 'stars' | 'sparkles' | 'firework',
    count?: number
  ) => void;
  onReplay: () => void;
  onOpenBadges: () => void;
  badgeCount: number;
  totalBadges: number;
}

export function Level10Finale({
  onFireworks,
  onBurst,
  onReplay,
  onOpenBadges,
  badgeCount,
  totalBadges,
}: FinaleProps) {
  useEffect(() => {
    // Grand opening fireworks wave
    onFireworks(8);
    onBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 'confetti', 70);
    soundEngine.playFanfare();

    const interval = window.setInterval(() => {
      onFireworks(2);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [onBurst, onFireworks]);

  const handleCelebrateMore = () => {
    soundEngine.playFirework();
    soundEngine.playFanfare();
    onFireworks(6);
    onBurst(window.innerWidth * 0.3, window.innerHeight * 0.45, 'hearts', 30);
    onBurst(window.innerWidth * 0.7, window.innerHeight * 0.45, 'stars', 30);
  };

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] w-full flex-col items-center justify-center px-6 py-12 text-center animate-level-enter">
      {/* Floating celebratory hearts, stars, balloons & butterflies */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Heart
          className="absolute left-[10%] top-[22%] h-6 w-6 text-[#f4a7b9]/55 animate-float"
          fill="currentColor"
        />
        <Star
          className="absolute right-[12%] top-[24%] h-7 w-7 text-[#f5d393]/65 animate-float-alt"
          fill="currentColor"
        />
        <Heart
          className="absolute left-[16%] bottom-[22%] h-5 w-5 text-[#ee9ccf]/50 animate-float-alt"
          fill="currentColor"
        />
        <Star
          className="absolute right-[15%] bottom-[20%] h-6 w-6 text-[#f5d393]/60 animate-float"
          fill="currentColor"
        />

        {/* Delicate floating butterflies */}
        <svg
          width="48"
          height="38"
          viewBox="0 0 64 52"
          fill="none"
          className="absolute left-[6%] top-[48%] hidden opacity-70 sm:block animate-float"
        >
          <g className="animate-wing-left">
            <path d="M32 26 C20 6 2 8 6 24 C8 32 19 32 32 26 Z" fill="#f4a7b9" />
          </g>
          <g className="animate-wing-right">
            <path d="M32 26 C44 6 62 8 58 24 C56 32 45 32 32 26 Z" fill="#f4a7b9" />
          </g>
          <ellipse cx="32" cy="27" rx="2" ry="9" fill="#f5d393" />
        </svg>

        <svg
          width="42"
          height="34"
          viewBox="0 0 64 52"
          fill="none"
          className="absolute right-[7%] top-[52%] hidden opacity-70 sm:block animate-float-alt"
        >
          <g className="animate-wing-left">
            <path d="M32 26 C20 6 2 8 6 24 C8 32 19 32 32 26 Z" fill="#c8a6f7" />
          </g>
          <g className="animate-wing-right">
            <path d="M32 26 C44 6 62 8 58 24 C56 32 45 32 32 26 Z" fill="#c8a6f7" />
          </g>
          <ellipse cx="32" cy="27" rx="2" ry="9" fill="#f5d393" />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl">
        <p className="mb-3 text-sm font-medium tracking-wide text-[#f5d393]">
          Sweet {BIRTHDAY_PERSON.age} · Grand Finale
        </p>

        <h1
          className="font-display text-glow-gold text-[clamp(2.8rem,7vw,5.6rem)] font-bold leading-[1.03] text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          HAPPY BIRTHDAY!
        </h1>

        <p className="font-display mt-3 text-glow-rose text-[clamp(1.6rem,3.4vw,2.6rem)] italic text-[#f4a7b9]">
          {BIRTHDAY_PERSON.name} · Turning {BIRTHDAY_PERSON.age}
        </p>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[#f2e4f6] sm:text-lg">
          Wishing you endless happiness, remarkable success, vibrant good health,
          exciting adventures, unforgettable memories, unshakable confidence, and a
          future as luminous and extraordinary as your heart. May sixteen be the
          beginning of your brightest chapter yet!
        </p>

        <p className="mt-5 text-sm font-medium text-[#f5d393]">
          Made with love & care by {BIRTHDAY_PERSON.createdBy}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleCelebrateMore}
            className="btn-luminous inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Launch Fireworks</span>
          </button>

          <button
            type="button"
            onClick={onOpenBadges}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#f5d393]/35 bg-[#2a1640]/80 px-6 py-3 text-sm font-semibold text-[#fdf6f0] transition hover:bg-[#3a1f56] whitespace-nowrap cursor-pointer tabular-nums"
          >
            <Award className="h-4 w-4 text-[#f5d393]" />
            <span>Badges ({badgeCount}/{totalBadges})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onReplay();
            }}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#f4a7b9]/30 bg-transparent px-6 py-3 text-sm font-medium text-[#f2dff5] transition hover:bg-[#2a1640]/60 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Adventure</span>
          </button>
        </div>
      </div>
    </section>
  );
}
