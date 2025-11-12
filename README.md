# Interval Timer App

A production-ready React Native + Expo interval timer application for iOS and Android, designed for HIIT workouts, Tabata training, and custom interval workouts.

## Features

- **Pre-configured Workout Presets**: Tabata, HIIT Classic, EMOM, Pyramid Training
- **Custom Presets**: Create and save your own workout routines
- **Background Timer**: Timer continues running when app is minimized
- **Audio Feedback**: Sound notifications for phase changes
- **Haptic Feedback**: Vibration patterns for workout phases
- **Workout History**: Track completed sessions and maintain streaks
- **Accessibility**: Full VoiceOver/TalkBack support with voice announcements
- **Dark/Light Mode**: Automatic theme switching based on system preferences
- **Screen Wake Lock**: Prevent screen from sleeping during workouts

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

```bash
cd IntervalTimer
npm install
```

### Running the App

```bash
# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

## Building for Production

### Configure EAS

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build

```bash
# Build for all platforms
npm run build:all

# Build for Android only
npm run build:android

# Build for iOS only
npm run build:ios
```

### Submit to App Stores

```bash
# Submit to Google Play
npm run submit:android

# Submit to App Store
npm run submit:ios
```

## Project Structure

```
IntervalTimer/
├── src/
│   ├── components/common/  # Reusable UI components
│   ├── screens/           # Screen components
│   ├── navigation/        # React Navigation setup
│   ├── store/            # Redux store and slices
│   ├── services/         # Audio, haptics, notifications
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── types/            # TypeScript type definitions
│   └── constants/        # Theme and app constants
├── __tests__/            # Test files
├── assets/               # Images, sounds, icons
└── Configuration files
```

## Architecture

- **React Native + Expo**: Cross-platform development framework
- **TypeScript**: Type-safe development
- **Redux Toolkit**: State management with Redux Persist
- **React Navigation**: Screen navigation
- **React Native Paper**: Material Design components
- **Expo Services**: Audio, haptics, notifications, keep-awake

## Customization

### Adding Sounds

Place audio files in `assets/sounds/` and update `src/constants/sounds.ts`:

```typescript
export const SOUNDS = {
  COUNTDOWN: require('../../assets/sounds/countdown.mp3'),
  START: require('../../assets/sounds/start.mp3'),
  // Add more sounds here
};
```

### Modifying Theme

Edit `src/constants/theme.ts` to customize colors, spacing, and fonts.

### Adding New Presets

Update `src/constants/presets.ts` with your preset configuration.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
