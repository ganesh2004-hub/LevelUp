import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Target, TrendingUp, Award, Calendar } from 'lucide-react-native';
import { useGame } from '@/contexts/GameContext';

export default function ProfileScreen() {
  const { profile, getRankInfo } = useGame();
  const rankInfo = getRankInfo();

  const totalTasksCompleted = profile.completedTasks.length;
  const uniqueTasksCompleted = new Set(profile.completedTasks.map(t => t.taskId)).size;
  const averageXPPerTask = totalTasksCompleted > 0 
    ? Math.round(profile.totalXP / totalTasksCompleted) 
    : 0;

  const lastWeekTasks = profile.completedTasks.filter(task => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(task.completedAt) >= weekAgo;
  }).length;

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
            <Text style={styles.headerTitle}>Hunter Profile</Text>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.profileHeader}>
              <LinearGradient
                colors={[rankInfo.glowColor, rankInfo.color]}
                style={styles.avatarGradient}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{profile.name.charAt(0).toUpperCase()}</Text>
                </View>
              </LinearGradient>

              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={[styles.profileRank, { color: rankInfo.color }]}>
                {rankInfo.tier} · {rankInfo.name}
              </Text>
            </View>

            <View style={styles.statsGrid}>
              <StatCard
                icon={<Target size={24} color="#00D9FF" />}
                label="Total XP"
                value={profile.totalXP.toLocaleString()}
                color="rgba(0, 217, 255, 0.2)"
              />
              <StatCard
                icon={<TrendingUp size={24} color="#10B981" />}
                label="Level"
                value={profile.level.toString()}
                color="rgba(16, 185, 129, 0.2)"
              />
              <StatCard
                icon={<Award size={24} color="#FFD700" />}
                label="Tasks Done"
                value={totalTasksCompleted.toString()}
                color="rgba(255, 215, 0, 0.2)"
              />
              <StatCard
                icon={<Calendar size={24} color="#FF6B6B" />}
                label="Streak"
                value={`${profile.streakDays} days`}
                color="rgba(255, 107, 107, 0.2)"
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Performance Insights</Text>
              <View style={styles.insightCard}>
                <LinearGradient
                  colors={['rgba(138, 43, 226, 0.15)', 'rgba(75, 0, 130, 0.05)']}
                  style={styles.insightGradient}
                >
                  <InsightRow label="Unique Tasks Completed" value={uniqueTasksCompleted.toString()} />
                  <InsightRow label="Average XP per Task" value={averageXPPerTask.toString()} />
                  <InsightRow label="Tasks This Week" value={lastWeekTasks.toString()} />
                  <InsightRow 
                    label="Weekly XP" 
                    value={profile.weeklyXP.toLocaleString()} 
                    highlight 
                  />
                </LinearGradient>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Achievements</Text>
              {profile.completedTasks.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyStateText}>
                    Complete your first quest to start your journey!
                  </Text>
                </View>
              ) : (
                <View style={styles.achievementsList}>
                  <AchievementBadge
                    title="First Quest"
                    description="Completed your first task"
                    unlocked={totalTasksCompleted >= 1}
                  />
                  <AchievementBadge
                    title="Dedicated Hunter"
                    description="Complete 10 tasks"
                    unlocked={totalTasksCompleted >= 10}
                  />
                  <AchievementBadge
                    title="Streak Master"
                    description="Maintain a 7-day streak"
                    unlocked={profile.streakDays >= 7}
                  />
                  <AchievementBadge
                    title="XP Hoarder"
                    description="Earn 1,000 total XP"
                    unlocked={profile.totalXP >= 1000}
                  />
                  <AchievementBadge
                    title="Rising Star"
                    description="Reach Level 10"
                    unlocked={profile.level >= 10}
                  />
                  <AchievementBadge
                    title="Elite Hunter"
                    description="Reach Level 25"
                    unlocked={profile.level >= 25}
                  />
                </View>
              )}
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <View style={[styles.statCard, { backgroundColor: color }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

interface InsightRowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function InsightRow({ label, value, highlight }: InsightRowProps) {
  return (
    <View style={styles.insightRow}>
      <Text style={[styles.insightLabel, highlight && styles.insightLabelHighlight]}>
        {label}
      </Text>
      <Text style={[styles.insightValue, highlight && styles.insightValueHighlight]}>
        {value}
      </Text>
    </View>
  );
}

interface AchievementBadgeProps {
  title: string;
  description: string;
  unlocked: boolean;
}

function AchievementBadge({ title, description, unlocked }: AchievementBadgeProps) {
  return (
    <View style={[styles.achievementBadge, !unlocked && styles.achievementBadgeLocked]}>
      <View style={[styles.achievementIcon, !unlocked && styles.achievementIconLocked]}>
        <Award size={20} color={unlocked ? '#FFD700' : '#666'} />
      </View>
      <View style={styles.achievementText}>
        <Text style={[styles.achievementTitle, !unlocked && styles.achievementTitleLocked]}>
          {title}
        </Text>
        <Text style={[styles.achievementDescription, !unlocked && styles.achievementDescriptionLocked]}>
          {description}
        </Text>
      </View>
      {unlocked && (
        <View style={styles.unlockedBadge}>
          <Text style={styles.unlockedText}>✓</Text>
        </View>
      )}
    </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 24,
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center' as const,
    gap: 12,
    paddingVertical: 20,
  },
  avatarGradient: {
    padding: 4,
    borderRadius: 64,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#0F0F1E',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  avatarText: {
    fontSize: 48,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  profileName: {
    fontSize: 28,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  profileRank: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  statsGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 16,
    gap: 8,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statIcon: {
    marginBottom: 4,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600' as const,
  },
  statValue: {
    fontSize: 20,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  insightCard: {
    borderRadius: 16,
    overflow: 'hidden' as const,
    borderWidth: 1,
    borderColor: 'rgba(138, 43, 226, 0.3)',
  },
  insightGradient: {
    padding: 16,
    gap: 12,
  },
  insightRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  insightLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500' as const,
  },
  insightLabelHighlight: {
    color: '#FFF',
    fontWeight: '700' as const,
  },
  insightValue: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  insightValueHighlight: {
    color: '#00D9FF',
    fontSize: 18,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center' as const,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  emptyStateText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center' as const,
  },
  achievementsList: {
    gap: 12,
  },
  achievementBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  achievementBadgeLocked: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  achievementIconLocked: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  achievementText: {
    flex: 1,
    gap: 4,
  },
  achievementTitle: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  achievementTitleLocked: {
    color: 'rgba(255, 255, 255, 0.4)',
  },
  achievementDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  achievementDescriptionLocked: {
    color: 'rgba(255, 255, 255, 0.3)',
  },
  unlockedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#10B981',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  unlockedText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700' as const,
  },
});
