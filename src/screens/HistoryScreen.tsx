import React from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Text, Card, Appbar, IconButton, Divider } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { deleteSession } from '../store/sessionsSlice';
import { formatDateTime, formatDuration } from '../utils/formatTime';
import { spacing, borderRadius } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'History'>;

export const HistoryScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { sessions, currentStreak, totalWorkouts } = useAppSelector(state => state.sessions);

  const handleDeleteSession = (id: string) => {
    dispatch(deleteSession(id));
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Workout History" />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <View style={styles.stats}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="displaySmall">{totalWorkouts}</Text>
              <Text variant="bodyMedium">Total Workouts</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="displaySmall">{currentStreak}</Text>
              <Text variant="bodyMedium">Day Streak</Text>
            </Card.Content>
          </Card>
        </View>

        <Divider style={styles.divider} />

        {sessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text variant="bodyLarge">No workout history yet</Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Complete a workout to see it here
            </Text>
          </View>
        ) : (
          <FlatList
            data={sessions}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <Card style={styles.sessionCard}>
                <Card.Content>
                  <View style={styles.sessionHeader}>
                    <View style={styles.sessionInfo}>
                      <Text variant="titleMedium">{item.presetName}</Text>
                      <Text variant="bodySmall">{formatDateTime(item.startTime)}</Text>
                    </View>
                    <IconButton
                      icon="delete"
                      size={20}
                      onPress={() => handleDeleteSession(item.id)}
                      accessibilityLabel={`Delete ${item.presetName} session`}
                    />
                  </View>
                  <View style={styles.sessionDetails}>
                    <Text variant="bodySmall">
                      Duration: {formatDuration(item.totalDuration)}
                    </Text>
                    <Text variant="bodySmall">
                      {item.rounds} rounds × {item.sets} sets
                    </Text>
                    <Text variant="bodySmall">
                      Status: {item.completed ? '✓ Completed' : '✗ Incomplete'}
                    </Text>
                  </View>
                </Card.Content>
              </Card>
            )}
            scrollEnabled={false}
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    borderRadius: borderRadius.lg,
  },
  divider: {
    marginVertical: spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  emptySubtext: {
    marginTop: spacing.sm,
    opacity: 0.6,
  },
  sessionCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sessionInfo: {
    flex: 1,
  },
  sessionDetails: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
});
