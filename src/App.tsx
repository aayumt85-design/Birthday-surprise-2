import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  ChevronDown,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BadgesDrawer } from './components/BadgesDrawer';
import { LoadingScreen } from './components/LoadingScreen';
import {
  ParticleCanvas,
  type ParticleCanvasHandle,
} from './components/ParticleCanvas';
import { Level1Welcome } from './components/levels/Level1Welcome';
import { Level2Door } from './components/levels/Level2Door';
import { Level3Gifts } from './components/levels/Level3Gifts';
import { Level4Butterflies } from './components/levels/Level4Butterflies';
import { Level5Balloons } from './components/levels/Level5Balloons';
import { Level6Stars } from './components/levels/Level6Stars';
import { Level7Treasure } from './components/levels/Level7Treasure';
import { Level8Cake } from './components/levels/Level8Cake';
import { Level9Letter } from './components/levels/Level9Letter';
import { Level10Finale } from './components/levels/Level10Finale';
import {
  BADGE_DEFS,
  BIRTHDAY_PERSON,
  type BurstType,
  GENERATED_ASSETS,
  LEVELS,
} from './data/birthdayData';
import { soundEngine } from './utils/audioEngine';

export default function App() {
  const particleRef = useRef<ParticleCanvasHandle | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingFading, setLoadingFading] = useState(false);

  const [level, setLevel] = useState(1);
  const [maxUnlocked, setMaxUnlocked] = useState(1);
  const [musicOn, setMusicOn] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);

  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [toastBadge, setToastBadge] = useState<string | null>(null);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Brief silky loading curtain
  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setLoadingFading(true), 1750);
    const hideTimer = window.setTimeout(() => setLoading(false), 2450);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  // Global gentle sparkle on pointer click anywhere
  useEffect(() => {
    const handlePointer = (e: PointerEvent) => {
      if (loading) return;
      particleRef.current?.ambientClickBurst(e.clientX, e.clientY);
    };
    window.addEventListener('pointerdown', handlePointer);
    return () => window.removeEventListener('pointerdown', handlePointer);
  }, [loading]);

  const handleBurst = useCallback(
    (x: number, y: number, type: BurstType = 'sparkles', count = 28) => {
      particleRef.current?.burst(x, y, type, count);
    },
    []
  );

  const handleFireworks = useCallback((count = 5) => {
    particleRef.current?.fireworkShow(count);
    soundEngine.playFirework();
  }, []);

  const handleUnlockBadge = useCallback((badgeId: string) => {
    setUnlockedBadges((prev) => {
      if (prev.includes(badgeId)) return prev;
      soundEngine.playBadge();
      const def = BADGE_DEFS.find((b) => b.id === badgeId);
      if (def) {
        setToastBadge(def.title);
        window.setTimeout(() => {
          setToastBadge((curr) => (curr === def.title ? null : curr));
        }, 3200);
      }
      return [...prev, badgeId];
    });
  }, []);

  const goToLevel = useCallback((target: number) => {
    const clamped = Math.max(1, Math.min(LEVELS.length, target));
    setLevel(clamped);
    setMaxUnlocked((prev) => Math.max(prev, clamped));
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNext = useCallback(() => {
    goToLevel(level + 1);
  }, [goToLevel, level]);

  const handleToggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    soundEngine.setMusicEnabled(next);
  };

  const handleToggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playClick();
  };

  const progressPct = ((level - 1) / (LEVELS.length - 1)) * 100;
  const currentInfo = LEVELS[level - 1];

  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[#120a1f] text-[#fdf6f0]">
      {loading && <LoadingScreen fading={loadingFading} />}

      {/* Bespoke enchanted twilight backdrop with measured readability scrim */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20">
        <img
          src={GENERATED_ASSETS.backdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-38"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120a1f]/75 via-[#180c29]/68 to-[#120a1f]/90" />
        {/* Soft drifting aurora ribbons */}
        <div className="absolute -left-24 top-0 h-[55vh] w-[65vw] rounded-full bg-[radial-gradient(circle,rgba(244,167,185,0.22)_0%,transparent_68%)] blur-3xl animate-aurora-a" />
        <div className="absolute -right-24 bottom-0 h-[55vh] w-[65vw] rounded-full bg-[radial-gradient(circle,rgba(200,166,247,0.22)_0%,transparent_68%)] blur-3xl animate-aurora-b" />
      </div>

      {/* Global HTML5 Canvas particle & fireworks layer */}
      <ParticleCanvas ref={particleRef} />

      {/* Compact single-row top navigation bar (≤ 15% mobile height) */}
      <header className="sticky top-0 z-30 border-b border-[#f5d393]/15 bg-[#140b24]/72 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand title */}
          <button
            type="button"
            onClick={() => goToLevel(1)}
            className="font-display text-lg font-semibold tracking-tight text-[#fdf6f0] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {BIRTHDAY_PERSON.firstName}’s 16th
          </button>

          {/* Interactive chapter jump selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f5d393]/25 bg-[#231238]/80 px-3.5 py-1.5 text-xs font-medium text-[#f5e7f7] transition hover:bg-[#311a4d] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="tabular-nums text-[#f5d393]">
                {level}/{LEVELS.length}
              </span>
              <span className="hidden sm:inline">{currentInfo.title}</span>
              <span className="sm:hidden">{currentInfo.shortTitle}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#cbb8d4]" />
            </button>

            {menuOpen && (
              <div className="glass-surface absolute left-1/2 top-11 z-40 w-60 -translate-x-1/2 rounded-2xl p-2 animate-card-pop">
                {LEVELS.map((lvl) => {
                  const unlocked = lvl.id <= maxUnlocked;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => goToLevel(lvl.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                        lvl.id === level
                          ? 'bg-[#f5d393] font-semibold text-[#1f0f2e]'
                          : unlocked
                          ? 'text-[#f2e4f6] hover:bg-[#331b4f] cursor-pointer'
                          : 'text-[#7e698d] cursor-not-allowed'
                      }`}
                    >
                      <span>{lvl.title}</span>
                      <span className="tabular-nums">{lvl.id}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right compact utility controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setBadgesOpen(true)}
              aria-label={`Open achievement badges (${unlockedBadges.length} unlocked)`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#f5d393]/25 bg-[#231238]/80 px-3 text-xs font-medium text-[#f5d393] transition hover:bg-[#311a4d] cursor-pointer tabular-nums"
            >
              <Award className="h-3.5 w-3.5" />
              <span>{unlockedBadges.length}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={musicOn ? 'Turn background music off' : 'Turn background music on'}
              aria-pressed={musicOn}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
                musicOn
                  ? 'border-[#f5d393]/60 bg-[#f5d393]/20 text-[#f5d393]'
                  : 'border-[#f4a7b9]/20 bg-[#231238]/70 text-[#b7a2c4] hover:text-[#fdf6f0]'
              }`}
            >
              <Music className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleToggleSfx}
              aria-label={sfxOn ? 'Turn sound effects off' : 'Turn sound effects on'}
              aria-pressed={sfxOn}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
                sfxOn
                  ? 'border-[#f4a7b9]/45 bg-[#f4a7b9]/15 text-[#f4a7b9]'
                  : 'border-[#f4a7b9]/20 bg-[#231238]/70 text-[#b7a2c4] hover:text-[#fdf6f0]'
              }`}
            >
              {sfxOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Luminous progress track */}
        <div className="h-[2px] w-full bg-[#2a173e]">
          <div
            className="h-full bg-gradient-to-r from-[#f4a7b9] via-[#f5d393] to-[#f4a7b9] transition-all duration-500"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
      </header>

      {/* Main story stage */}
      <main className="relative z-10 w-full">
        {level === 1 && (
          <Level1Welcome
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 2 && (
          <Level2Door
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 3 && (
          <Level3Gifts
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 4 && (
          <Level4Butterflies
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 5 && (
          <Level5Balloons
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 6 && (
          <Level6Stars
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 7 && (
          <Level7Treasure
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 8 && (
          <Level8Cake
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 9 && (
          <Level9Letter
            onNext={handleNext}
            onUnlockBadge={handleUnlockBadge}
            onBurst={handleBurst}
            onFireworks={handleFireworks}
          />
        )}
        {level === 10 && (
          <Level10Finale
            onFireworks={handleFireworks}
            onBurst={handleBurst}
            onReplay={() => goToLevel(1)}
            onOpenBadges={() => setBadgesOpen(true)}
            badgeCount={unlockedBadges.length}
            totalBadges={BADGE_DEFS.length}
          />
        )}
      </main>

      {/* Achievement unlock toast */}
      {toastBadge && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#f5d393]/55 bg-[#28133d]/92 px-5 py-2.5 text-sm font-medium text-[#fdf6f0] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md animate-card-pop whitespace-nowrap"
        >
          <Award className="h-4.5 w-4.5 text-[#f5d393]" />
          <span>Badge unlocked: {toastBadge}</span>
        </div>
      )}

      {/* Achievement badges drawer */}
      <BadgesDrawer
        open={badgesOpen}
        unlockedIds={unlockedBadges}
        onClose={() => setBadgesOpen(false)}
      />

      {/* Quiet personalized footer */}
      <footer className="relative z-10 border-t border-[#f5d393]/10 py-5 text-center text-xs text-[#ad97bc]">
        Happy {BIRTHDAY_PERSON.age}th Birthday, {BIRTHDAY_PERSON.name} · Made with love by{' '}
        {BIRTHDAY_PERSON.createdBy}
      </footer>
    </div>
  );
}
