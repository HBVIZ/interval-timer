// Timer Types
export enum TimerPhase {
  READY = 'READY',
  WORK = 'WORK',
  REST = 'REST',
  REST_BETWEEN_SETS = 'REST_BETWEEN_SETS',
  COMPLETED = 'COMPLETED',
}

export enum TimerStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
  COMPLETED = 'COMPLETED',
}

export interface TimerState {
  status: TimerStatus;
  phase: TimerPhase;
  currentTime: number;
  currentRound: number;
  currentSet: number;
  totalRounds: number;
  totalSets: number;
  workTime: number;
  restTime: number;
  restBetweenSets: number;
  startTime: number | null;
  pausedTime: number | null;
}

// Preset Types
export interface WorkoutPreset {
  id: string;
  name: string;
  description: string;
  workTime: number;
  restTime: number;
  rounds: number;
  sets: number;
  restBetweenSets: number;
  isCustom?: boolean;
}

// Session Types
export interface WorkoutSession {
  id: string;
  presetId: string;
  presetName: string;
  startTime: number;
  endTime?: number;
  completed: boolean;
  totalDuration: number;
  rounds: number;
  sets: number;
}

export interface SessionsState {
  sessions: WorkoutSession[];
  currentStreak: number;
  totalWorkouts: number;
}

// Settings Types
export interface SettingsState {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  voiceAnnouncementsEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
  keepScreenAwake: boolean;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  Timer: { preset: WorkoutPreset };
  Settings: undefined;
  History: undefined;
  CreatePreset: { preset?: WorkoutPreset };
};
