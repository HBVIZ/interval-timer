# Quick Start Guide

Get your Interval Timer app running in minutes!

## Prerequisites

Make sure you have installed:
- Node.js (v18 or later): https://nodejs.org/
- npm (comes with Node.js)

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd IntervalTimer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install all required packages including:
   - React Native
   - Expo SDK
   - Redux Toolkit
   - React Navigation
   - React Native Paper
   - And more...

## Running the App

### Option 1: Expo Go (Fastest)

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **Install Expo Go on your phone:**
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

3. **Scan the QR code:**
   - iOS: Use the Camera app
   - Android: Use the Expo Go app

### Option 2: iOS Simulator (Mac only)

1. **Install Xcode** from the Mac App Store

2. **Run the app:**
   ```bash
   npm run ios
   ```

### Option 3: Android Emulator

1. **Install Android Studio:** https://developer.android.com/studio

2. **Set up an Android Virtual Device (AVD)**

3. **Run the app:**
   ```bash
   npm run android
   ```

## First Run

On the first run, you'll see:
- Home screen with 4 pre-configured workout presets:
  - Tabata (20s work / 10s rest)
  - HIIT Classic (45s work / 15s rest)
  - EMOM (40s work / 20s rest)
  - Pyramid Training (30s work / 30s rest)

## Try It Out

1. **Start a workout:**
   - Tap on any preset card
   - Press the "Start" button
   - Watch the timer countdown!

2. **Create a custom preset:**
   - Tap the "+" button on the home screen
   - Enter your workout details
   - Save and start your custom workout

3. **View workout history:**
   - Tap the history icon in the top-right
   - See your completed workouts and streaks

4. **Adjust settings:**
   - Tap the settings icon in the top-right
   - Toggle sounds, vibration, theme, etc.

## Next Steps

- Read the [README.md](./README.md) for full documentation
- Check [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for technical details
- See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for publishing to app stores

## Troubleshooting

### "Command not found: npm"
- Install Node.js from https://nodejs.org/

### "Metro bundler error"
- Try clearing cache: `npm start -- --clear`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### "Expo Go won't connect"
- Make sure your phone and computer are on the same WiFi network
- Try restarting the Metro bundler

### iOS Simulator issues
- Make sure Xcode Command Line Tools are installed
- Run: `xcode-select --install`

### Android Emulator issues
- Make sure Android SDK is properly installed
- Check that ANDROID_HOME environment variable is set

## Getting Help

- Expo Documentation: https://docs.expo.dev/
- React Native Documentation: https://reactnative.dev/
- Stack Overflow: Tag questions with `expo` and `react-native`

## Development Tips

- **Hot Reload**: Save any file to see changes instantly
- **Debug Menu**: Shake your device or press Cmd+D (iOS) / Cmd+M (Android)
- **Redux DevTools**: Install Redux DevTools browser extension for state debugging
- **TypeScript**: Your IDE will show type errors as you code

Enjoy building with Interval Timer! 🏃‍♂️💪
