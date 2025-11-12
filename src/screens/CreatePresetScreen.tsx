import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Appbar } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, WorkoutPreset } from '../types';
import { useAppDispatch } from '../store/hooks';
import { addPreset, updatePreset } from '../store/presetsSlice';
import { generateId } from '../utils/calculations';
import { spacing } from '../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CreatePreset'>;

export const CreatePresetScreen: React.FC<Props> = ({ navigation, route }) => {
  const dispatch = useAppDispatch();
  const existingPreset = route.params?.preset;
  const isEditing = !!existingPreset;

  const [name, setName] = useState(existingPreset?.name || '');
  const [description, setDescription] = useState(existingPreset?.description || '');
  const [workTime, setWorkTime] = useState(existingPreset?.workTime.toString() || '30');
  const [restTime, setRestTime] = useState(existingPreset?.restTime.toString() || '15');
  const [rounds, setRounds] = useState(existingPreset?.rounds.toString() || '8');
  const [sets, setSets] = useState(existingPreset?.sets.toString() || '1');
  const [restBetweenSets, setRestBetweenSets] = useState(
    existingPreset?.restBetweenSets.toString() || '60'
  );

  const handleSave = () => {
    const preset: WorkoutPreset = {
      id: existingPreset?.id || generateId(),
      name,
      description,
      workTime: parseInt(workTime, 10),
      restTime: parseInt(restTime, 10),
      rounds: parseInt(rounds, 10),
      sets: parseInt(sets, 10),
      restBetweenSets: parseInt(restBetweenSets, 10),
      isCustom: true,
    };

    if (isEditing) {
      dispatch(updatePreset(preset));
    } else {
      dispatch(addPreset(preset));
    }

    navigation.goBack();
  };

  const isValid = () => {
    return (
      name.trim() !== '' &&
      description.trim() !== '' &&
      parseInt(workTime, 10) > 0 &&
      parseInt(restTime, 10) >= 0 &&
      parseInt(rounds, 10) > 0 &&
      parseInt(sets, 10) > 0 &&
      parseInt(restBetweenSets, 10) >= 0
    );
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={isEditing ? 'Edit Preset' : 'Create Preset'} />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <TextInput
          label="Preset Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
          mode="outlined"
        />
        <TextInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
          mode="outlined"
          multiline
        />
        <TextInput
          label="Work Time (seconds)"
          value={workTime}
          onChangeText={setWorkTime}
          style={styles.input}
          mode="outlined"
          keyboardType="numeric"
        />
        <TextInput
          label="Rest Time (seconds)"
          value={restTime}
          onChangeText={setRestTime}
          style={styles.input}
          mode="outlined"
          keyboardType="numeric"
        />
        <TextInput
          label="Rounds"
          value={rounds}
          onChangeText={setRounds}
          style={styles.input}
          mode="outlined"
          keyboardType="numeric"
        />
        <TextInput
          label="Sets"
          value={sets}
          onChangeText={setSets}
          style={styles.input}
          mode="outlined"
          keyboardType="numeric"
        />
        <TextInput
          label="Rest Between Sets (seconds)"
          value={restBetweenSets}
          onChangeText={setRestBetweenSets}
          style={styles.input}
          mode="outlined"
          keyboardType="numeric"
        />

        <Button
          mode="contained"
          onPress={handleSave}
          disabled={!isValid()}
          style={styles.saveButton}
        >
          {isEditing ? 'Update Preset' : 'Create Preset'}
        </Button>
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
    padding: spacing.md,
  },
  input: {
    marginBottom: spacing.md,
  },
  saveButton: {
    marginTop: spacing.lg,
    marginBottom: spacing.xxl,
  },
});
