import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, FAB, Appbar } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppSelector } from '../store/hooks';
import { PresetCard } from '../components/common/PresetCard';
import { spacing } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const presets = useAppSelector(state => state.presets.presets);

  const handlePresetPress = (preset: any) => {
    navigation.navigate('Timer', { preset });
  };

  const handleCreatePreset = () => {
    navigation.navigate('CreatePreset', {});
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Interval Timer" />
        <Appbar.Action
          icon="history"
          onPress={() => navigation.navigate('History')}
          accessibilityLabel="View workout history"
        />
        <Appbar.Action
          icon="cog"
          onPress={() => navigation.navigate('Settings')}
          accessibilityLabel="Open settings"
        />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          Choose a Workout
        </Text>
        {presets.map(preset => (
          <PresetCard key={preset.id} preset={preset} onPress={() => handlePresetPress(preset)} />
        ))}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleCreatePreset}
        accessibilityLabel="Create custom preset"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    marginHorizontal: spacing.md,
  },
  fab: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
  },
});
