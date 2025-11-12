# Deployment Guide

This guide covers building and deploying the Interval Timer app to iOS and Android app stores.

## Prerequisites

1. **Expo Account**: Create an account at https://expo.dev
2. **EAS CLI**: Install globally with `npm install -g eas-cli`
3. **Apple Developer Account**: Required for iOS deployment ($99/year)
4. **Google Play Developer Account**: Required for Android deployment ($25 one-time)

## Initial Setup

### 1. Login to EAS

```bash
eas login
```

### 2. Configure EAS Build

```bash
eas build:configure
```

This creates/updates `eas.json` with build profiles.

### 3. Update App Configuration

Edit `app.json` or `app.config.js`:

**iOS:**
- Update `ios.bundleIdentifier` to your unique identifier
- Example: `com.yourcompany.intervaltimer`

**Android:**
- Update `android.package` to your unique package name
- Example: `com.yourcompany.intervaltimer`

## Building

### Development Build

For testing on physical devices:

```bash
eas build --profile development --platform ios
eas build --profile development --platform android
```

### Preview Build

For internal testing (TestFlight/Internal Testing):

```bash
eas build --profile preview --platform ios
eas build --profile preview --platform android
```

### Production Build

For app store submission:

```bash
# Build for both platforms
npm run build:all

# Or build individually
npm run build:ios
npm run build:android
```

## iOS Deployment

### 1. Build Configuration

EAS will handle:
- Provisioning profiles
- Push notification certificates
- Distribution certificates

You may need to authenticate with your Apple Developer account.

### 2. TestFlight (Beta Testing)

```bash
eas submit --platform ios --latest
```

This uploads the build to TestFlight for beta testing.

### 3. App Store Submission

1. Go to App Store Connect (https://appstoreconnect.apple.com)
2. Create a new app
3. Fill in app information:
   - App name
   - Description
   - Screenshots (required for all device sizes)
   - Privacy policy URL
   - Category (Health & Fitness)
4. Select the build uploaded via EAS
5. Submit for review

**Required Screenshots:**
- 6.7" iPhone (1290 x 2796)
- 6.5" iPhone (1242 x 2688)
- 5.5" iPhone (1242 x 2208)
- 12.9" iPad Pro (2048 x 2732)

### 4. App Store Listing Tips

- **Keywords**: interval timer, HIIT, Tabata, workout timer, fitness timer
- **Category**: Health & Fitness
- **Age Rating**: 4+

## Android Deployment

### 1. Generate Signing Key

EAS can generate and manage your signing key:

```bash
eas credentials
```

Or provide your own keystore.

### 2. Build APK/AAB

```bash
# For Google Play (AAB)
eas build --platform android --profile production

# For direct distribution (APK)
eas build --platform android --profile preview
```

### 3. Internal Testing

```bash
eas submit --platform android --latest
```

This uploads to Google Play Console for internal testing.

### 4. Google Play Submission

1. Go to Google Play Console (https://play.google.com/console)
2. Create a new app
3. Complete store listing:
   - App name
   - Short description (80 chars)
   - Full description (4000 chars)
   - Screenshots
   - Feature graphic (1024 x 500)
   - App icon (512 x 512)
4. Set content rating questionnaire
5. Set up pricing and distribution
6. Submit for review

**Required Assets:**
- Screenshots (minimum 2, up to 8): 16:9 or 9:16 aspect ratio
- Feature graphic: 1024w x 500h
- App icon: 512 x 512

### 5. Google Play Listing Tips

- **Category**: Health & Fitness
- **Tags**: HIIT, Tabata, Interval Training, Workout Timer
- **Target Audience**: Ages 13+

## Over-the-Air (OTA) Updates

Expo supports OTA updates for JavaScript changes (no native code changes):

```bash
eas update --branch production --message "Bug fixes and improvements"
```

Users will get the update automatically on next app launch.

**Note**: OTA updates do NOT work for:
- Native code changes
- New native dependencies
- Binary asset changes

## App Store Guidelines

### iOS App Review Guidelines

Key points to address:
1. **Privacy Policy**: Required, must be accessible
2. **Data Collection**: Disclose any data collection in privacy policy
3. **HealthKit**: If using health data, follow HealthKit guidelines
4. **In-App Purchases**: If monetizing, follow IAP guidelines

### Google Play Policies

Key points:
1. **Privacy Policy**: Required if app handles personal data
2. **Permissions**: Justify all requested permissions
3. **Target API Level**: Must target recent Android API level
4. **64-bit Support**: Required

## Continuous Deployment

### GitHub Actions Example

```yaml
name: EAS Build
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm test
      - uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      - run: eas build --platform all --non-interactive
```

## Version Management

Update version in `app.json`:

```json
{
  "expo": {
    "version": "1.0.0",
    "ios": {
      "buildNumber": "1"
    },
    "android": {
      "versionCode": 1
    }
  }
}
```

**Versioning Strategy:**
- Increment `version` for user-facing changes (1.0.0 → 1.1.0)
- Increment `buildNumber` (iOS) for each submission
- Increment `versionCode` (Android) for each submission

## Troubleshooting

### Common Issues

1. **Build Fails on iOS**: Check provisioning profiles and certificates in EAS credentials
2. **Build Fails on Android**: Verify package name and keystore
3. **App Rejected**: Review rejection reason and address specific issues
4. **OTA Update Not Working**: Ensure no native code changes, check update branch

### Getting Help

- EAS Documentation: https://docs.expo.dev/build/introduction/
- Expo Forums: https://forums.expo.dev/
- Stack Overflow: Tag with `expo` and `react-native`

## Monitoring

After deployment, monitor:
1. **Crash Reports**: Use Sentry or similar
2. **User Feedback**: App Store/Play Store reviews
3. **Analytics**: User engagement and retention
4. **Performance**: App launch time, memory usage

## Post-Launch Checklist

- [ ] Monitor crash reports
- [ ] Respond to user reviews
- [ ] Plan feature updates
- [ ] Track key metrics (DAU, retention, etc.)
- [ ] Prepare marketing materials
- [ ] Set up support channels
