# Interval Timer App - Architecture

## Overview

This document describes the architecture and design decisions for the Interval Timer application.

## Technology Stack

- **React Native 0.73**: Mobile framework
- **Expo SDK 50**: Development platform and tools
- **TypeScript 5.3**: Type safety
- **Redux Toolkit 2.0**: State management
- **Redux Persist 6.0**: State persistence
- **React Navigation 6**: Navigation library
- **React Native Paper 5**: Material Design UI components

## Application Architecture

### State Management

The application uses Redux Toolkit with four main slices:

#### 1. Timer Slice (`timerSlice.ts`)
Manages the core timer functionality:
- Current timer state (running, paused, idle, completed)
- Current phase (ready, work, rest, rest between sets)
- Time tracking and phase transitions
- Round and set counting

**Key Actions:**
- `initializeTimer`: Set up timer with preset configuration
- `startTimer`: Begin or resume timer
- `pauseTimer`: Pause the timer
- `resetTimer`: Reset to initial state
- `tick`: Decrease timer by one second and handle phase transitions

#### 2. Settings Slice (`settingsSlice.ts`)
Manages user preferences:
- Sound enabled/disabled
- Vibration enabled/disabled
- Voice announcements for accessibility
- Theme (light/dark/auto)
- Screen wake lock preference

#### 3. Presets Slice (`presetsSlice.ts`)
Manages workout preset templates:
- Default presets (Tabata, HIIT, EMOM, Pyramid)
- Custom user-created presets
- CRUD operations for presets

#### 4. Sessions Slice (`sessionsSlice.ts`)
Manages workout history:
- Completed workout sessions
- Workout streaks
- Total workout count

**Persistence:** Settings, presets, and sessions are persisted using Redux Persist with AsyncStorage. Timer state is not persisted (intentionally resets on app restart).

### Services Layer

Services handle device-level features and external integrations:

#### AudioService (`AudioService.ts`)
- Pre-loads sound files for low-latency playback
- Manages background audio capability
- Plays phase-specific sounds (start, rest, complete, countdown)

#### HapticService (`HapticService.ts`)
- Provides haptic feedback patterns
- Different patterns for different phases (light, medium, heavy)
- Success/warning/error notifications

#### NotificationService (`NotificationService.ts`)
- Manages notification permissions
- Schedules notifications when app is backgrounded
- Phase change notifications

### Custom Hooks

#### useTimer Hook (`useTimer.ts`)
Central timer logic that:
- Manages timer interval (1-second ticks)
- Handles app state changes (background/foreground)
- Coordinates services (audio, haptic, notifications)
- Implements background timer sync
- Triggers phase-change side effects

**Background Timer Logic:**
When the app goes to background:
1. Record current timestamp
2. Continue Redux state updates via interval
3. On foreground return, calculate time elapsed
4. Fast-forward timer state by elapsed time

### Component Architecture

#### Screen Components
- **HomeScreen**: Preset selection and navigation
- **TimerScreen**: Main workout interface with timer display
- **SettingsScreen**: User preferences configuration
- **HistoryScreen**: Workout history and statistics
- **CreatePresetScreen**: Custom preset creation/editing

#### Common Components
- **TimerDisplay**: Large time display with accessibility
- **CircularProgress**: SVG-based progress indicator
- **PresetCard**: Preset information card
- **PhaseIndicator**: Current phase badge

### Navigation

Uses React Navigation (Native Stack Navigator):
```
Home (initial)
  ├─> Timer (with preset param)
  ├─> Settings
  ├─> History
  └─> CreatePreset (optional preset param for editing)
```

## Key Design Decisions

### 1. Redux for State Management
- Centralized state makes timer logic predictable
- Time-travel debugging during development
- Easy to test state transitions
- Persistence layer separation (persist some slices, not others)

### 2. Service Layer Abstraction
- Services handle platform-specific APIs
- Easy to mock for testing
- Centralized error handling
- Singleton pattern for resource management

### 3. Custom useTimer Hook
- Encapsulates complex timer logic
- Handles side effects (audio, haptic, notifications)
- Manages background/foreground state
- Keeps components clean and focused on UI

### 4. Timestamp-Based Timer
- More accurate than interval-based timing
- Handles background state correctly
- Accounts for JavaScript event loop delays

### 5. Accessibility First
- All interactive elements have labels
- Voice announcements for screen readers
- High contrast mode support
- Large text scaling support

### 6. TypeScript Throughout
- Catch errors at compile time
- Better IDE support
- Self-documenting code
- Safer refactoring

## Performance Considerations

1. **Pre-loaded Audio**: Sounds are loaded once on app start to avoid latency during workouts
2. **Optimized Re-renders**: Components use React.memo and useCallback where appropriate
3. **Lazy Loading**: Screens are only rendered when navigated to
4. **Redux Persistence**: Only necessary slices are persisted to minimize storage I/O

## Testing Strategy

- **Unit Tests**: Redux slices, utilities, calculations
- **Integration Tests**: Custom hooks with mocked services
- **Component Tests**: React Testing Library for UI components
- **E2E Tests**: (Not implemented) Could use Detox or Maestro

## Future Enhancements

1. **Cloud Sync**: Sync presets and history across devices
2. **Social Features**: Share workouts with friends
3. **Analytics**: Track progress over time with charts
4. **Custom Sounds**: Allow users to upload custom sounds
5. **Apple Watch/Wear OS**: Companion apps for wearables
6. **Voice Commands**: Control timer with voice
