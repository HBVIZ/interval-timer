import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { TimerPhase } from '../../types';
import { getPhaseLabel } from '../../utils/accessibility';
import { spacing, fontSize, borderRadius } from '../../constants/theme';

interface PhaseIndicatorProps {
  phase: TimerPhase;
}

export const PhaseIndicator: React.FC<PhaseIndicatorProps> = ({ phase }) => {
  const theme = useTheme();

  const getPhaseColor = () => {
    switch (phase) {
      case TimerPhase.WORK:
        return theme.colors.work;
      case TimerPhase.REST:
      case TimerPhase.REST_BETWEEN_SETS:
        return theme.colors.rest;
      case TimerPhase.COMPLETED:
        return theme.colors.completed;
      default:
        return theme.colors.primary;
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case TimerPhase.READY:
        return 'READY';
      case TimerPhase.WORK:
        return 'WORK';
      case TimerPhase.REST:
        return 'REST';
      case TimerPhase.REST_BETWEEN_SETS:
        return 'REST BETWEEN SETS';
      case TimerPhase.COMPLETED:
        return 'COMPLETED';
      default:
        return 'UNKNOWN';
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: getPhaseColor() }]}
      accessible
      accessibilityLabel={getPhaseLabel(phase)}
      accessibilityRole="text"
    >
      <Text style={styles.text}>{getPhaseText()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
