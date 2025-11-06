import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Lock } from 'lucide-react-native';
import { router } from 'expo-router';
import { CharacterStage } from '@/data/characterProgression';

interface EvolutionPreviewProps {
  currentStage: CharacterStage;
  nextStage: CharacterStage | null;
  currentLevel: number;
}

export default function EvolutionPreview({ currentStage, nextStage, currentLevel }: EvolutionPreviewProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [pulseAnim, glowAnim]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push('/evolution')}
      style={styles.container}
    >
      <LinearGradient
        colors={[currentStage.color + '33', currentStage.color + '11', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Animated.View style={[styles.glowEffect, { opacity: glowOpacity, backgroundColor: currentStage.glowColor + '22' }]} />
        
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TrendingUp size={20} color={currentStage.glowColor} />
            <Text style={styles.headerTitle}>Life Evolution</Text>
          </View>
          <View style={[styles.levelBadge, { backgroundColor: currentStage.glowColor }]}>
            <Text style={styles.levelBadgeText}>Lv {currentStage.level}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.currentStageSection}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <Text style={styles.stageEmoji}>{currentStage.emoji}</Text>
            </Animated.View>
            <View style={styles.stageInfo}>
              <Text style={[styles.stageTitle, { color: currentStage.glowColor }]}>
                {currentStage.title}
              </Text>
              <Text style={styles.stageDescription} numberOfLines={2}>
                {currentStage.description}
              </Text>
              <Text style={styles.environmentText}>
                📍 {currentStage.environment}
              </Text>
            </View>
          </View>

          {nextStage && (
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Next</Text>
              <View style={styles.dividerLine} />
            </View>
          )}

          {nextStage && (
            <View style={styles.nextStageSection}>
              <View style={styles.lockedEmoji}>
                <Text style={styles.nextStageEmoji}>{nextStage.emoji}</Text>
                <View style={styles.lockOverlay}>
                  <Lock size={16} color="#FFD700" />
                </View>
              </View>
              <View style={styles.nextStageInfo}>
                <Text style={styles.nextStageTitle}>{nextStage.title}</Text>
                <Text style={styles.nextStageLevelReq}>
                  Unlock at Level {nextStage.level}
                </Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { 
                          width: `${(currentLevel / nextStage.level) * 100}%`,
                          backgroundColor: currentStage.glowColor
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.progressText}>
                    {nextStage.level - currentLevel} levels away
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Tap to view full evolution timeline</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden' as const,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  gradient: {
    padding: 20,
  },
  glowEffect: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  headerTitle: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  levelBadgeText: {
    fontSize: 12,
    color: '#000',
    fontWeight: '800' as const,
  },
  content: {
    gap: 16,
  },
  currentStageSection: {
    flexDirection: 'row' as const,
    gap: 16,
    alignItems: 'center' as const,
  },
  stageEmoji: {
    fontSize: 64,
  },
  stageInfo: {
    flex: 1,
    gap: 4,
  },
  stageTitle: {
    fontSize: 20,
    fontWeight: '800' as const,
  },
  stageDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 18,
  },
  environmentText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
    marginTop: 4,
  },
  divider: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dividerText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
  },
  nextStageSection: {
    flexDirection: 'row' as const,
    gap: 16,
    alignItems: 'center' as const,
  },
  lockedEmoji: {
    position: 'relative' as const,
  },
  nextStageEmoji: {
    fontSize: 48,
    opacity: 0.5,
  },
  lockOverlay: {
    position: 'absolute' as const,
    top: '50%' as const,
    left: '50%' as const,
    transform: [{ translateX: -8 }, { translateY: -8 }],
  },
  nextStageInfo: {
    flex: 1,
    gap: 6,
  },
  nextStageTitle: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: '700' as const,
  },
  nextStageLevelReq: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500' as const,
  },
  progressContainer: {
    gap: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    overflow: 'hidden' as const,
  },
  progressFill: {
    height: '100%' as const,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '600' as const,
  },
  footer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  footerText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center' as const,
    fontWeight: '500' as const,
  },
});
