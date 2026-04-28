import type { Dispatch, SetStateAction } from 'react';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { GradientButton } from '../components/GradientButton';
import { ProgressSteps } from '../components/ProgressSteps';
import { ScreenShell } from '../components/ScreenShell';
import { SelectableChip } from '../components/SelectableChip';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

const interests = ['Music', 'Travel', 'Fitness', 'Gaming', 'Movies', 'Cooking', 'Dance', 'Art'];
const languages = ['English', 'Hindi', 'Punjabi', 'Tamil', 'Bengali', 'Urdu'];

export function InterestsScreen({ navigation }: ScreenProps<'Interests'>) {
  const [selectedInterests, setSelectedInterests] = useState(['Music', 'Travel']);
  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);

  const toggleValue = (
    value: string,
    setSelected: Dispatch<SetStateAction<string[]>>,
  ) => {
    setSelected((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  };

  return (
    <ScreenShell scroll contentStyle={styles.content}>
      <ProgressSteps current={3} />
      <Text style={styles.title}>Interests & Languages</Text>

      <Text style={styles.sectionLabel}>Interests</Text>
      <View style={styles.chipWrap}>
        {interests.map((interest) => (
          <SelectableChip
            key={interest}
            label={interest}
            selected={selectedInterests.includes(interest)}
            onPress={() => toggleValue(interest, setSelectedInterests)}
          />
        ))}
      </View>

      <Text style={[styles.sectionLabel, styles.languageLabel]}>Languages</Text>
      <View style={styles.chipWrap}>
        {languages.map((language) => (
          <SelectableChip
            key={language}
            label={language}
            selected={selectedLanguages.includes(language)}
            onPress={() => toggleValue(language, setSelectedLanguages)}
          />
        ))}
      </View>

      <GradientButton label="Next" onPress={() => navigation.navigate('ProfileComplete')} style={styles.button} />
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
  sectionLabel: {
    ...theme.typography.label,
    marginTop: 38,
  },
  languageLabel: {
    marginTop: 32,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  button: {
    marginTop: 42,
  },
});
