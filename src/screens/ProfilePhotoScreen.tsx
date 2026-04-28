import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { GradientButton } from '../components/GradientButton';
import { ProgressSteps } from '../components/ProgressSteps';
import { ScreenShell } from '../components/ScreenShell';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function ProfilePhotoScreen({ navigation }: ScreenProps<'ProfilePhoto'>) {
  return (
    <ScreenShell contentStyle={styles.content}>
      <ProgressSteps current={1} />
      <Text style={styles.title}>Add Photo</Text>
      <Text style={styles.subtitle}>Add a clear photo of yourself</Text>

      <View style={styles.uploadBox}>
        <View style={styles.plusCircle}>
          <Feather name="plus" size={34} color={theme.colors.text} />
        </View>
      </View>

      <GradientButton label="Next" onPress={() => navigation.navigate('BasicDetails')} style={styles.button} />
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
  subtitle: {
    ...theme.typography.subtitle,
    marginTop: 10,
    textAlign: 'center',
  },
  uploadBox: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.045)',
    borderColor: 'rgba(255,255,255,0.28)',
    borderRadius: 26,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    height: 226,
    justifyContent: 'center',
    marginTop: 42,
    width: '100%',
  },
  plusCircle: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 60, 172, 0.16)',
    borderColor: 'rgba(255, 60, 172, 0.44)',
    borderRadius: 34,
    borderWidth: 1,
    height: 68,
    justifyContent: 'center',
    shadowColor: theme.colors.pink,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.36,
    shadowRadius: 18,
    width: 68,
  },
  button: {
    marginTop: 46,
  },
});
