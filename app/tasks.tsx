import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Flame, Zap, Crown, Star } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useGame } from '@/contexts/GameContext';
import { Task, TaskDomain } from '@/types';
import { calculateXP } from '@/utils/xp';
import { getMotivationalMessage } from '@/data/motivationalMessages';

const DOMAIN_FILTERS: { label: string; value: TaskDomain | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Study', value: 'study' },
  { label: 'Fitness', value: 'fitness' },
  { label: 'Work', value: 'work' },
  { label: 'Hobby', value: 'hobby' },
  { label: 'Social', value: 'social' },
  { label: 'Health', value: 'health' },
  { label: 'Creative', value: 'creative' },
];

const RARITY_COLORS = {
  common: { bg: 'rgba(139, 139, 139, 0.2)', border: '#8B8B8B', icon: Star },
  rare: { bg: 'rgba(0, 123, 255, 0.2)', border: '#007BFF', icon: Flame },
  epic: { bg: 'rgba(138, 43, 226, 0.2)', border: '#8A2BE2', icon: Zap },
  legendary: { bg: 'rgba(255, 215, 0, 0.2)', border: '#FFD700', icon: Crown },
};

export default function TasksScreen() {
  const { getTasks, getTasksByDomain, completeTask, profile } = useGame();
  const [selectedDomain, setSelectedDomain] = useState<TaskDomain | 'all'>('all');
  const tasks = selectedDomain === 'all' ? getTasks() : getTasksByDomain(selectedDomain);

  const handleCompleteTask = useCallback((task: Task) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    const result = completeTask(task);
    const message = result.leveledUp 
      ? getMotivationalMessage('levelUp')
      : getMotivationalMessage('taskComplete');
    
    console.log(`✨ ${message}`);
    console.log(`Task completed: ${task.title} | XP Gained: ${result.xpGained} | Level Up: ${result.leveledUp}`);
    
    if (result.leveledUp && Platform.OS !== 'web') {
      setTimeout(() => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 300);
    }
  }, [completeTask]);

  return (
    <View style={styles.outerContainer}>
      <LinearGradient
        colors={['#0F0F1E', '#1a1a2e', '#16213e']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <View style={styles.header}>
            <TouchableOpacity 
              onPress={() => router.back()}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <ArrowLeft size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Available Quests</Text>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterContent}
          >
            {DOMAIN_FILTERS.map((filter) => (
              <TouchableOpacity
                key={filter.value}
                onPress={() => setSelectedDomain(filter.value)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.filterChip,
                  selectedDomain === filter.value && styles.filterChipActive
                ]}>
                  <Text style={[
                    styles.filterText,
                    selectedDomain === filter.value && styles.filterTextActive
                  ]}>
                    {filter.label}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView
            style={styles.taskList}
            contentContainerStyle={styles.taskListContent}
            showsVerticalScrollIndicator={false}
          >
            {tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onComplete={handleCompleteTask}
                streakBonus={profile.completedTasks.filter(t => t.taskId === task.id).length}
              />
            ))}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

interface TaskCardProps {
  task: Task;
  onComplete: (task: Task) => void;
  streakBonus: number;
}

function TaskCard({ task, onComplete, streakBonus }: TaskCardProps) {
  const rarityStyle = RARITY_COLORS[task.rarity];
  const RarityIcon = rarityStyle.icon;
  const xpReward = calculateXP(task, streakBonus);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onComplete(task)}
      style={styles.taskCard}
    >
      <View style={[styles.taskCardInner, { borderColor: rarityStyle.border }]}>
        <LinearGradient
          colors={[rarityStyle.bg, 'rgba(0, 0, 0, 0.3)']}
          style={styles.taskGradient}
        >
          <View style={styles.taskHeader}>
            <View style={styles.taskTitleRow}>
              <RarityIcon size={20} color={rarityStyle.border} />
              <Text style={styles.taskTitle}>{task.title}</Text>
            </View>
            <View style={styles.xpBadge}>
              <Text style={styles.xpBadgeText}>+{xpReward} XP</Text>
            </View>
          </View>

          <Text style={styles.taskDescription}>{task.description}</Text>

          <View style={styles.taskMeta}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Effort</Text>
              <View style={styles.effortBar}>
                <View style={[styles.effortFill, { width: `${task.effort}%`, backgroundColor: rarityStyle.border }]} />
              </View>
            </View>

            <View style={styles.metaDivider} />

            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Type</Text>
              <Text style={[styles.metaValue, { color: rarityStyle.border }]}>
                {task.repeatability}
              </Text>
            </View>

            <View style={styles.metaDivider} />

            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Rarity</Text>
              <Text style={[styles.metaValue, { color: rarityStyle.border }]}>
                {task.rarity}
              </Text>
            </View>
          </View>

          {streakBonus > 0 && (
            <View style={styles.streakBadge}>
              <Flame size={14} color="#FF6B6B" />
              <Text style={styles.streakText}>
                Streak x{streakBonus} (+{Math.round(xpReward * streakBonus * 0.1)} bonus XP)
              </Text>
            </View>
          )}
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#0F0F1E',
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  headerTitle: {
    flex: 1,
    fontSize: 24,
    color: '#FFF',
    fontWeight: '700' as const,
    textAlign: 'center' as const,
  },
  headerSpacer: {
    width: 40,
  },
  filterScroll: {
    maxHeight: 50,
  },
  filterContent: {
    paddingHorizontal: 20,
    gap: 12,
    paddingVertical: 8,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  filterChipActive: {
    backgroundColor: '#00D9FF',
    borderColor: '#00D9FF',
  },
  filterText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  filterTextActive: {
    color: '#FFF',
  },
  taskList: {
    flex: 1,
  },
  taskListContent: {
    padding: 20,
    gap: 16,
    paddingBottom: 40,
  },
  taskCard: {
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  taskCardInner: {
    borderRadius: 16,
    overflow: 'hidden' as const,
    borderWidth: 2,
  },
  taskGradient: {
    padding: 16,
    gap: 12,
  },
  taskHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  taskTitleRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '700' as const,
    flex: 1,
  },
  xpBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 217, 255, 0.3)',
    borderWidth: 1,
    borderColor: '#00D9FF',
  },
  xpBadgeText: {
    color: '#00D9FF',
    fontSize: 14,
    fontWeight: '700' as const,
  },
  taskDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
  },
  taskMeta: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
  },
  metaItem: {
    flex: 1,
    gap: 6,
  },
  metaLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '700' as const,
    textTransform: 'capitalize' as const,
  },
  effortBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    overflow: 'hidden' as const,
  },
  effortFill: {
    height: '100%',
    borderRadius: 3,
  },
  metaDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  streakBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    borderWidth: 1,
    borderColor: '#FF6B6B',
    alignSelf: 'flex-start' as const,
  },
  streakText: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: '600' as const,
  },
});
