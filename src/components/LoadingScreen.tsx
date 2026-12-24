import { Sparkles } from 'lucide-react';
import { BIRTHDAY_PERSON } from '../data/birthdayData';

interface LoadingScreenProps {
  fading: boolean;
}

export function LoadingScreen({ fading }: LoadingScreenProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#120a1f] px-6 text-center transition-opacity duration-700 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#f5d393]/40 bg-[#27143c] text-[#f5d393] shadow-[0_0_40px_rgba(245,211,147,0.3)] animate-pulse-aura">
        <Sparkles className="h-7 w-7" />
      </div>
      <p className="font-display text-2xl font-semibold text-[#fdf6f0] sm:text-3xl">
        Preparing something magical for{' '}
        <span className="italic text-[#f4a7b9]">{BIRTHDAY_PERSON.firstName}</span>
      </p>
      <p className="mt-2 text-xs text-[#cbb8d4]">
        Sweet {BIRTHDAY_PERSON.age} · Created by {BIRTHDAY_PERSON.createdBy}
      </p>

      <div className="mt-7 h-1 w-56 overflow-hidden rounded-full bg-[#2e1a44]">
        <div className="h-full w-full rounded-full bg-gradient-to-r from-[#f4a7b9] via-[#f5d393] to-[#f4a7b9] animate-loading-bar" />
      </div>
    </div>
  );
}
