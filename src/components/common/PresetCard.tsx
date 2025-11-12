import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, IconButton, useTheme } from 'react-native-paper';
import { WorkoutPreset } from '../../types';
import { calculateTotalDuration } from '../../utils/calculations';
import { formatDuration } from '../../utils/formatTime';
import { spacing, borderRadius } from '../../constants/theme';

interface PresetCardProps {
  preset: WorkoutPreset;
  onPress: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const PresetCard: React.FC<PresetCardProps> = ({ preset, onPress, onEdit, onDelete }) => {
  const theme = useTheme();
  const totalDuration = calculateTotalDuration(preset);

  return (
    <Card
      style={styles.card}
      onPress={onPress}
      accessible
      accessibilityLabel={`${preset.name} workout preset. ${preset.description}`}
      accessibilityRole="button"
    >
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleLarge" style={styles.title}>
            {preset.name}
          </Text>
          {preset.isCustom && (
            <View style={styles.actions}>
              {onEdit && (
                <IconButton
                  icon="pencil"
                  size={20}
                  onPress={onEdit}
                  accessibilityLabel={`Edit ${preset.name}`}
                />
              )}
              {onDelete && (
                <IconButton
                  icon="delete"
                  size={20}
                  onPress={onDelete}
                  accessibilityLabel={`Delete ${preset.name}`}
                />
              )}
            </View>
          )}
        </View>
        <Text variant="bodyMedium" style={styles.description}>
          {preset.description}
        </Text>
        <View style={styles.details}>
          <Text variant="bodySmall">
            {preset.workTime}s work / {preset.restTime}s rest
          </Text>
          <Text variant="bodySmall">
            {preset.rounds} rounds × {preset.sets} sets
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.primary }}>
            Total: {formatDuration(totalDuration)}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: spacing.sm,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
  },
  description: {
    marginTop: spacing.xs,
    opacity: 0.7,
  },
  details: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
});
