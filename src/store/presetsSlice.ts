import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WorkoutPreset } from '../types';
import { DEFAULT_PRESETS } from '../constants/presets';

interface PresetsState {
  presets: WorkoutPreset[];
}

const initialState: PresetsState = {
  presets: DEFAULT_PRESETS,
};

const presetsSlice = createSlice({
  name: 'presets',
  initialState,
  reducers: {
    addPreset: (state, action: PayloadAction<WorkoutPreset>) => {
      state.presets.push(action.payload);
    },
    updatePreset: (state, action: PayloadAction<WorkoutPreset>) => {
      const index = state.presets.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.presets[index] = action.payload;
      }
    },
    deletePreset: (state, action: PayloadAction<string>) => {
      state.presets = state.presets.filter(p => p.id !== action.payload);
    },
    resetPresets: state => {
      state.presets = DEFAULT_PRESETS;
    },
  },
});

export const { addPreset, updatePreset, deletePreset, resetPresets } = presetsSlice.actions;
export default presetsSlice.reducer;
