import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Platform, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useGame } from '@/contexts/GameContext';
import { generateObject } from '@rork/toolkit-sdk';
import { z } from 'zod';

const TaskAnalysisSchema = z.object({
  category: z.enum(['study', 'fitness', 'work', 'hobby', 'social', 'health', 'creative', 'chore', 'other']),
  effort: z.number().min(1).max(100).describe('Effort level from 1-100 based on task difficulty and time'),
  rarity: z.enum(['common', 'rare', 'epic', 'legendary']).describe('Task rarity based on significance'),
  xp: z.number().describe('XP reward for this task'),
  encouragement: z.string().describe('Short motivational message for completing this task'),
});

type TaskAnalysis = z.infer<typeof TaskAnalysisSchema>;

export default function AddTaskScreen() {
  const { addCustomTask } = useGame();
  const [taskInput, setTaskInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<TaskAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeTask = async () => {
    if (!taskInput.trim()) return;

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await generateObject({
        messages: [
          {
            role: 'user',
            content: `Analyze this real-life task and assign appropriate values: "${taskInput}"
            
Consider:
- Effort: 1-10 for very easy (5min task), 20-30 for easy tasks, 40-60 for moderate tasks, 70-90 for hard tasks, 95-100 for extremely challenging
- Rarity: common (everyday tasks), rare (weekly goals), epic (significant achievements), legendary (life-changing accomplishments)
- XP formula: round(10 × (effort/10)^1.15 × rarity_multiplier), where common=1.0, rare=1.5, epic=2.0, legendary=2.5
- Category: what domain best fits this task
- Encouragement: A short, inspiring message (max 10 words)

Examples:
- "washed my clothes" → effort: 15, rarity: common, xp: 17
- "1 hour gym session" → effort: 60, rarity: epic, xp: 154
- "completed a major project" → effort: 85, rarity: legendary, xp: 456`,
          },
        ],
        schema: TaskAnalysisSchema,
      });

      setAnalysis(result);
      console.log('Task analyzed:', result);
    } catch (err) {
      console.error('Failed to analyze task:', err);
      setError('Failed to analyze task. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleConfirm = () => {
    if (!analysis) return;

    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    addCustomTask(taskInput, analysis.xp, analysis.category, analysis.rarity);
    
    router.back();
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#8B8B8B';
      case 'rare': return '#007BFF';
      case 'epic': return '#8A2BE2';
      case 'legendary': return '#FFD700';
      default: return '#8B8B8B';
    }
  };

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
            <Text style={styles.headerTitle}>Log Your Task</Text>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>What did you accomplish?</Text>
              <Text style={styles.infoText}>
                Enter any real-life task you completed. Our AI will analyze it and reward you with XP!
              </Text>
            </View>

            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Task Description</Text>
              <TextInput
                style={styles.input}
                value={taskInput}
                onChangeText={setTaskInput}
                placeholder="e.g., I washed my clothes, Went for a 5km run..."
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />

              {!analysis && (
                <TouchableOpacity
                  style={[styles.analyzeButton, !taskInput.trim() && styles.buttonDisabled]}
                  onPress={analyzeTask}
                  disabled={isAnalyzing || !taskInput.trim()}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={taskInput.trim() ? ['#00D9FF', '#0066FF'] : ['#666', '#444']}
                    style={styles.buttonGradient}
                  >
                    {isAnalyzing ? (
                      <>
                        <ActivityIndicator color="#FFF" />
                        <Text style={styles.buttonText}>Analyzing...</Text>
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} color="#FFF" />
                        <Text style={styles.buttonText}>Analyze Task</Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>

            {error && (
              <View style={styles.errorCard}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {analysis && (
              <View style={styles.resultCard}>
                <View style={styles.resultHeader}>
                  <Text style={styles.resultTitle}>Task Analysis</Text>
                  <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(analysis.rarity) + '33', borderColor: getRarityColor(analysis.rarity) }]}>
                    <Text style={[styles.rarityText, { color: getRarityColor(analysis.rarity) }]}>
                      {analysis.rarity.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.xpRewardCard}>
                  <Text style={styles.xpLabel}>XP Reward</Text>
                  <Text style={styles.xpValue}>+{analysis.xp}</Text>
                </View>

                <View style={styles.statsGrid}>
                  <View style={styles.statBox}>
                    <Text style={styles.statLabel}>Category</Text>
                    <Text style={styles.statValue}>{analysis.category}</Text>
                  </View>
                  <View style={styles.statBox}>
                    <Text style={styles.statLabel}>Effort</Text>
                    <Text style={styles.statValue}>{analysis.effort}/100</Text>
                  </View>
                </View>

                <View style={styles.encouragementCard}>
                  <Sparkles size={16} color="#FFD700" />
                  <Text style={styles.encouragementText}>{analysis.encouragement}</Text>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.retryButton}
                    onPress={() => setAnalysis(null)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.retryText}>Re-analyze</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={handleConfirm}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={['#10B981', '#059669']}
                      style={styles.confirmGradient}
                    >
                      <CheckCircle2 size={20} color="#FFF" />
                      <Text style={styles.confirmText}>Confirm & Earn XP</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <View style={styles.examplesCard}>
              <Text style={styles.examplesTitle}>Example Tasks</Text>
              <Text style={styles.exampleText}>• Studied for 2 hours</Text>
              <Text style={styles.exampleText}>• Completed morning workout</Text>
              <Text style={styles.exampleText}>• Finished work presentation</Text>
              <Text style={styles.exampleText}>• Cooked a healthy meal</Text>
              <Text style={styles.exampleText}>• Called mom and had a chat</Text>
            </View>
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
    gap: 20,
    paddingBottom: 40,
  },
  infoCard: {
    backgroundColor: 'rgba(0, 217, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 217, 255, 0.3)',
    gap: 8,
  },
  infoTitle: {
    fontSize: 18,
    color: '#00D9FF',
    fontWeight: '700' as const,
  },
  infoText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
  },
  inputSection: {
    gap: 12,
  },
  inputLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    color: '#FFF',
    fontSize: 16,
    minHeight: 120,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  analyzeButton: {
    borderRadius: 12,
    overflow: 'hidden' as const,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonGradient: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    gap: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700' as const,
  },
  errorCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    textAlign: 'center' as const,
  },
  resultCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 16,
  },
  resultHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  resultTitle: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '700' as const,
  },
  rarityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  rarityText: {
    fontSize: 12,
    fontWeight: '700' as const,
  },
  xpRewardCard: {
    backgroundColor: 'rgba(0, 217, 255, 0.2)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center' as const,
    borderWidth: 2,
    borderColor: '#00D9FF',
  },
  xpLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600' as const,
  },
  xpValue: {
    fontSize: 48,
    color: '#00D9FF',
    fontWeight: '800' as const,
  },
  statsGrid: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
  },
  statValue: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '700' as const,
    textTransform: 'capitalize' as const,
  },
  encouragementCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  encouragementText: {
    flex: 1,
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600' as const,
    fontStyle: 'italic' as const,
  },
  actionButtons: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  retryButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  retryText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  confirmButton: {
    flex: 2,
    borderRadius: 12,
    overflow: 'hidden' as const,
  },
  confirmGradient: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    gap: 8,
  },
  confirmText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700' as const,
  },
  examplesCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  examplesTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  exampleText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: 20,
  },
});
