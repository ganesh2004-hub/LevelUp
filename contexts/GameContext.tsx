import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { UserProfile, UserTask, Task } from '@/types';
import { calculateXP, calculateLevel, getXPProgressForCurrentLevel, getRankTier } from '@/utils/xp';
import { TASK_DATABASE } from '@/data/tasks';

const STORAGE_KEY = '@hunter_profile';

const defaultProfile: UserProfile = {
  id: 'user1',
  name: 'Hunter',
  level: 1,
  currentXP: 0,
  totalXP: 0,
  streakDays: 0,
  completedTasks: [],
  weeklyXP: 0,
  lastCompletedDate: null,
};

export const [GameProvider, useGame] = createContextHook(() => {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [isLoading, setIsLoading] = useState(true);
  const [lastXPGain, setLastXPGain] = useState<number | null>(null);
  const [lastLevelUp, setLastLevelUp] = useState<number | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.lastCompletedDate = parsed.lastCompletedDate ? new Date(parsed.lastCompletedDate) : null;
        parsed.completedTasks = parsed.completedTasks.map((t: UserTask) => ({
          ...t,
          completedAt: new Date(t.completedAt),
        }));
        setProfile(parsed);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveProfile = async (newProfile: UserProfile) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    } catch (error) {
      console.error('Failed to save profile:', error);
    }
  };

  const completeTask = useCallback((task: Task) => {
    const today = new Date();
    const lastDate = profile.lastCompletedDate;
    
    let newStreakDays = profile.streakDays;
    if (lastDate) {
      const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) {
        newStreakDays += 1;
      } else if (daysDiff > 1) {
        newStreakDays = 1;
      }
    } else {
      newStreakDays = 1;
    }

    const taskStreakCount = profile.completedTasks.filter(t => t.taskId === task.id).length;
    const xpGained = calculateXP(task, taskStreakCount);
    
    const newTotalXP = profile.totalXP + xpGained;
    const newLevel = calculateLevel(newTotalXP);
    const leveledUp = newLevel > profile.level;

    const userTask: UserTask = {
      taskId: task.id,
      completedAt: today,
      xpAwarded: xpGained,
      streakCount: taskStreakCount + 1,
    };

    const newProfile: UserProfile = {
      ...profile,
      totalXP: newTotalXP,
      level: newLevel,
      currentXP: getXPProgressForCurrentLevel(newTotalXP, newLevel).currentLevelXP,
      streakDays: newStreakDays,
      completedTasks: [...profile.completedTasks, userTask],
      weeklyXP: profile.weeklyXP + xpGained,
      lastCompletedDate: today,
    };

    setProfile(newProfile);
    saveProfile(newProfile);
    
    setLastXPGain(xpGained);
    setTimeout(() => setLastXPGain(null), 2000);

    if (leveledUp) {
      setLastLevelUp(newLevel);
      setTimeout(() => setLastLevelUp(null), 3000);
    }

    return { xpGained, leveledUp, newLevel };
  }, [profile]);

  const getTasks = useCallback(() => {
    return TASK_DATABASE;
  }, []);

  const getTasksByDomain = useCallback((domain: string) => {
    if (domain === 'all') return TASK_DATABASE;
    return TASK_DATABASE.filter(task => task.domain === domain);
  }, []);

  const getRankInfo = useCallback(() => {
    return getRankTier(profile.totalXP);
  }, [profile.totalXP]);

  const getXPProgress = useCallback(() => {
    return getXPProgressForCurrentLevel(profile.totalXP, profile.level);
  }, [profile.totalXP, profile.level]);

  const addCustomTask = useCallback((taskDescription: string, xpGained: number, category: string, rarity: string) => {
    const today = new Date();
    const lastDate = profile.lastCompletedDate;
    
    let newStreakDays = profile.streakDays;
    if (lastDate) {
      const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) {
        newStreakDays += 1;
      } else if (daysDiff > 1) {
        newStreakDays = 1;
      }
    } else {
      newStreakDays = 1;
    }
    
    const newTotalXP = profile.totalXP + xpGained;
    const newLevel = calculateLevel(newTotalXP);
    const leveledUp = newLevel > profile.level;

    const customTaskId = `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const userTask: UserTask = {
      taskId: customTaskId,
      completedAt: today,
      xpAwarded: xpGained,
      streakCount: 1,
    };

    const newProfile: UserProfile = {
      ...profile,
      totalXP: newTotalXP,
      level: newLevel,
      currentXP: getXPProgressForCurrentLevel(newTotalXP, newLevel).currentLevelXP,
      streakDays: newStreakDays,
      completedTasks: [...profile.completedTasks, userTask],
      weeklyXP: profile.weeklyXP + xpGained,
      lastCompletedDate: today,
    };

    setProfile(newProfile);
    saveProfile(newProfile);
    
    setLastXPGain(xpGained);
    setTimeout(() => setLastXPGain(null), 2000);

    if (leveledUp) {
      setLastLevelUp(newLevel);
      setTimeout(() => setLastLevelUp(null), 3000);
    }

    console.log(`✨ Custom task completed: ${taskDescription} | XP: ${xpGained} | Category: ${category} | Rarity: ${rarity}`);

    return { xpGained, leveledUp, newLevel };
  }, [profile]);

  return useMemo(() => ({
    profile,
    isLoading,
    completeTask,
    addCustomTask,
    getTasks,
    getTasksByDomain,
    getRankInfo,
    getXPProgress,
    lastXPGain,
    lastLevelUp,
  }), [profile, isLoading, completeTask, addCustomTask, getTasks, getTasksByDomain, getRankInfo, getXPProgress, lastXPGain, lastLevelUp]);
});
