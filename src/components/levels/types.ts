import { type BurstType } from '../../data/birthdayData';

export interface LevelProps {
  onNext: () => void;
  onUnlockBadge: (badgeId: string) => void;
  onBurst: (x: number, y: number, type?: BurstType, count?: number) => void;
  onFireworks: (count?: number) => void;
}
