import { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { GIFT_ITEMS, type GiftItem } from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

export function Level3Gifts({ onNext, onUnlockBadge, onBurst }: LevelProps) {
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [activeGift, setActiveGift] = useState<GiftItem | null>(null);

  const handleOpenGift = (gift: GiftItem, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    soundEngine.playGiftOpen();
    onBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      gift.effect,
      32
    );

    if (!openedIds.includes(gift.id)) {
      const next = [...openedIds, gift.id];
      setOpenedIds(next);
      if (next.length === GIFT_ITEMS.length) {
        onUnlockBadge('gift-collector');
        soundEngine.playFanfare();
      }
    }
    setActiveGift(gift);
  };

  const allOpened = openedIds.length === GIFT_ITEMS.length;

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-6xl flex-col items-center px-5 py-8 sm:px-8 sm:py-10 animate-level-enter">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-medium text-[#f5d393]">
          Chapter 3 · Gift Kingdom
        </p>
        <h2
          className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          Ten Enchanted Gift Boxes
        </h2>
        <p className="mt-2.5 text-sm text-[#decde6] sm:text-base">
          Tap each gift to unveil a unique Sweet 16 wish ·{' '}
          <span className="font-semibold text-[#f5d393] tabular-nums">
            {openedIds.length} / {GIFT_ITEMS.length}
          </span>{' '}
          opened
        </p>
      </div>

      {/* 10 floating interactive gift boxes */}
      <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
        {GIFT_ITEMS.map((gift, idx) => {
          const isOpen = openedIds.includes(gift.id);
          return (
            <button
              key={gift.id}
              type="button"
              onClick={(e) => handleOpenGift(gift, e)}
              className={`group glass-surface-soft relative flex min-h-[170px] flex-col items-center justify-between rounded-3xl p-4 text-center transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5d393] ${
                isOpen
                  ? 'border-[#f5d393]/45 bg-[#2d1846]/70'
                  : 'animate-gift-hover'
              }`}
              style={{
                animationDelay: `${idx * 0.08}s`,
              }}
            >
              <div className="flex w-full items-center justify-between text-xs text-[#cbb8d4]">
                <span className="tabular-nums">#{gift.id}</span>
                {isOpen && <Check className="h-3.5 w-3.5 text-[#f5d393]" />}
              </div>

              {/* Custom illustrated gift box SVG */}
              <div className="my-2 transition-transform duration-300 group-hover:scale-105">
                <svg
                  width="76"
                  height="76"
                  viewBox="0 0 80 80"
                  fill="none"
                  className={isOpen ? 'opacity-85' : 'animate-float'}
                  style={{ animationDelay: `${(idx % 4) * 0.35}s` }}
                >
                  <defs>
                    <linearGradient
                      id={`gift-grad-${gift.id}`}
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor={gift.boxFrom} />
                      <stop offset="100%" stopColor={gift.boxTo} />
                    </linearGradient>
                  </defs>
                  {/* Box base */}
                  <rect
                    x="14"
                    y="34"
                    width="52"
                    height="36"
                    rx="7"
                    fill={`url(#gift-grad-${gift.id})`}
                  />
                  {/* Vertical ribbon */}
                  <rect x="35" y="34" width="10" height="36" fill={gift.ribbon} />
                  {/* Lid (lifted and tilted when opened) */}
                  <g
                    style={{
                      transformOrigin: '14px 34px',
                      transform: isOpen ? 'translate(-8px, -12px) rotate(-22deg)' : 'none',
                      transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <rect
                      x="10"
                      y="24"
                      width="60"
                      height="13"
                      rx="5"
                      fill={`url(#gift-grad-${gift.id})`}
                    />
                    <rect x="35" y="24" width="10" height="13" fill={gift.ribbon} />
                    {/* Bow */}
                    <path
                      d="M40 24 C32 10 18 14 24 23 C27 27 36 25 40 24 Z"
                      fill={gift.ribbon}
                    />
                    <path
                      d="M40 24 C48 10 62 14 56 23 C53 27 44 25 40 24 Z"
                      fill={gift.ribbon}
                    />
                  </g>
                </svg>
              </div>

              <span className="text-xs font-medium text-[#f5e7f7]">
                {isOpen ? gift.title : 'Tap to unwrap'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Continue button */}
      <div className="mt-9 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNext();
          }}
          className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
        >
          <span>
            {allOpened ? 'Enter Butterfly Challenge' : 'Continue to Butterflies'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
        {!allOpened && (
          <p className="text-xs text-[#cbb8d4]">
            Unwrap all 10 boxes to earn the Wish Keeper badge
          </p>
        )}
      </div>

      {/* Wish reveal modal */}
      {activeGift && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0617]/70 p-5 backdrop-blur-sm"
          onClick={() => setActiveGift(null)}
        >
          <div
            className="glass-surface relative w-full max-w-md rounded-3xl p-7 text-center animate-card-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveGift(null)}
              aria-label="Close wish card"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#f5d393]/25 bg-[#2a1640]/80 text-[#f5e7f7] transition hover:bg-[#3a1f56] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-medium text-[#f5d393] tabular-nums">
              Gift {activeGift.id} of {GIFT_ITEMS.length}
            </p>
            <h3
              id="gift-dialog-title"
              className="font-display mt-2 text-2xl font-semibold text-[#fdf6f0] sm:text-3xl"
            >
              {activeGift.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#f0e2f4]">
              {activeGift.wish}
            </p>

            <button
              type="button"
              onClick={() => setActiveGift(null)}
              className="btn-luminous mt-7 inline-flex min-h-11 items-center rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Keep Exploring
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
