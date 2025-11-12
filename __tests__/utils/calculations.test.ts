import { calculateTotalDuration, calculateProgress } from '../../src/utils/calculations';
import { WorkoutPreset } from '../../src/types';

describe('calculateTotalDuration', () => {
  it('should calculate total duration correctly', () => {
    const preset: WorkoutPreset = {
      id: 'test',
      name: 'Test',
      description: 'Test preset',
      workTime: 20,
      restTime: 10,
      rounds: 8,
      sets: 1,
      restBetweenSets: 60,
      isCustom: false,
    };

    const duration = calculateTotalDuration(preset);
    // (20 * 8 + 10 * 7) * 1 + 60 * 0 = 230
    expect(duration).toBe(230);
  });

  it('should handle multiple sets', () => {
    const preset: WorkoutPreset = {
      id: 'test',
      name: 'Test',
      description: 'Test preset',
      workTime: 30,
      restTime: 15,
      rounds: 4,
      sets: 2,
      restBetweenSets: 60,
      isCustom: false,
    };

    const duration = calculateTotalDuration(preset);
    // (30 * 4 + 15 * 3) * 2 + 60 * 1 = 390
    expect(duration).toBe(390);
  });
});

describe('calculateProgress', () => {
  it('should calculate progress correctly', () => {
    expect(calculateProgress(1, 8, 1, 1)).toBe(12.5);
    expect(calculateProgress(8, 8, 1, 1)).toBe(100);
    expect(calculateProgress(4, 8, 1, 1)).toBe(50);
  });

  it('should handle multiple sets', () => {
    expect(calculateProgress(1, 4, 1, 2)).toBe(12.5);
    expect(calculateProgress(4, 4, 2, 2)).toBe(100);
  });
});
