import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Modal, Animated, TouchableOpacity, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { getCharacterStage } from '@/data/characterProgression';

interface LevelUpModalProps {
  visible: boolean;
  level: number;
  onClose: () => void;
}

export default function LevelUpModal({ visible, level, onClose }: LevelUpModalProps) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const characterStage = getCharacterStage(level);
  const isEvolutionLevel = characterStage.level === level && level > 0;

  useEffect(() => {
    if (visible) {
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }

      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      scaleAnim.setValue(0);
      rotateAnim.setValue(0);
      pulseAnim.setValue(1);
    }
  }, [visible, scaleAnim, rotateAnim, pulseAnim]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.modalContent,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <LinearGradient
            colors={['#FFD700', '#FF8C00', '#FF6B00']}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <TouchableOpacity style={styles.closeButton} onPress={onClose} activeOpacity={0.7}>
              <X size={24} color="#FFF" />
            </TouchableOpacity>

            <Animated.View style={[styles.iconContainer, { transform: [{ rotate: spin }] }]}>
              <Sparkles size={64} color="#FFF" />
            </Animated.View>

            <Text style={styles.title}>LEVEL UP!</Text>

            <Animated.View style={[styles.levelContainer, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={styles.levelNumber}>{level}</Text>
            </Animated.View>

            {isEvolutionLevel ? (
              <>
                <View style={styles.evolutionBadge}>
                  <Text style={styles.evolutionEmoji}>{characterStage.emoji}</Text>
                </View>
                <Text style={styles.evolutionTitle}>{characterStage.title}</Text>
                <Text style={styles.message}>
                  Evolution Unlocked!
                </Text>
                <Text style={styles.subMessage}>
                  {characterStage.description}
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.message}>
                  Your power grows stronger, Hunter!
                </Text>
                <Text style={styles.subMessage}>
                  Keep completing quests to reach new heights
                </Text>
              </>
            )}

            <TouchableOpacity style={styles.continueButton} onPress={onClose} activeOpacity={0.8}>
              <View style={styles.continueButtonInner}>
                <Text style={styles.continueButtonText}>Continue</Text>
              </View>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={[
            styles.sparkle,
            styles.sparkle1,
            { transform: [{ rotate: spin }, { scale: pulseAnim }] },
          ]}
        >
          <Sparkles size={32} color="#FFD700" />
        </Animated.View>
        <Animated.View
          style={[
            styles.sparkle,
            styles.sparkle2,
            { transform: [{ rotate: spin }, { scale: pulseAnim }] },
          ]}
        >
          <Sparkles size={24} color="#FF8C00" />
        </Animated.View>
        <Animated.View
          style={[
            styles.sparkle,
            styles.sparkle3,
            { transform: [{ rotate: spin }, { scale: pulseAnim }] },
          ]}
        >
          <Sparkles size={28} color="#FFD700" />
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    overflow: 'hidden' as const,
    ...Platform.select({
      ios: {
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 30,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  gradient: {
    padding: 32,
    alignItems: 'center' as const,
    gap: 16,
  },
  closeButton: {
    position: 'absolute' as const,
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    zIndex: 10,
  },
  iconContainer: {
    marginTop: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900' as const,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
    letterSpacing: 3,
  },
  levelContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 4,
    borderColor: '#FFF',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginVertical: 8,
  },
  levelNumber: {
    fontSize: 64,
    fontWeight: '900' as const,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  message: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FFF',
    textAlign: 'center' as const,
    marginTop: 8,
  },
  subMessage: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center' as const,
    marginBottom: 8,
  },
  continueButton: {
    width: '100%',
    marginTop: 12,
  },
  continueButtonInner: {
    backgroundColor: '#FFF',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center' as const,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FF8C00',
  },
  sparkle: {
    position: 'absolute' as const,
  },
  sparkle1: {
    top: '20%',
    left: '15%',
  },
  sparkle2: {
    top: '30%',
    right: '20%',
  },
  sparkle3: {
    bottom: '25%',
    left: '10%',
  },
  evolutionBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 3,
    borderColor: '#FFF',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginVertical: 8,
  },
  evolutionEmoji: {
    fontSize: 48,
  },
  evolutionTitle: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: '#FFF',
    textAlign: 'center' as const,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
