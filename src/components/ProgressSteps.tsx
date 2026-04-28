import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { theme } from '../theme';

type ProgressStepsProps = {
  current: 1 | 2 | 3 | 4;
};

export function ProgressSteps({ current }: ProgressStepsProps) {
  return (
    <View style={styles.wrap}>
      {[1, 2, 3, 4].map((step) => {
        const active = step <= current;
        const isLast = step === 4;

        return (
          <View key={step} style={styles.stepGroup}>
            {active ? (
              <LinearGradient colors={theme.gradients.primary} style={styles.dot} />
            ) : (
              <View style={[styles.dot, styles.inactiveDot]} />
            )}
            {!isLast && (
              <View style={[styles.line, step < current ? styles.activeLine : styles.inactiveLine]} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 34,
    width: '100%',
  },
  stepGroup: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  dot: {
    borderRadius: 9,
    height: 18,
    width: 18,
  },
  inactiveDot: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
  },
  line: {
    height: 3,
    marginHorizontal: 8,
    width: 42,
  },
  activeLine: {
    backgroundColor: theme.colors.purple,
  },
  inactiveLine: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
