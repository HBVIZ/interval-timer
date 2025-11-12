import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { formatTime } from '../../utils/formatTime';
import { getTimerAccessibilityLabel } from '../../utils/accessibility';
import { TimerPhase } from '../../types';
import { spacing, fontSize } from '../../constants/theme';

interface TimerDisplayProps {
  time: number;
  phase: TimerPhase;
  currentRound: number;
  totalRounds: number;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  time,
  phase,
  currentRound,
  totalRounds,
}) => {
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

  const accessibilityLabel = getTimerAccessibilityLabel(phase, time, currentRound, totalRounds);

  return (
    <View style={styles.container} accessible accessibilityLabel={accessibilityLabel}>
      <Text
        style={[styles.time, { color: getPhaseColor() }]}
        accessibilityRole="text"
        importantForAccessibility="yes"
      >
        {formatTime(time)}
      </Text>
      <Text style={[styles.roundInfo, { color: theme.colors.onBackground }]}>
        Round {currentRound} of {totalRounds}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  time: {
    fontSize: fontSize.xxxl * 2,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  roundInfo: {
    fontSize: fontSize.lg,
    marginTop: spacing.md,
  },
});
