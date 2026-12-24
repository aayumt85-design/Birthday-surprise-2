import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  Cloud,
  Compass,
  Crown,
  Feather,
  Flame,
  Flower2,
  Gem,
  Gift,
  Globe,
  Heart,
  Leaf,
  Moon,
  Music,
  Smile,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import {
  GENERATED_ASSETS,
  TREASURE_WISHES,
  type TreasureWish,
  type WishCategory,
} from '../../data/birthdayData';
import { soundEngine } from '../../utils/audioEngine';
import { type LevelProps } from './types';

function WishIcon({ icon }: { icon: TreasureWish['icon'] }) {
  const cls = 'h-4.5 w-4.5 text-[#f5d393]';
  switch (icon) {
    case 'heart': return <Heart className={cls} />;
    case 'star': return <Star className={cls} />;
    case 'sparkles': return <Sparkles className={cls} />;
    case 'sun': return <Sun className={cls} />;
    case 'moon': return <Moon className={cls} />;
    case 'crown': return <Crown className={cls} />;
    case 'flower': return <Flower2 className={cls} />;
    case 'music': return <Music className={cls} />;
    case 'feather': return <Feather className={cls} />;
    case 'compass': return <Compass className={cls} />;
    case 'gift': return <Gift className={cls} />;
    case 'gem': return <Gem className={cls} />;
    case 'flame': return <Flame className={cls} />;
    case 'smile': return <Smile className={cls} />;
    case 'cloud': return <Cloud className={cls} />;
    case 'award': return <Award className={cls} />;
    case 'book': return <BookOpen className={cls} />;
    case 'camera': return <Camera className={cls} />;
    case 'globe': return <Globe className={cls} />;
    case 'leaf': return <Leaf className={cls} />;
  }
}

const CATEGORIES: WishCategory[] = ['All', 'Joy', 'Dreams', 'Strength', 'Love'];

export function Level7Treasure({ onNext, onBurst, onFireworks }: LevelProps) {
  const [opened, setOpened] = useState(false);
  const [filter, setFilter] = useState<WishCategory>('All');

  const handleOpenChest = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (opened) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setOpened(true);
    soundEngine.playFanfare();
    onBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'goldRing', 42);
    onBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.4, 'sparkles', 40);
    onFireworks(3);
  };

  const visibleWishes =
    filter === 'All'
      ? TREASURE_WISHES
      : TREASURE_WISHES.filter((w) => w.category === filter);

  return (
    <section className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-6xl flex-col items-center px-5 py-8 sm:px-8 animate-level-enter">
      <div className="mb-7 text-center">
        <p className="mb-2 text-sm font-medium text-[#f5d393]">
          Chapter 7 · Treasure Chest
        </p>
        <h2
          className="font-display text-glow-gold text-[clamp(1.9rem,3.8vw,3rem)] font-semibold text-[#fdf6f0]"
          style={{ textWrap: 'balance' }}
        >
          {opened ? 'Thirty Keepsake Wishes' : 'Unlock the Velvet Keepsake Chest'}
        </h2>
        <p className="mt-2.5 max-w-lg text-sm text-[#decde6] sm:text-base">
          {opened
            ? 'Every golden card inside holds a heartfelt wish for your 16th year.'
            : 'Tap the glowing treasure chest to spill open 30 animated birthday wishes.'}
        </p>
      </div>

      {!opened ? (
        <button
          type="button"
          onClick={handleOpenChest}
          className="group relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#f5d393]/40 bg-[#1c0f2d] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5d393]"
        >
          <img
            src={GENERATED_ASSETS.chest}
            alt="Glowing enchanted velvet and gold treasure chest"
            referrerPolicy="no-referrer"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#120a1f]/85 via-[#120a1f]/20 to-transparent pb-6">
            <span className="btn-luminous inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold">
              <Sparkles className="h-4 w-4" />
              <span>Open Treasure Chest</span>
            </span>
          </div>
        </button>
      ) : (
        <div className="w-full animate-level-enter">
          {/* Interactive filter bar */}
          <div className="mb-7 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#f5d393]/20 bg-[#1f1033]/75 p-1.5 sm:inline-flex sm:flex-nowrap mx-auto w-fit">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setFilter(cat);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#f5d393] text-[#1f0f2e]'
                    : 'text-[#e1d0e8] hover:bg-[#311b4a] hover:text-[#fdf6f0]'
                }`}
              >
                {cat === 'All' ? 'All 30 Wishes' : cat}
              </button>
            ))}
          </div>

          {/* 30 glowing wish cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleWishes.map((w, idx) => (
              <article
                key={w.id}
                className="glass-surface-soft group flex flex-col justify-between rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1 animate-card-pop"
                style={{ animationDelay: `${Math.min(idx, 12) * 35}ms` }}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5d393]/12 transition-transform duration-200 group-hover:scale-110">
                      <WishIcon icon={w.icon} />
                    </span>
                    <span className="text-xs text-[#cbb8d4] tabular-nums">
                      {w.category} · #{w.id}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#fdf6f0]">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#e6d6ed]">
                    {w.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNext();
              }}
              className="btn-luminous inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <span>Go to Birthday Cake</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
