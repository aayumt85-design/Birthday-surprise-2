import { useState } from 'react';
import { ArrowRight, KeyRound } from 'lucide-react';
import { BIRTHDAY_PERSON, GENERATED_ASSETS } from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

export function Level2Door({ onNext, onUnlockBadge, onBurst }: LevelProps) {
  const [opened, setOpened] = useState(false);

  const handleOpenDoor = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (opened) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setOpened(true);
    soundEngine.playDoorOpen();
    onUnlockBadge('door-keeper');
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'goldRing', 38);
    window.setTimeout(() => {
      onBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.45, 'hearts', 26);
    }, 360);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-5xl flex-col items-center justify-center px-6 py-10 text-center animate-level-enter">
      <p className="mb-2 text-sm font-medium text-[#f5d393]">
        Chapter 2 · The Magical Door
      </p>
      <h2
        className="font-display text-glow-gold text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-tight text-[#fdf6f0]"
        style={{ textWrap: 'balance' }}
      >
        {opened
          ? `Happy Sweet 16, ${BIRTHDAY_PERSON.name}`
          : 'A Glowing Portal Awaits You'}
      </h2>
      <p className="mt-3 max-w-lg text-sm text-[#decde6] sm:text-base">
        {opened
          ? 'The garden opens its arms to celebrate the wonderful person you are.'
          : 'Tap the enchanted door to unlock your first birthday surprise.'}
      </p>

      {/* 3D swinging double-door frame */}
      <div className="mt-8 w-full max-w-[340px] sm:max-w-[380px]">
        <div
          className={`perspective-door relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-[#f5d393]/35 bg-[#1a0d29] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] ${
            opened ? 'door-open' : ''
          }`}
        >
          {/* Revealed interior sanctuary behind the doors */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#3d1f47] via-[#271333] to-[#1a0d26] p-7 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,211,147,0.34),transparent_65%)]"
            />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <span className="font-display text-5xl font-semibold text-[#f5d393] text-glow-gold tabular-nums">
                16
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#fdf6f0]">
                For {BIRTHDAY_PERSON.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#f2e4f0]">
                Today isn’t just another date on the calendar—it is a celebration of
                every smile, dream, and bright spark you bring into the world. Step
                forward, Sweet Sixteen; the adventure is only beginning!
              </p>
              <p className="text-xs font-medium text-[#f5d393]">
                With care, {BIRTHDAY_PERSON.createdBy}
              </p>
            </div>
          </div>

          {/* Left half of the illustrated door */}
          <div
            aria-hidden="true"
            className="door-leaf-left pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden"
          >
            <img
              src={GENERATED_ASSETS.door}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-[200%] max-w-none object-cover object-left"
            />
            <div className="absolute inset-y-0 right-0 w-px bg-[#f5d393]/55" />
          </div>

          {/* Right half of the illustrated door */}
          <div
            aria-hidden="true"
            className="door-leaf-right pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden"
          >
            <img
              src={GENERATED_ASSETS.door}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-[200%] max-w-none -translate-x-1/2 object-cover object-right"
            />
            <div className="absolute inset-y-0 left-0 w-px bg-[#f5d393]/55" />
          </div>

          {/* Clickable keyhole overlay when closed */}
          {!opened && (
            <button
              type="button"
              onClick={handleOpenDoor}
              aria-label="Open the magical door"
              className="group absolute inset-0 z-20 flex flex-col items-center justify-end bg-gradient-to-t from-[#120a1f]/75 via-transparent to-transparent pb-7 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5d393]"
            >
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#f5d393]/70 bg-[#2a153d]/80 text-[#f5d393] shadow-[0_0_28px_rgba(245,211,147,0.65)] transition-transform duration-200 group-hover:scale-110 animate-pulse-aura">
                <KeyRound className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-[#f5d393]/40 bg-[#1a0d2a]/85 px-5 py-2 text-xs font-semibold text-[#fdf6f0] backdrop-blur-md">
                Click to Open the Door
              </span>
            </button>
          )}
        </div>
      </div>

      {opened && (
        <div className="mt-8 animate-card-pop">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNext();
            }}
            className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>Enter Gift Kingdom</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
