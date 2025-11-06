import { Task, TaskRarity, TaskRepeatability, RankTierInfo } from '@/types';

const RARITY_MULTIPLIERS: Record<TaskRarity, number> = {
  common: 1.0,
  rare: 1.5,
  epic: 2.0,
  legendary: 2.5,
};

const REPEATABILITY_MULTIPLIERS: Record<TaskRepeatability, number> = {
  'daily': 1.0,
  'weekly': 1.2,
  'one-time': 1.5,
};

export function calculateXP(task: Task, streakBonus: number = 0): number {
  const base = 10;
  const effort = task.effort;
  const rarityMultiplier = RARITY_MULTIPLIERS[task.rarity];
  const repeatMultiplier = REPEATABILITY_MULTIPLIERS[task.repeatability];
  
  const xp = base * Math.pow(effort / 10, 1.15) * repeatMultiplier * rarityMultiplier;
  const streakXP = xp * (streakBonus * 0.1);
  
  return Math.round(xp + streakXP);
}

export function getXPForNextLevel(currentLevel: number): number {
  return Math.floor(100 * Math.pow(currentLevel, 1.4));
}

export function calculateLevel(totalXP: number): number {
  let level = 1;
  let xpNeeded = 0;
  
  while (xpNeeded <= totalXP) {
    level++;
    xpNeeded += getXPForNextLevel(level - 1);
  }
  
  return level - 1;
}

export function getXPProgressForCurrentLevel(totalXP: number, currentLevel: number): {
  currentLevelXP: number;
  neededXP: number;
  progress: number;
} {
  let xpSoFar = 0;
  for (let i = 1; i < currentLevel; i++) {
    xpSoFar += getXPForNextLevel(i);
  }
  
  const currentLevelXP = totalXP - xpSoFar;
  const neededXP = getXPForNextLevel(currentLevel);
  const progress = Math.min(currentLevelXP / neededXP, 1);
  
  return { currentLevelXP, neededXP, progress };
}

export const RANK_TIERS: RankTierInfo[] = [
  { tier: 'E', name: 'Novice Hunter', minXP: 0, maxXP: 999, color: '#8B7355', glowColor: '#8B7355' },
  { tier: 'D', name: 'Bronze Hunter', minXP: 1000, maxXP: 2999, color: '#CD7F32', glowColor: '#FF9F50' },
  { tier: 'C', name: 'Silver Hunter', minXP: 3000, maxXP: 7499, color: '#C0C0C0', glowColor: '#E8E8E8' },
  { tier: 'B', name: 'Gold Hunter', minXP: 7500, maxXP: 14999, color: '#FFD700', glowColor: '#FFF59D' },
  { tier: 'A', name: 'Platinum Hunter', minXP: 15000, maxXP: 29999, color: '#E5E4E2', glowColor: '#A7F3D0' },
  { tier: 'S', name: 'Diamond Hunter', minXP: 30000, maxXP: 59999, color: '#00D9FF', glowColor: '#7DD3FC' },
  { tier: 'SS', name: 'Mythic Hunter', minXP: 60000, maxXP: Infinity, color: '#FF00FF', glowColor: '#F0ABFC' },
];

export function getRankTier(totalXP: number): RankTierInfo {
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (totalXP >= RANK_TIERS[i].minXP) {
      return RANK_TIERS[i];
    }
  }
  return RANK_TIERS[0];
}
