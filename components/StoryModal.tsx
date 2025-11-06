import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { X, Sparkles } from 'lucide-react-native';
import { Image } from 'expo-image';
import { CharacterStage } from '@/data/characterProgression';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface StoryModalProps {
  visible: boolean;
  stage: CharacterStage | null;
  onClose: () => void;
}

export default function StoryModal({ visible, stage, onClose }: StoryModalProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const textFadeAnim = useRef(new Animated.Value(0)).current;

  const animateTextIn = useCallback(() => {
    textFadeAnim.setValue(0);
    Animated.timing(textFadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [textFadeAnim]);

  const handleClose = useCallback(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
      setCurrentStepIndex(0);
    });
  }, [fadeAnim, scaleAnim, onClose]);

  useEffect(() => {
    if (visible && stage) {
      setCurrentStepIndex(0);
      
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();

      animateTextIn();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      textFadeAnim.setValue(0);
    }
  }, [visible, stage, fadeAnim, scaleAnim, textFadeAnim, animateTextIn]);

  useEffect(() => {
    if (!visible || !stage) return;

    if (currentStepIndex < stage.storySteps.length) {
      const step = stage.storySteps[currentStepIndex];
      const timer = setTimeout(() => {
        Animated.timing(textFadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          if (currentStepIndex < stage.storySteps.length - 1) {
            setCurrentStepIndex(currentStepIndex + 1);
            animateTextIn();
          } else {
            setTimeout(() => {
              handleClose();
            }, 1000);
          }
        });
      }, step.duration);

      return () => clearTimeout(timer);
    }
  }, [currentStepIndex, visible, stage, textFadeAnim, animateTextIn, handleClose]);

  if (!stage) return null;

  const currentStep = stage.storySteps[currentStepIndex];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <View style={styles.modalOverlay}>
        <LinearGradient
          colors={stage.backgroundGradient as [string, string, ...string[]]}
          style={styles.gradient}
        >
          <Animated.View
            style={[
              styles.contentContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
              activeOpacity={0.7}
            >
              <View style={[styles.closeButtonInner, { backgroundColor: stage.color + '44' }]}>
                <X size={24} color="#FFF" />
              </View>
            </TouchableOpacity>

            <View style={styles.imageContainer}>
              <Image
                source={{ uri: stage.humanImage }}
                style={styles.humanImage}
                contentFit="cover"
                transition={800}
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)', 'rgba(0,0,0,0.95)']}
                style={styles.imageOverlay}
              />
            </View>

            <View style={styles.storyContent}>
              <View style={styles.stageHeader}>
                <Text style={styles.stageEmoji}>{stage.emoji}</Text>
                <View style={styles.stageInfo}>
                  <Text style={[styles.stageTitle, { color: stage.glowColor }]}>
                    {stage.title}
                  </Text>
                  <Text style={styles.stageLevel}>Level {stage.level}</Text>
                </View>
              </View>

              <Animated.View
                style={[
                  styles.textContainer,
                  { opacity: textFadeAnim },
                ]}
              >
                <Text style={styles.storyText}>{currentStep?.text}</Text>
              </Animated.View>

              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  {stage.storySteps.map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.progressDot,
                        index <= currentStepIndex && { backgroundColor: stage.glowColor },
                        index > currentStepIndex && { backgroundColor: 'rgba(255,255,255,0.2)' },
                      ]}
                    />
                  ))}
                </View>
                <View style={styles.stepIndicator}>
                  <Sparkles size={16} color={stage.glowColor} />
                  <Text style={styles.stepText}>
                    Step {currentStepIndex + 1} of {stage.storySteps.length}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>
        </LinearGradient>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  gradient: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute' as const,
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20,
    zIndex: 100,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  closeButtonInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.6,
    position: 'relative' as const,
  },
  humanImage: {
    width: '100%' as const,
    height: '100%' as const,
  },
  imageOverlay: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%' as const,
  },
  storyContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
    justifyContent: 'space-between' as const,
  },
  stageHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 16,
    marginBottom: 32,
  },
  stageEmoji: {
    fontSize: 56,
  },
  stageInfo: {
    flex: 1,
    gap: 4,
  },
  stageTitle: {
    fontSize: 28,
    fontWeight: '800' as const,
  },
  stageLevel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600' as const,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  storyText: {
    fontSize: 24,
    color: '#FFF',
    textAlign: 'center' as const,
    lineHeight: 36,
    fontWeight: '600' as const,
    fontStyle: 'italic' as const,
    paddingHorizontal: 20,
  },
  progressContainer: {
    gap: 16,
    alignItems: 'center' as const,
  },
  progressBar: {
    flexDirection: 'row' as const,
    gap: 8,
    alignItems: 'center' as const,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stepIndicator: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  stepText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600' as const,
  },
});
