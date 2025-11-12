import { WorkoutPreset } from '../types';

export const calculateTotalDuration = (preset: WorkoutPreset): number => {
  const workoutTime = preset.workTime * preset.rounds;
  const restTime = preset.restTime * (preset.rounds - 1);
  const setRestTime = preset.restBetweenSets * (preset.sets - 1);
  return (workoutTime + restTime) * preset.sets + setRestTime;
};

export const calculateProgress = (
  currentRound: number,
  totalRounds: number,
  currentSet: number,
  totalSets: number
): number => {
  const roundProgress = currentRound / totalRounds;
  const setProgress = (currentSet - 1) / totalSets;
  return (setProgress + roundProgress / totalSets) * 100;
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
