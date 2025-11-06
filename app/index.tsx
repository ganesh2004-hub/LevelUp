import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Swords, Trophy, User, Target, TrendingUp, Plus } from 'lucide-react-native';
import { useGame } from '@/contexts/GameContext';
import XPBar from '@/components/XPBar';
import RankBadge from '@/components/RankBadge';
import XPGainAnimation from '@/components/XPGainAnimation';
import LevelUpModal from '@/components/LevelUpModal';
import EvolutionPreview from '@/components/EvolutionPreview';
import { getCharacterStage, getNextCharacterStage } from '@/data/characterProgression';

export default function DashboardScreen() {
  const { profile, isLoading, getRankInfo, getXPProgress, lastXPGain, lastLevelUp } = useGame();
  const rankInfo = getRankInfo();
  const xpProgress = getXPProgress();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const currentStage = getCharacterStage(profile.level);
  const nextStage = getNextCharacterStage(profile.level);

  useEffect(() => {
    if (lastLevelUp !== null) {
      setShowLevelUp(true);
    }
  }, [lastLevelUp]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.outerContainer}>
      <XPGainAnimation xp={lastXPGain || 0} visible={lastXPGain !== null} />
      <LevelUpModal 
        visible={showLevelUp} 
        level={lastLevelUp || profile.level} 
        onClose={() => setShowLevelUp(false)} 
      />
      <LinearGradient
        colors={['#0F0F1E', '#1a1a2e', '#16213e']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <Text style={styles.greeting}>Welcome Back,</Text>
              <Text style={styles.username}>{profile.name}</Text>
            </View>

            <View style={styles.characterCard}>
              <LinearGradient
                colors={['rgba(0, 217, 255, 0.1)', 'rgba(0, 100, 255, 0.05)']}
                style={styles.cardGradient}
              >
                <View style={styles.levelBadge}>
                  <Text style={styles.levelLabel}>LEVEL</Text>
                  <Text style={styles.levelNumber}>{profile.level}</Text>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Target size={20} color="#00D9FF" />
                    <Text style={styles.statLabel}>Total XP</Text>
                    <Text style={styles.statValue}>{profile.totalXP.toLocaleString()}</Text>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.statItem}>
                    <Trophy size={20} color="#FFD700" />
                    <Text style={styles.statLabel}>Weekly XP</Text>
                    <Text style={styles.statValue}>{profile.weeklyXP.toLocaleString()}</Text>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.statItem}>
                    <Swords size={20} color="#FF6B6B" />
                    <Text style={styles.statLabel}>Streak</Text>
                    <Text style={styles.statValue}>{profile.streakDays} days</Text>
                  </View>
                </View>

                <View style={styles.xpSection}>
                  <Text style={styles.sectionTitle}>Progress to Level {profile.level + 1}</Text>
                  <XPBar 
                    currentXP={xpProgress.currentLevelXP}
                    neededXP={xpProgress.neededXP}
                    progress={xpProgress.progress}
                    color="#00D9FF"
                    glowColor="#7DD3FC"
                  />
                </View>
              </LinearGradient>
            </View>

            <View style={styles.rankSection}>
              <Text style={styles.sectionTitle}>Current Rank</Text>
              <RankBadge rankInfo={rankInfo} />
            </View>

            <EvolutionPreview 
              currentStage={currentStage}
              nextStage={nextStage}
              currentLevel={profile.level}
            />

            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/add-task')}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Plus size={32} color="#FFF" />
                  <Text style={styles.actionTitle}>Log Task</Text>
                  <Text style={styles.actionSubtitle}>What did you accomplish?</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/evolution')}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#F59E0B', '#D97706']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <TrendingUp size={32} color="#FFF" />
                  <Text style={styles.actionTitle}>Life Evolution</Text>
                  <Text style={styles.actionSubtitle}>See your progress</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/tasks')}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#00D9FF', '#0066FF']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Swords size={32} color="#FFF" />
                  <Text style={styles.actionTitle}>Hunt Tasks</Text>
                  <Text style={styles.actionSubtitle}>Preset quests</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/leaderboard')}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#FFD700', '#FF8C00']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Trophy size={32} color="#FFF" />
                  <Text style={styles.actionTitle}>Leaderboard</Text>
                  <Text style={styles.actionSubtitle}>Compete globally</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/profile')}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#9333EA', '#6B21A8']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <User size={32} color="#FFF" />
                  <Text style={styles.actionTitle}>Profile</Text>
                  <Text style={styles.actionSubtitle}>View achievements</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {profile.completedTasks.length === 0 && (
              <View style={styles.welcomeMessage}>
                <Text style={styles.welcomeTitle}>Ready to Begin Your Journey?</Text>
                <Text style={styles.welcomeText}>
                  Complete tasks to earn XP, level up, and climb the ranks. Every quest brings you closer to becoming a Mythic Hunter!
                </Text>
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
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
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0F0F1E',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  loadingText: {
    color: '#FFF',
    fontSize: 18,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 24,
    paddingBottom: 40,
  },
  header: {
    gap: 4,
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500' as const,
  },
  username: {
    fontSize: 32,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  characterCard: {
    borderRadius: 20,
    overflow: 'hidden' as const,
    borderWidth: 1,
    borderColor: 'rgba(0, 217, 255, 0.3)',
  },
  cardGradient: {
    padding: 20,
    gap: 20,
  },
  levelBadge: {
    alignSelf: 'center' as const,
    alignItems: 'center' as const,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 217, 255, 0.2)',
    borderWidth: 2,
    borderColor: '#00D9FF',
    shadowColor: '#00D9FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  levelLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600' as const,
    letterSpacing: 2,
  },
  levelNumber: {
    fontSize: 48,
    color: '#00D9FF',
    fontWeight: '800' as const,
    marginTop: -4,
  },
  statsRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-around' as const,
    alignItems: 'center' as const,
  },
  statItem: {
    alignItems: 'center' as const,
    gap: 6,
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500' as const,
  },
  statValue: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  xpSection: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  rankSection: {
    gap: 12,
    alignItems: 'center' as const,
  },
  actionsGrid: {
    gap: 16,
  },
  actionButton: {
    borderRadius: 16,
    overflow: 'hidden' as const,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  actionGradient: {
    padding: 24,
    alignItems: 'center' as const,
    gap: 8,
  },
  actionTitle: {
    fontSize: 20,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  actionSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500' as const,
  },
  welcomeMessage: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  welcomeTitle: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  welcomeText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
  },
});
