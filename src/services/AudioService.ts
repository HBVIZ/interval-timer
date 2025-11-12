import { Audio } from 'expo-av';
import { TimerPhase } from '../types';

class AudioService {
  private sounds: { [key: string]: Audio.Sound } = {};
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
        shouldDuckAndroid: true,
      });

      // Pre-load sounds
      // Note: In a real app, you'd load actual sound files
      // For now, we'll just initialize the structure
      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize audio service:', error);
    }
  }

  async loadSound(key: string, source: any) {
    try {
      const { sound } = await Audio.Sound.createAsync(source);
      this.sounds[key] = sound;
    } catch (error) {
      console.error(`Failed to load sound ${key}:`, error);
    }
  }

  async playSound(key: string) {
    try {
      const sound = this.sounds[key];
      if (sound) {
        await sound.replayAsync();
      }
    } catch (error) {
      console.error(`Failed to play sound ${key}:`, error);
    }
  }

  async playPhaseSound(phase: TimerPhase) {
    switch (phase) {
      case TimerPhase.WORK:
        await this.playSound('start');
        break;
      case TimerPhase.REST:
        await this.playSound('rest');
        break;
      case TimerPhase.COMPLETED:
        await this.playSound('complete');
        break;
    }
  }

  async cleanup() {
    for (const key in this.sounds) {
      try {
        await this.sounds[key].unloadAsync();
      } catch (error) {
        console.error(`Failed to unload sound ${key}:`, error);
      }
    }
    this.sounds = {};
    this.isInitialized = false;
  }
}

export default new AudioService();
