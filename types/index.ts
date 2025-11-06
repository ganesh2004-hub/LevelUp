export type TaskDomain = 'study' | 'fitness' | 'work' | 'hobby' | 'social' | 'health' | 'creative';

export type TaskRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type TaskRepeatability = 'daily' | 'weekly' | 'one-time';

export interface Task {
  id: string;
  title: string;
  description: string;
  domain: TaskDomain;
  effort: number;
  rarity: TaskRarity;
  repeatability: TaskRepeatability;
}

export interface UserTask {
  taskId: string;
  completedAt: Date;
  xpAwarded: number;
  streakCount: number;
}

export interface UserProfile {
  id: string;
  name: string;
  level: number;
  currentXP: number;
  totalXP: number;
  streakDays: number;
  completedTasks: UserTask[];
  weeklyXP: number;
  lastCompletedDate: Date | null;
}

export type RankTier = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'SS';

export interface RankTierInfo {
  tier: RankTier;
  name: string;
  minXP: number;
  maxXP: number;
  color: string;
  glowColor: string;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  level: number;
  weeklyXP: number;
  totalXP: number;
  rank: number;
  tier: RankTier;
  avatarUrl?: string;
}
