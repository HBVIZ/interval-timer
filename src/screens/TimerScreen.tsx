import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Appbar } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { RootStackParamList, TimerStatus } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { initializeTimer, startTimer, pauseTimer, resetTimer } from '../store/timerSlice';
import { addSession } from '../store/sessionsSlice';
import { useTimer } from '../hooks/useTimer';
import { TimerDisplay } from '../components/common/TimerDisplay';
import { CircularProgress } from '../components/common/CircularProgress';
import { PhaseIndicator } from '../components/common/PhaseIndicator';
import { calculateProgress, generateId } from '../utils/calculations';
import { spacing } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Timer'>;

export const TimerScreen: React.FC<Props> = ({ navigation, route }) => {
  const { preset } = route.params;
  const dispatch = useAppDispatch();
  const { timer, settings } = useTimer();
  const startTimeRef = React.useRef<number>(0);

  useEffect(() => {
    dispatch(initializeTimer(preset));
    return () => {
      deactivateKeepAwake();
    };
  }, []);

  useEffect(() => {
    if (settings.keepScreenAwake && timer.status === TimerStatus.RUNNING) {
      activateKeepAwakeAsync();
    } else {
      deactivateKeepAwake();
    }
  }, [timer.status, settings.keepScreenAwake]);

  useEffect(() => {
    if (timer.status === TimerStatus.COMPLETED) {
      // Save workout session
      const session = {
        id: generateId(),
        presetId: preset.id,
        presetName: preset.name,
        startTime: startTimeRef.current,
        endTime: Date.now(),
        completed: true,
        totalDuration: Math.floor((Date.now() - startTimeRef.current) / 1000),
        rounds: preset.rounds,
        sets: preset.sets,
      };
      dispatch(addSession(session));
    }
  }, [timer.status]);

  const handleStart = () => {
    if (timer.status === TimerStatus.IDLE) {
      startTimeRef.current = Date.now();
    }
    dispatch(startTimer());
  };

  const handlePause = () => {
    dispatch(pauseTimer());
  };

  const handleReset = () => {
    dispatch(resetTimer());
    startTimeRef.current = 0;
  };

  const progress = calculateProgress(
    timer.currentRound,
    timer.totalRounds,
    timer.currentSet,
    timer.totalSets
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={preset.name} />
      </Appbar.Header>

      <View style={styles.content}>
        <PhaseIndicator phase={timer.phase} />

        <View style={styles.timerContainer}>
          <CircularProgress progress={progress} />
          <View style={styles.timerOverlay}>
            <TimerDisplay
              time={timer.currentTime}
              phase={timer.phase}
              currentRound={timer.currentRound}
              totalRounds={timer.totalRounds}
            />
          </View>
        </View>

        <View style={styles.controls}>
          {timer.status === TimerStatus.IDLE || timer.status === TimerStatus.PAUSED ? (
            <Button
              mode="contained"
              onPress={handleStart}
              style={styles.button}
              icon="play"
              accessibilityLabel="Start timer"
            >
              {timer.status === TimerStatus.IDLE ? 'Start' : 'Resume'}
            </Button>
          ) : (
            <Button
              mode="contained"
              onPress={handlePause}
              style={styles.button}
              icon="pause"
              accessibilityLabel="Pause timer"
            >
              Pause
            </Button>
          )}
          <Button
            mode="outlined"
            onPress={handleReset}
            style={styles.button}
            icon="refresh"
            accessibilityLabel="Reset timer"
          >
            Reset
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  timerContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerOverlay: {
    position: 'absolute',
  },
  controls: {
    width: '100%',
    gap: spacing.md,
  },
  button: {
    width: '100%',
  },
});
