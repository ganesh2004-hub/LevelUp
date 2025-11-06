import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { ArrowLeft, Lock, CheckCircle2, Sparkles, Zap } from 'lucide-react-native';
import { useGame } from '@/contexts/GameContext';
import { CharacterStage, getCharacterStage, getNextCharacterStage, getUnlockedStages, getNextUnlockedStage } from '@/data/characterProgression';
import AnimatedBackground from '@/components/AnimatedBackground';
import StoryModal from '@/components/StoryModal';

export default function EvolutionScreen() {
  const { profile } = useGame();
  const currentStage = getCharacterStage(profile.level);
  const nextStage = getNextCharacterStage(profile.level);
  const unlockedStages = getUnlockedStages(profile.level);
  const nextUnlockedStage = getNextUnlockedStage(profile.level);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const [selectedStage, setSelectedStage] = useState<CharacterStage | null>(null);
  const [storyModalVisible, setStoryModalVisible] = useState(false);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: true,
      })
    ).start();
  }, [scaleAnim, rotateAnim]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handleStagePress = (stage: CharacterStage) => {
    setSelectedStage(stage);
    setStoryModalVisible(true);
  };

  return (
    <View style={styles.outerContainer}>
      <AnimatedBackground 
        gradientColors={currentStage.backgroundGradient}
        glowColor={currentStage.glowColor}
        particleType={currentStage.particles}
      />
      <View style={styles.gradient}>
        <SafeAreaView style={styles.container} edges={['top']}>
          <View style={styles.header}>
            <TouchableOpacity 
              onPress={() => router.back()}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <ArrowLeft size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Life Evolution</Text>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.currentStageCard}>
              <LinearGradient
                colors={[currentStage.color + '44', currentStage.color + '11']}
                style={styles.currentStageGradient}
              >
                <View style={styles.currentStageHeader}>
                  <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    <Text style={styles.currentStageEmoji}>{currentStage.emoji}</Text>
                  </Animated.View>
                  <View style={styles.currentStageInfo}>
                    <View style={styles.currentStageLabelsRow}>
                      <Text style={styles.currentStageLabel}>Current Stage</Text>
                      <View style={[styles.stageBadge, { backgroundColor: currentStage.glowColor }]}>
                        <Zap size={12} color="#000" />
                        <Text style={styles.stageBadgeText}>Active</Text>
                      </View>
                    </View>
                    <Text style={styles.currentStageTitle}>{currentStage.title}</Text>
                    <Text style={[styles.currentStageLevel, { color: currentStage.glowColor }]}>Level {currentStage.level}</Text>
                  </View>
                </View>

                <Text style={styles.currentStageDescription}>{currentStage.description}</Text>

                <View style={[styles.environmentCard, { borderColor: currentStage.glowColor + '44' }]}>
                  <Animated.View style={{ transform: [{ rotate: spin }] }}>
                    <Text style={styles.environmentIcon}>🌍</Text>
                  </Animated.View>
                  <View style={styles.environmentInfo}>
                    <Text style={styles.environmentLabel}>Environment</Text>
                    <Text style={[styles.environmentValue, { color: currentStage.glowColor }]}>{currentStage.environment}</Text>
                  </View>
                </View>

                {currentStage.items.length > 0 && (
                  <View style={styles.itemsSection}>
                    <Text style={styles.itemsLabel}>Possessions</Text>
                    <View style={styles.itemsGrid}>
                      {currentStage.items.map((item, index) => (
                        <View key={index} style={[styles.itemChip, { borderColor: currentStage.color }]}>
                          <CheckCircle2 size={14} color={currentStage.color} />
                          <Text style={[styles.itemText, { color: currentStage.color }]}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </LinearGradient>
            </View>

            {nextStage && (
              <View style={styles.nextStageCard}>
                <View style={styles.nextStageHeader}>
                  <Sparkles size={20} color="#FFD700" />
                  <Text style={styles.nextStageLabel}>Next Evolution</Text>
                </View>

                <LinearGradient
                  colors={['rgba(255, 215, 0, 0.1)', 'rgba(255, 215, 0, 0.05)']}
                  style={styles.nextStageContent}
                >
                  <View style={styles.nextStageTop}>
                    <Text style={styles.nextStageEmoji}>{nextStage.emoji}</Text>
                    <View style={styles.nextStageInfo}>
                      <Text style={styles.nextStageTitle}>{nextStage.title}</Text>
                      <Text style={styles.nextStageLevelReq}>Unlock at Level {nextStage.level}</Text>
                      <Text style={styles.levelsToGo}>
                        {nextStage.level - profile.level} levels to go
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.nextStageDescription}>{nextStage.description}</Text>

                  {nextStage.items.length > 0 && (
                    <View style={styles.nextItemsSection}>
                      <Text style={styles.nextItemsLabel}>New Possessions</Text>
                      <View style={styles.nextItemsGrid}>
                        {nextStage.items.map((item, index) => (
                          <View key={index} style={styles.nextItemChip}>
                            <Lock size={12} color="rgba(255, 255, 255, 0.5)" />
                            <Text style={styles.nextItemText}>{item}</Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}
                </LinearGradient>
              </View>
            )}

            <View style={styles.timelineSection}>
              <Text style={styles.timelineTitle}>Evolution Journey</Text>
              <Text style={styles.timelineSubtitle}>Tap any unlocked stage to relive its story</Text>

              <View style={styles.stagesGrid}>
                {unlockedStages.map((stage, index) => (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.8}
                    onPress={() => handleStagePress(stage)}
                    style={styles.stageCard}
                  >
                    <LinearGradient
                      colors={[stage.color + '44', stage.color + '11']}
                      style={styles.stageCardGradient}
                    >
                      <View style={styles.stageImageContainer}>
                        <Image
                          source={{ uri: stage.humanImage }}
                          style={styles.stageImage}
                          contentFit="cover"
                          transition={300}
                        />
                        <LinearGradient
                          colors={['transparent', 'rgba(0,0,0,0.9)']}
                          style={styles.stageImageOverlay}
                        />
                        <View style={[styles.unlockedBadge, { backgroundColor: stage.glowColor }]}>
                          <CheckCircle2 size={14} color="#000" />
                        </View>
                      </View>
                      <View style={styles.stageCardInfo}>
                        <Text style={styles.stageCardEmoji}>{stage.emoji}</Text>
                        <Text style={[styles.stageCardTitle, { color: stage.glowColor }]} numberOfLines={1}>
                          {stage.title}
                        </Text>
                        <Text style={styles.stageCardLevel}>Level {stage.level}</Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}

                {nextUnlockedStage && (
                  <View style={styles.stageCard}>
                    <LinearGradient
                      colors={['rgba(255, 215, 0, 0.2)', 'rgba(255, 215, 0, 0.05)']}
                      style={styles.stageCardGradient}
                    >
                      <View style={styles.stageImageContainer}>
                        <Image
                          source={{ uri: nextUnlockedStage.humanImage }}
                          style={[styles.stageImage, styles.lockedImage]}
                          contentFit="cover"
                          transition={300}
                        />
                        <LinearGradient
                          colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.95)']}
                          style={styles.stageImageOverlay}
                        />
                        <View style={styles.lockedBadge}>
                          <Lock size={14} color="#FFD700" />
                        </View>
                      </View>
                      <View style={styles.stageCardInfo}>
                        <Text style={styles.stageCardEmoji}>{nextUnlockedStage.emoji}</Text>
                        <Text style={styles.lockedStageTitle} numberOfLines={1}>
                          {nextUnlockedStage.title}
                        </Text>
                        <Text style={styles.lockedStageLevel}>
                          Unlock at Level {nextUnlockedStage.level}
                        </Text>
                      </View>
                    </LinearGradient>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.motivationCard}>
              <Text style={styles.motivationText}>
                Every task you complete brings you closer to the next evolution. Keep pushing forward!
              </Text>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>

      <StoryModal
        visible={storyModalVisible}
        stage={selectedStage}
        onClose={() => {
          setStoryModalVisible(false);
          setSelectedStage(null);
        }}
      />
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
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 24,
    paddingBottom: 40,
  },
  currentStageCard: {
    borderRadius: 20,
    overflow: 'hidden' as const,
    borderWidth: 2,
    borderColor: 'rgba(0, 217, 255, 0.5)',
    ...Platform.select({
      ios: {
        shadowColor: '#00D9FF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  currentStageGradient: {
    padding: 24,
    gap: 20,
  },
  currentStageHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 16,
  },
  currentStageEmoji: {
    fontSize: 72,
  },
  currentStageInfo: {
    flex: 1,
    gap: 4,
  },
  currentStageLabelsRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
  },
  stageBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  stageBadgeText: {
    fontSize: 10,
    color: '#000',
    fontWeight: '700' as const,
    textTransform: 'uppercase' as const,
  },
  currentStageLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  currentStageTitle: {
    fontSize: 28,
    color: '#FFF',
    fontWeight: '800' as const,
  },
  currentStageLevel: {
    fontSize: 14,
    color: '#00D9FF',
    fontWeight: '600' as const,
  },
  currentStageDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 24,
  },
  environmentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
    borderWidth: 2,
  },
  environmentIcon: {
    fontSize: 32,
  },
  environmentInfo: {
    flex: 1,
    gap: 4,
  },
  environmentLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
  },
  environmentValue: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  itemsSection: {
    gap: 12,
  },
  itemsLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '700' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  itemsGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: 8,
  },
  itemChip: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
  },
  itemText: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
  nextStageCard: {
    gap: 12,
  },
  nextStageHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  nextStageLabel: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: '700' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  nextStageContent: {
    borderRadius: 16,
    padding: 20,
    gap: 16,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  nextStageTop: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 16,
  },
  nextStageEmoji: {
    fontSize: 56,
    opacity: 0.7,
  },
  nextStageInfo: {
    flex: 1,
    gap: 4,
  },
  nextStageTitle: {
    fontSize: 22,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  nextStageLevelReq: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600' as const,
  },
  levelsToGo: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500' as const,
  },
  nextStageDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
  },
  nextItemsSection: {
    gap: 10,
  },
  nextItemsLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '700' as const,
    textTransform: 'uppercase' as const,
  },
  nextItemsGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: 8,
  },
  nextItemChip: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  nextItemText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
  },
  timelineSection: {
    gap: 12,
  },
  timelineTitle: {
    fontSize: 20,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  timelineSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
  },
  timeline: {
    gap: 16,
  },
  timelineItem: {
    flexDirection: 'row' as const,
    gap: 16,
  },
  timelineLeft: {
    alignItems: 'center' as const,
  },
  timelineCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  timelineCircleUnlocked: {
    backgroundColor: 'rgba(0, 217, 255, 0.2)',
    borderColor: '#00D9FF',
  },
  timelineCircleCurrent: {
    borderWidth: 3,
    ...Platform.select({
      ios: {
        shadowColor: '#00D9FF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  timelineEmoji: {
    fontSize: 24,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 4,
  },
  timelineLineUnlocked: {
    backgroundColor: '#00D9FF',
  },
  timelineContent: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 8,
  },
  timelineContentUnlocked: {
    backgroundColor: 'rgba(0, 217, 255, 0.1)',
    borderColor: 'rgba(0, 217, 255, 0.3)',
  },
  timelineHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  timelineItemTitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '700' as const,
    flex: 1,
  },
  timelineItemTitleUnlocked: {
    color: '#FFF',
  },
  timelineItemLevel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.4)',
    fontWeight: '600' as const,
  },
  timelineItemLevelUnlocked: {
    color: '#00D9FF',
  },
  timelineItemDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.4)',
    lineHeight: 18,
  },
  timelineItemDescriptionUnlocked: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  motivationCard: {
    backgroundColor: 'rgba(138, 43, 226, 0.2)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(138, 43, 226, 0.4)',
  },
  motivationText: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22,
    textAlign: 'center' as const,
    fontStyle: 'italic' as const,
  },
  stagesGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: 16,
  },
  stageCard: {
    width: '47%' as const,
    borderRadius: 16,
    overflow: 'hidden' as const,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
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
  stageCardGradient: {
    padding: 0,
  },
  stageImageContainer: {
    position: 'relative' as const,
    width: '100%' as const,
    height: 140,
  },
  stageImage: {
    width: '100%' as const,
    height: '100%' as const,
  },
  lockedImage: {
    opacity: 0.4,
  },
  stageImageOverlay: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%' as const,
  },
  unlockedBadge: {
    position: 'absolute' as const,
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  lockedBadge: {
    position: 'absolute' as const,
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderWidth: 1,
    borderColor: '#FFD700',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  stageCardInfo: {
    padding: 12,
    gap: 4,
    alignItems: 'center' as const,
  },
  stageCardEmoji: {
    fontSize: 32,
  },
  stageCardTitle: {
    fontSize: 14,
    fontWeight: '700' as const,
    textAlign: 'center' as const,
  },
  stageCardLevel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
  },
  lockedStageTitle: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '700' as const,
    textAlign: 'center' as const,
  },
  lockedStageLevel: {
    fontSize: 11,
    color: 'rgba(255, 215, 0, 0.7)',
    fontWeight: '600' as const,
    textAlign: 'center' as const,
  },
});
