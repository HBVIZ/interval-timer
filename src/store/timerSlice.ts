import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TimerState, TimerStatus, TimerPhase, WorkoutPreset } from '../types';

const initialState: TimerState = {
  status: TimerStatus.IDLE,
  phase: TimerPhase.READY,
  currentTime: 0,
  currentRound: 1,
  currentSet: 1,
  totalRounds: 0,
  totalSets: 1,
  workTime: 0,
  restTime: 0,
  restBetweenSets: 0,
  startTime: null,
  pausedTime: null,
};

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    initializeTimer: (state, action: PayloadAction<WorkoutPreset>) => {
      const preset = action.payload;
      state.status = TimerStatus.IDLE;
      state.phase = TimerPhase.READY;
      state.currentTime = preset.workTime;
      state.currentRound = 1;
      state.currentSet = 1;
      state.totalRounds = preset.rounds;
      state.totalSets = preset.sets;
      state.workTime = preset.workTime;
      state.restTime = preset.restTime;
      state.restBetweenSets = preset.restBetweenSets;
      state.startTime = null;
      state.pausedTime = null;
    },
    startTimer: state => {
      if (state.status === TimerStatus.IDLE) {
        state.status = TimerStatus.RUNNING;
        state.phase = TimerPhase.WORK;
        state.startTime = Date.now();
      } else if (state.status === TimerStatus.PAUSED) {
        state.status = TimerStatus.RUNNING;
        if (state.pausedTime) {
          const pauseDuration = Date.now() - state.pausedTime;
          if (state.startTime) {
            state.startTime += pauseDuration;
          }
        }
        state.pausedTime = null;
      }
    },
    pauseTimer: state => {
      if (state.status === TimerStatus.RUNNING) {
        state.status = TimerStatus.PAUSED;
        state.pausedTime = Date.now();
      }
    },
    resetTimer: state => {
      return {
        ...initialState,
        workTime: state.workTime,
        restTime: state.restTime,
        restBetweenSets: state.restBetweenSets,
        totalRounds: state.totalRounds,
        totalSets: state.totalSets,
        currentTime: state.workTime,
      };
    },
    tick: state => {
      if (state.status !== TimerStatus.RUNNING) return;

      state.currentTime -= 1;

      if (state.currentTime <= 0) {
        // Handle phase transitions
        if (state.phase === TimerPhase.WORK) {
          if (state.currentRound < state.totalRounds) {
            state.phase = TimerPhase.REST;
            state.currentTime = state.restTime;
          } else if (state.currentSet < state.totalSets) {
            state.phase = TimerPhase.REST_BETWEEN_SETS;
            state.currentTime = state.restBetweenSets;
          } else {
            state.phase = TimerPhase.COMPLETED;
            state.status = TimerStatus.COMPLETED;
            state.currentTime = 0;
          }
        } else if (state.phase === TimerPhase.REST) {
          state.currentRound += 1;
          state.phase = TimerPhase.WORK;
          state.currentTime = state.workTime;
        } else if (state.phase === TimerPhase.REST_BETWEEN_SETS) {
          state.currentSet += 1;
          state.currentRound = 1;
          state.phase = TimerPhase.WORK;
          state.currentTime = state.workTime;
        }
      }
    },
    completeTimer: state => {
      state.status = TimerStatus.COMPLETED;
      state.phase = TimerPhase.COMPLETED;
      state.currentTime = 0;
    },
  },
});

export const { initializeTimer, startTimer, pauseTimer, resetTimer, tick, completeTimer } =
  timerSlice.actions;
export default timerSlice.reducer;
