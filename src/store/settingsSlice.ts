import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SettingsState } from '../types';

const initialState: SettingsState = {
  soundEnabled: true,
  vibrationEnabled: true,
  voiceAnnouncementsEnabled: false,
  theme: 'auto',
  keepScreenAwake: true,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleSound: state => {
      state.soundEnabled = !state.soundEnabled;
    },
    toggleVibration: state => {
      state.vibrationEnabled = !state.vibrationEnabled;
    },
    toggleVoiceAnnouncements: state => {
      state.voiceAnnouncementsEnabled = !state.voiceAnnouncementsEnabled;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'auto'>) => {
      state.theme = action.payload;
    },
    toggleKeepScreenAwake: state => {
      state.keepScreenAwake = !state.keepScreenAwake;
    },
    updateSettings: (state, action: PayloadAction<Partial<SettingsState>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  toggleSound,
  toggleVibration,
  toggleVoiceAnnouncements,
  setTheme,
  toggleKeepScreenAwake,
  updateSettings,
} = settingsSlice.actions;
export default settingsSlice.reducer;
