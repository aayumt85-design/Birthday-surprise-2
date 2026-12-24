import { Award, Lock, Sparkles, X } from 'lucide-react';
import { BADGE_DEFS } from '../data/birthdayData';

interface BadgesDrawerProps {
  open: boolean;
  unlockedIds: string[];
  onClose: () => void;
}

export function BadgesDrawer({ open, unlockedIds, onClose }: BadgesDrawerProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0a0414]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="glass-surface flex h-full w-full max-w-md flex-col p-6 animate-level-enter overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#f5d393]/20 pb-4">
          <div>
            <h2
              id="badges-drawer-title"
              className="font-display text-2xl font-semibold text-[#fdf6f0]"
            >
              Achievement Badges
            </h2>
            <p className="mt-0.5 text-xs text-[#cbb8d4] tabular-nums">
              {unlockedIds.length} of {BADGE_DEFS.length} collected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close badges panel"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f5d393]/25 bg-[#2a1640] text-[#fdf6f0] transition hover:bg-[#3a1f56] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-5 flex flex-col gap-3">
          {BADGE_DEFS.map((badge) => {
            const unlocked = unlockedIds.includes(badge.id);
            return (
              <li
                key={badge.id}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-[#f5d393]/40 bg-[#311b48]/75'
                    : 'border-[#f4a7b9]/15 bg-[#1b0f2c]/55 opacity-75'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    unlocked
                      ? 'bg-[#f5d393]/20 text-[#f5d393]'
                      : 'bg-[#2a1640] text-[#8d749c]'
                  }`}
                >
                  {unlocked ? (
                    badge.secret ? (
                      <Sparkles className="h-5 w-5" />
                    ) : (
                      <Award className="h-5 w-5" />
                    )
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#fdf6f0]">
                    {unlocked || !badge.secret ? badge.title : 'Hidden Easter Egg'}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#d7c4df]">
                    {unlocked || !badge.secret
                      ? badge.description
                      : 'Explore carefully across the chapters to uncover this secret surprise.'}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}
