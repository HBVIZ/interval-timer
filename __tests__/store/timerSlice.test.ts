import timerReducer, {
  initializeTimer,
  startTimer,
  pauseTimer,
  resetTimer,
  tick,
} from '../../src/store/timerSlice';
import { TimerStatus, TimerPhase, WorkoutPreset } from '../../src/types';

describe('timerSlice', () => {
  const mockPreset: WorkoutPreset = {
    id: 'test',
    name: 'Test',
    description: 'Test preset',
    workTime: 20,
    restTime: 10,
    rounds: 3,
    sets: 1,
    restBetweenSets: 60,
    isCustom: false,
  };

  it('should initialize timer with preset', () => {
    const state = timerReducer(undefined, initializeTimer(mockPreset));
    expect(state.status).toBe(TimerStatus.IDLE);
    expect(state.phase).toBe(TimerPhase.READY);
    expect(state.workTime).toBe(20);
    expect(state.restTime).toBe(10);
    expect(state.totalRounds).toBe(3);
    expect(state.currentTime).toBe(20);
  });

  it('should start timer', () => {
    let state = timerReducer(undefined, initializeTimer(mockPreset));
    state = timerReducer(state, startTimer());
    expect(state.status).toBe(TimerStatus.RUNNING);
    expect(state.phase).toBe(TimerPhase.WORK);
  });

  it('should pause timer', () => {
    let state = timerReducer(undefined, initializeTimer(mockPreset));
    state = timerReducer(state, startTimer());
    state = timerReducer(state, pauseTimer());
    expect(state.status).toBe(TimerStatus.PAUSED);
  });

  it('should handle tick correctly', () => {
    let state = timerReducer(undefined, initializeTimer(mockPreset));
    state = timerReducer(state, startTimer());

    const initialTime = state.currentTime;
    state = timerReducer(state, tick());
    expect(state.currentTime).toBe(initialTime - 1);
  });

  it('should transition from work to rest', () => {
    let state = timerReducer(undefined, initializeTimer(mockPreset));
    state = timerReducer(state, startTimer());

    // Simulate work phase ending
    state.currentTime = 1;
    state = timerReducer(state, tick());

    expect(state.phase).toBe(TimerPhase.REST);
    expect(state.currentTime).toBe(10);
  });
});
