import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Switch, Appbar, Divider, SegmentedButtons } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  toggleSound,
  toggleVibration,
  toggleVoiceAnnouncements,
  toggleKeepScreenAwake,
  setTheme,
} from '../store/settingsSlice';
import { spacing } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector(state => state.settings);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Settings" />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <List.Section>
          <List.Subheader>Audio & Haptics</List.Subheader>
          <List.Item
            title="Sound"
            description="Play sounds during workout"
            right={() => (
              <Switch
                value={settings.soundEnabled}
                onValueChange={() => dispatch(toggleSound())}
              />
            )}
          />
          <List.Item
            title="Vibration"
            description="Vibrate on phase changes"
            right={() => (
              <Switch
                value={settings.vibrationEnabled}
                onValueChange={() => dispatch(toggleVibration())}
              />
            )}
          />
          <List.Item
            title="Voice Announcements"
            description="Announce phase changes for accessibility"
            right={() => (
              <Switch
                value={settings.voiceAnnouncementsEnabled}
                onValueChange={() => dispatch(toggleVoiceAnnouncements())}
              />
            )}
          />
        </List.Section>

        <Divider />

        <List.Section>
          <List.Subheader>Display</List.Subheader>
          <List.Item
            title="Theme"
            description="Choose app theme"
            right={() => (
              <View style={styles.segmentedButtons}>
                <SegmentedButtons
                  value={settings.theme}
                  onValueChange={value => dispatch(setTheme(value as any))}
                  buttons={[
                    { value: 'light', label: 'Light' },
                    { value: 'dark', label: 'Dark' },
                    { value: 'auto', label: 'Auto' },
                  ]}
                  density="small"
                />
              </View>
            )}
          />
          <List.Item
            title="Keep Screen Awake"
            description="Prevent screen from sleeping during workout"
            right={() => (
              <Switch
                value={settings.keepScreenAwake}
                onValueChange={() => dispatch(toggleKeepScreenAwake())}
              />
            )}
          />
        </List.Section>

        <Divider />

        <List.Section>
          <List.Subheader>About</List.Subheader>
          <List.Item title="Version" description="1.0.0" />
        </List.Section>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  segmentedButtons: {
    marginRight: spacing.md,
  },
});
