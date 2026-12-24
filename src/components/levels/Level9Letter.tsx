import { useEffect, useState } from 'react';
import { ArrowRight, Heart, Mail, RotateCcw } from 'lucide-react';
import {
  BIRTHDAY_PERSON,
  SECRET_LETTER_PS,
  SECRET_LETTER_TEXT,
} from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

export function Level9Letter({ onNext, onUnlockBadge, onBurst }: LevelProps) {
  const [opened, setOpened] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [showPS, setShowPS] = useState(false);

  const isTyping = opened && charCount < SECRET_LETTER_TEXT.length;

  useEffect(() => {
    if (!opened || charCount >= SECRET_LETTER_TEXT.length) return;
    const delay =
      SECRET_LETTER_TEXT[charCount] === '\n' ? 85 : 22;
    const timer = window.setTimeout(() => {
      setCharCount((c) => Math.min(c + 1, SECRET_LETTER_TEXT.length));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [opened, charCount]);

  const handleOpenEnvelope = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOpened(true);
    setCharCount(0);
    soundEngine.playDoorOpen();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'hearts', 28);
  };

  const handleSealSecret = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    soundEngine.playSparkle();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'stars', 22);
    if (!showPS) {
      setShowPS(true);
      onUnlockBadge('easter-seal');
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-3xl flex-col items-center justify-center px-5 py-10 animate-level-enter">
      <div className="mb-7 text-center">
        <p className="mb-2 text-sm font-medium text-[#f5d393]">
          Chapter 9 · Secret Letter
        </p>
        <h2
          className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          A Personal Letter for {BIRTHDAY_PERSON.firstName}
        </h2>
      </div>

      {!opened ? (
        <button
          type="button"
          onClick={handleOpenEnvelope}
          className="group relative flex w-full max-w-md flex-col items-center justify-center rounded-[2rem] border border-[#f5d393]/40 bg-gradient-to-br from-[#3b1d47] via-[#2b153c] to-[#210f30] px-8 py-14 text-center shadow-[0_32px_70px_-20px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5d393]"
        >
          {/* Decorative triangular flap outline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-[2rem] border-b border-[#f5d393]/25 bg-gradient-to-b from-[#4c2659]/50 to-transparent"
          />

          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f5d393]/70 bg-gradient-to-br from-[#d96c8c] to-[#9b2f58] text-[#fff4de] shadow-[0_12px_32px_rgba(217,108,140,0.45)] transition-transform duration-300 group-hover:scale-110">
            <Mail className="h-8 w-8" />
          </div>

          <p className="font-display mt-6 text-2xl font-semibold text-[#fdf6f0]">
            To: {BIRTHDAY_PERSON.name}
          </p>
          <p className="mt-1 text-sm text-[#e1cde8]">
            From: {BIRTHDAY_PERSON.createdBy}
          </p>
          <span className="btn-luminous mt-7 inline-flex items-center rounded-full px-6 py-2.5 text-sm font-semibold">
            Break the Seal & Read
          </span>
        </button>
      ) : (
        <div className="w-full animate-card-pop">
          <div className="parchment-paper relative rounded-[1.75rem] border border-[#d6b289]/50 px-6 py-8 sm:px-11 sm:py-10">
            {/* Subtle top hairline flourish */}
            <div className="mb-6 flex items-center justify-between border-b border-[#8c5a6c]/20 pb-3 text-xs font-medium text-[#6f435a]">
              <span>Sweet 16 Keepsake Letter</span>
              <span>For {BIRTHDAY_PERSON.name}</span>
            </div>

            <div className="whitespace-pre-line font-sans text-[15px] leading-[1.82] text-[#321b2d] sm:text-base">
              {SECRET_LETTER_TEXT.slice(0, charCount)}
              {isTyping && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4.5 w-0.5 bg-[#9e3f63] align-middle animate-cursor"
                />
              )}
            </div>

            {/* Interactive wax seal (Easter egg #3) */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#8c5a6c]/20 pt-5">
              <button
                type="button"
                onClick={handleSealSecret}
                title="Tap the wax seal"
                className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#8c3556] transition hover:opacity-80 cursor-pointer"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#c94f75] to-[#8f294d] text-[#fff4de] shadow-md">
                  <Heart className="h-4.5 w-4.5" fill="currentColor" />
                </span>
                <span>{showPS ? 'Secret P.S. revealed' : 'Sealed with love'}</span>
              </button>

              <div className="flex items-center gap-2">
                {isTyping && (
                  <button
                    type="button"
                    onClick={() => setCharCount(SECRET_LETTER_TEXT.length)}
                    className="rounded-full border border-[#8c5a6c]/30 px-4 py-1.5 text-xs font-medium text-[#5c3048] transition hover:bg-[#8c5a6c]/10 cursor-pointer"
                  >
                    Show Full Letter
                  </button>
                )}
                {!isTyping && (
                  <button
                    type="button"
                    onClick={() => {
                      setCharCount(0);
                      soundEngine.playClick();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8c5a6c]/30 px-4 py-1.5 text-xs font-medium text-[#5c3048] transition hover:bg-[#8c5a6c]/10 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay</span>
                  </button>
                )}
              </div>
            </div>

            {showPS && (
              <div className="mt-5 rounded-2xl border border-[#c94f75]/25 bg-[#f7e3e7]/70 px-5 py-3.5 text-sm italic text-[#5c233c] animate-card-pop">
                {SECRET_LETTER_PS}
              </div>
            )}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                soundEngine.playFanfare();
                onNext();
              }}
              className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <span>Launch Final Celebration</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
