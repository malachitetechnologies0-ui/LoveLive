import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField, SelectField } from '../components/FormField';
import { GradientButton } from '../components/GradientButton';
import { ProgressSteps } from '../components/ProgressSteps';
import { ScreenShell } from '../components/ScreenShell';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

const genders = ['Female', 'Male', 'Non-binary'];

export function BasicDetailsScreen({ navigation }: ScreenProps<'BasicDetails'>) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [genderIndex, setGenderIndex] = useState(0);

  const cycleGender = () => {
    setGenderIndex((current) => (current + 1) % genders.length);
  };

  return (
    <ScreenShell contentStyle={styles.content}>
      <ProgressSteps current={2} />
      <Text style={styles.title}>Basic Details</Text>

      <View style={styles.form}>
        <FormField
          placeholder="Name"
          value={name}
          onChangeText={setName}
          icon={<Feather name="user" size={19} color={theme.colors.muted} />}
        />
        <FormField
          placeholder="Age"
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          icon={<Feather name="calendar" size={19} color={theme.colors.muted} />}
        />
        <SelectField label="Gender" value={genders[genderIndex]} onPress={cycleGender} />
      </View>

      <GradientButton label="Next" onPress={() => navigation.navigate('Interests')} style={styles.button} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.title,
    textAlign: 'center',
  },
  form: {
    gap: 16,
    marginTop: 42,
  },
  button: {
    marginTop: 46,
  },
});
