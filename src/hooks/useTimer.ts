import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { tick, pauseTimer, startTimer } from '../store/timerSlice';
import { TimerStatus, TimerPhase } from '../types';
import AudioService from '../services/AudioService';
import HapticService from '../services/HapticService';
import NotificationService from '../services/NotificationService';

export const useTimer = () => {
  const dispatch = useAppDispatch();
  const timer = useAppSelector(state => state.timer);
  const settings = useAppSelector(state => state.settings);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const backgroundTimeRef = useRef<number | null>(null);
  const previousPhaseRef = useRef<TimerPhase>(timer.phase);

  // Handle app state changes (background/foreground)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => {
      subscription.remove();
    };
  }, [timer.status]);

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (timer.status !== TimerStatus.RUNNING) return;

    if (nextAppState === 'background' || nextAppState === 'inactive') {
      // App going to background
      backgroundTimeRef.current = Date.now();
    } else if (nextAppState === 'active' && backgroundTimeRef.current) {
      // App coming back to foreground
      const timeInBackground = Math.floor((Date.now() - backgroundTimeRef.current) / 1000);
      // Fast-forward the timer by the time spent in background
      for (let i = 0; i < timeInBackground; i++) {
        dispatch(tick());
      }
      backgroundTimeRef.current = null;
    }
  };

  // Main timer interval
  useEffect(() => {
    if (timer.status === TimerStatus.RUNNING) {
      intervalRef.current = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timer.status, dispatch]);

  // Handle phase changes
  useEffect(() => {
    if (previousPhaseRef.current !== timer.phase) {
      handlePhaseChange(timer.phase);
      previousPhaseRef.current = timer.phase;
    }
  }, [timer.phase]);

  const handlePhaseChange = async (phase: TimerPhase) => {
    // Play sound
    if (settings.soundEnabled) {
      await AudioService.playPhaseSound(phase);
    }

    // Trigger haptic feedback
    if (settings.vibrationEnabled) {
      await HapticService.phaseChange(phase);
    }

    // Show notification if in background
    if (AppState.currentState !== 'active') {
      await NotificationService.schedulePhaseNotification(phase, timer.currentTime);
    }
  };

  // Countdown beep for last 3 seconds
  useEffect(() => {
    if (
      timer.status === TimerStatus.RUNNING &&
      timer.currentTime <= 3 &&
      timer.currentTime > 0
    ) {
      if (settings.soundEnabled) {
        AudioService.playSound('countdown');
      }
      if (settings.vibrationEnabled) {
        HapticService.light();
      }
    }
  }, [timer.currentTime, timer.status, settings.soundEnabled, settings.vibrationEnabled]);

  return {
    timer,
    settings,
  };
};
