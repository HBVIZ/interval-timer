import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WorkoutSession, SessionsState } from '../types';

const initialState: SessionsState = {
  sessions: [],
  currentStreak: 0,
  totalWorkouts: 0,
};

const sessionsSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {
    addSession: (state, action: PayloadAction<WorkoutSession>) => {
      state.sessions.unshift(action.payload);
      if (action.payload.completed) {
        state.totalWorkouts += 1;
        // Calculate streak (simplified - counts consecutive days)
        const today = new Date().setHours(0, 0, 0, 0);
        const lastSession = state.sessions[1];
        if (lastSession) {
          const lastDate = new Date(lastSession.startTime).setHours(0, 0, 0, 0);
          const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
          if (daysDiff === 1) {
            state.currentStreak += 1;
          } else if (daysDiff > 1) {
            state.currentStreak = 1;
          }
        } else {
          state.currentStreak = 1;
        }
      }
    },
    clearSessions: state => {
      state.sessions = [];
      state.currentStreak = 0;
      state.totalWorkouts = 0;
    },
    deleteSession: (state, action: PayloadAction<string>) => {
      const sessionIndex = state.sessions.findIndex(s => s.id === action.payload);
      if (sessionIndex !== -1) {
        const session = state.sessions[sessionIndex];
        if (session.completed) {
          state.totalWorkouts = Math.max(0, state.totalWorkouts - 1);
        }
        state.sessions.splice(sessionIndex, 1);
      }
    },
  },
});

export const { addSession, clearSessions, deleteSession } = sessionsSlice.actions;
export default sessionsSlice.reducer;
