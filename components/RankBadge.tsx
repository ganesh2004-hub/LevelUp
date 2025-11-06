import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RankTierInfo } from '@/types';

interface RankBadgeProps {
  rankInfo: RankTierInfo;
  size?: 'small' | 'large';
}

export default function RankBadge({ rankInfo, size = 'large' }: RankBadgeProps) {
  const isSmall = size === 'small';
  
  return (
    <View style={[
      styles.container,
      isSmall && styles.containerSmall,
      { 
        borderColor: rankInfo.color,
        shadowColor: rankInfo.glowColor,
      }
    ]}>
      <Text style={[
        styles.tier,
        isSmall && styles.tierSmall,
        { color: rankInfo.color }
      ]}>
        {rankInfo.tier}
      </Text>
      <Text style={[
        styles.name,
        isSmall && styles.nameSmall
      ]}>
        {rankInfo.name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center' as const,
    gap: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  containerSmall: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 2,
  },
  tier: {
    fontSize: 32,
    fontWeight: '800' as const,
    letterSpacing: 2,
  },
  tierSmall: {
    fontSize: 20,
    letterSpacing: 1,
  },
  name: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600' as const,
  },
  nameSmall: {
    fontSize: 11,
  },
});
