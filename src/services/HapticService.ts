import * as Haptics from 'expo-haptics';
import { TimerPhase } from '../types';

class HapticService {
  async light() {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      console.error('Haptic feedback failed:', error);
    }
  }

  async medium() {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      console.error('Haptic feedback failed:', error);
    }
  }

  async heavy() {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (error) {
      console.error('Haptic feedback failed:', error);
    }
  }

  async success() {
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error('Haptic feedback failed:', error);
    }
  }

  async warning() {
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } catch (error) {
      console.error('Haptic feedback failed:', error);
    }
  }

  async error() {
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } catch (error) {
      console.error('Haptic feedback failed:', error);
    }
  }

  async phaseChange(phase: TimerPhase) {
    switch (phase) {
      case TimerPhase.WORK:
        await this.heavy();
        break;
      case TimerPhase.REST:
        await this.medium();
        break;
      case TimerPhase.COMPLETED:
        await this.success();
        break;
      default:
        await this.light();
    }
  }
}

export default new HapticService();
