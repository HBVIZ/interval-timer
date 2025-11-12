import { formatTime, formatDuration } from '../../src/utils/formatTime';

describe('formatTime', () => {
  it('should format seconds correctly', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(30)).toBe('00:30');
    expect(formatTime(60)).toBe('01:00');
    expect(formatTime(90)).toBe('01:30');
    expect(formatTime(3661)).toBe('61:01');
  });

  it('should pad single digits with zeros', () => {
    expect(formatTime(5)).toBe('00:05');
    expect(formatTime(65)).toBe('01:05');
  });
});

describe('formatDuration', () => {
  it('should format durations with hours', () => {
    expect(formatDuration(3661)).toBe('1h 1m 1s');
  });

  it('should format durations with only minutes', () => {
    expect(formatDuration(90)).toBe('1m 30s');
  });

  it('should format durations with only seconds', () => {
    expect(formatDuration(45)).toBe('45s');
  });
});
