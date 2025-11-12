import { TimerPhase } from '../types';
import { formatTime } from './formatTime';

export const getPhaseLabel = (phase: TimerPhase): string => {
  switch (phase) {
    case TimerPhase.READY:
      return 'Ready to start';
    case TimerPhase.WORK:
      return 'Work phase';
    case TimerPhase.REST:
      return 'Rest phase';
    case TimerPhase.REST_BETWEEN_SETS:
      return 'Rest between sets';
    case TimerPhase.COMPLETED:
      return 'Workout completed';
    default:
      return 'Unknown phase';
  }
};

export const getTimerAccessibilityLabel = (
  phase: TimerPhase,
  currentTime: number,
  currentRound: number,
  totalRounds: number
): string => {
  const timeString = formatTime(currentTime);
  const phaseLabel = getPhaseLabel(phase);
  return `${phaseLabel}. ${timeString} remaining. Round ${currentRound} of ${totalRounds}`;
};

export const announcePhaseChange = (phase: TimerPhase): string => {
  switch (phase) {
    case TimerPhase.WORK:
      return 'Start working';
    case TimerPhase.REST:
      return 'Take a rest';
    case TimerPhase.REST_BETWEEN_SETS:
      return 'Rest between sets';
    case TimerPhase.COMPLETED:
      return 'Workout complete. Great job!';
    default:
      return '';
  }
};
