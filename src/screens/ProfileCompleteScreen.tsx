import { Feather } from '@expo/vector-icons';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { GradientButton } from '../components/GradientButton';
import { ProgressSteps } from '../components/ProgressSteps';
import { ScreenShell } from '../components/ScreenShell';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function ProfileCompleteScreen({ navigation }: ScreenProps<'ProfileComplete'>) {
  const scale = useSharedValue(0.72);
  const ring = useSharedValue(0.3);

  useEffect(() => {
    scale.value = withTiming(1, { duration: 680, easing: Easing.out(Easing.back(1.4)) });
    ring.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.quad) }),
        withTiming(0.32, { duration: 1100, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
    );
  }, [ring, scale]);

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    opacity: ring.value,
    transform: [{ scale: 1 + ring.value * 0.2 }],
  }));

  return (
    <ScreenShell contentStyle={styles.content}>
      <ProgressSteps current={4} />
      <View style={styles.center}>
        <Animated.View style={[styles.checkRing, ringStyle]} />
        <Animated.View style={[styles.checkCircle, checkStyle]}>
          <Feather name="check" size={54} color={theme.colors.background} />
        </Animated.View>
        <Text style={styles.title}>Profile Ready</Text>
        <Text style={styles.subtitle}>You're all set to explore amazing people!</Text>
      </View>
      <GradientButton
        label="Get Started"
        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Home' }] })}
        style={styles.button}
      />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
  },
  checkRing: {
    backgroundColor: 'rgba(52, 245, 156, 0.16)',
    borderRadius: 70,
    height: 140,
    position: 'absolute',
    top: -18,
    width: 140,
  },
  checkCircle: {
    alignItems: 'center',
    backgroundColor: theme.colors.green,
    borderRadius: 52,
    height: 104,
    justifyContent: 'center',
    shadowColor: theme.colors.green,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.54,
    shadowRadius: 26,
    width: 104,
  },
  title: {
    ...theme.typography.title,
    marginTop: 34,
    textAlign: 'center',
  },
  subtitle: {
    ...theme.typography.subtitle,
    marginTop: 10,
    textAlign: 'center',
  },
  button: {
    marginTop: 54,
  },
});
