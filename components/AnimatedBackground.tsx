import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface AnimatedBackgroundProps {
  gradientColors: string[];
  glowColor: string;
  particleType?: string;
}

export default function AnimatedBackground({ 
  gradientColors, 
  glowColor,
  particleType 
}: AnimatedBackgroundProps) {
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulse = pulseAnim;
    const float = floatAnim;
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim, floatAnim]);

  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const floatY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={gradientColors.length >= 2 ? [gradientColors[0], ...gradientColors.slice(1)] as [string, string, ...string[]] : ['#000000', '#000000']}
        style={StyleSheet.absoluteFill}
      />
      
      <Animated.View 
        style={[
          styles.glowLayer,
          { 
            opacity: pulseOpacity,
            backgroundColor: glowColor + '22',
          }
        ]}
      />

      {particleType && (
        <Animated.View 
          style={[
            styles.particleLayer,
            { transform: [{ translateY: floatY }] }
          ]}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.particle,
                {
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.5 + 0.2,
                  backgroundColor: glowColor,
                  width: Math.random() * 4 + 2,
                  height: Math.random() * 4 + 2,
                }
              ]}
            />
          ))}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  glowLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  particleLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  particle: {
    position: 'absolute' as const,
    borderRadius: 50,
  },
});
