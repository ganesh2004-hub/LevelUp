import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Trophy, Medal, Award } from 'lucide-react-native';
import { useGame } from '@/contexts/GameContext';
import { LeaderboardEntry } from '@/types';
import { getRankTier } from '@/utils/xp';

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { userId: '1', username: 'ShadowHunter', level: 42, weeklyXP: 15420, totalXP: 58320, rank: 1, tier: 'S' },
  { userId: '2', username: 'StormBreaker', level: 38, weeklyXP: 14200, totalXP: 45800, rank: 2, tier: 'A' },
  { userId: '3', username: 'PhoenixRise', level: 35, weeklyXP: 13100, totalXP: 38500, rank: 3, tier: 'A' },
  { userId: '4', username: 'CrimsonBlade', level: 32, weeklyXP: 11500, totalXP: 32100, rank: 4, tier: 'S' },
  { userId: '5', username: 'IronWill', level: 30, weeklyXP: 10800, totalXP: 28400, rank: 5, tier: 'A' },
  { userId: '6', username: 'LunarEclipse', level: 28, weeklyXP: 9600, totalXP: 21200, rank: 6, tier: 'A' },
  { userId: '7', username: 'ThunderStrike', level: 25, weeklyXP: 8700, totalXP: 15800, rank: 7, tier: 'A' },
  { userId: '8', username: 'FrostBite', level: 22, weeklyXP: 7500, totalXP: 12300, rank: 8, tier: 'B' },
  { userId: '9', username: 'BlazingFury', level: 20, weeklyXP: 6900, totalXP: 9800, rank: 9, tier: 'B' },
  { userId: '10', username: 'SilentAssassin', level: 18, weeklyXP: 6200, totalXP: 7600, rank: 10, tier: 'B' },
];

export default function LeaderboardScreen() {
  const { profile } = useGame();
  const userRank = getRankTier(profile.totalXP);
  const userPosition = 47;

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
            <Text style={styles.headerTitle}>Weekly Leaderboard</Text>
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.userRankCard}>
            <LinearGradient
              colors={['rgba(0, 217, 255, 0.15)', 'rgba(0, 100, 255, 0.05)']}
              style={styles.userRankGradient}
            >
              <View style={styles.userRankContent}>
                <View style={styles.userRankLeft}>
                  <Text style={styles.userRankPosition}>#{userPosition}</Text>
                  <View style={styles.userRankInfo}>
                    <Text style={styles.userRankName}>{profile.name}</Text>
                    <Text style={styles.userRankTier}>{userRank.name}</Text>
                  </View>
                </View>
                <View style={styles.userRankRight}>
                  <Text style={styles.userRankXP}>{profile.weeklyXP.toLocaleString()}</Text>
                  <Text style={styles.userRankLabel}>Weekly XP</Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.notice}>
            <Text style={styles.noticeText}>
              🔒 Full leaderboard requires backend. Enable it in the header to compete globally!
            </Text>
          </View>

          <ScrollView
            style={styles.leaderboardList}
            contentContainerStyle={styles.leaderboardContent}
            showsVerticalScrollIndicator={false}
          >
            {MOCK_LEADERBOARD.map((entry, index) => (
              <LeaderboardCard key={entry.userId} entry={entry} position={index + 1} />
            ))}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

interface LeaderboardCardProps {
  entry: LeaderboardEntry;
  position: number;
}

function LeaderboardCard({ entry, position }: LeaderboardCardProps) {
  const rankInfo = getRankTier(entry.totalXP);
  
  const getMedalIcon = () => {
    if (position === 1) return <Trophy size={24} color="#FFD700" />;
    if (position === 2) return <Medal size={24} color="#C0C0C0" />;
    if (position === 3) return <Award size={24} color="#CD7F32" />;
    return null;
  };

  const isTopThree = position <= 3;

  return (
    <View style={[
      styles.leaderboardCard,
      isTopThree && styles.leaderboardCardTop
    ]}>
      <LinearGradient
        colors={isTopThree 
          ? ['rgba(255, 215, 0, 0.15)', 'rgba(255, 140, 0, 0.05)']
          : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']
        }
        style={styles.cardGradient}
      >
        <View style={styles.cardLeft}>
          <View style={[
            styles.positionBadge,
            isTopThree && { backgroundColor: 'rgba(255, 215, 0, 0.3)' }
          ]}>
            {getMedalIcon() || <Text style={styles.positionText}>#{position}</Text>}
          </View>
          
          <View style={styles.cardInfo}>
            <Text style={styles.cardUsername}>{entry.username}</Text>
            <View style={styles.cardMeta}>
              <Text style={[styles.cardTier, { color: rankInfo.color }]}>
                {entry.tier} · {rankInfo.name}
              </Text>
              <Text style={styles.cardLevel}>Lvl {entry.level}</Text>
            </View>
          </View>
        </View>

        <View style={styles.cardRight}>
          <Text style={styles.cardXP}>{entry.weeklyXP.toLocaleString()}</Text>
          <Text style={styles.cardXPLabel}>XP</Text>
        </View>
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
  userRankCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden' as const,
    borderWidth: 2,
    borderColor: '#00D9FF',
    ...Platform.select({
      ios: {
        shadowColor: '#00D9FF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  userRankGradient: {
    padding: 16,
  },
  userRankContent: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  userRankLeft: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 16,
  },
  userRankPosition: {
    fontSize: 32,
    color: '#00D9FF',
    fontWeight: '800' as const,
  },
  userRankInfo: {
    gap: 4,
  },
  userRankName: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  userRankTier: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600' as const,
  },
  userRankRight: {
    alignItems: 'flex-end' as const,
    gap: 4,
  },
  userRankXP: {
    fontSize: 24,
    color: '#00D9FF',
    fontWeight: '800' as const,
  },
  userRankLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
  },
  notice: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  noticeText: {
    fontSize: 13,
    color: '#FFD700',
    textAlign: 'center' as const,
    lineHeight: 18,
  },
  leaderboardList: {
    flex: 1,
  },
  leaderboardContent: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 40,
  },
  leaderboardCard: {
    borderRadius: 12,
    overflow: 'hidden' as const,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  leaderboardCardTop: {
    borderColor: 'rgba(255, 215, 0, 0.5)',
    ...Platform.select({
      ios: {
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  cardGradient: {
    padding: 16,
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  cardLeft: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 16,
    flex: 1,
  },
  positionBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  positionText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  cardInfo: {
    gap: 4,
    flex: 1,
  },
  cardUsername: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  cardMeta: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  cardTier: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
  cardLevel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
  },
  cardRight: {
    alignItems: 'flex-end' as const,
    gap: 4,
  },
  cardXP: {
    fontSize: 18,
    color: '#00D9FF',
    fontWeight: '700' as const,
  },
  cardXPLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '600' as const,
  },
});
