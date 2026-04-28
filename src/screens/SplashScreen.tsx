import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { LogoMark } from '../components/LogoMark';
import { ScreenShell } from '../components/ScreenShell';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function SplashScreen({ navigation }: ScreenProps<'Splash'>) {
  const logoScale = useSharedValue(0.78);
  const glow = useSharedValue(0.2);
  const textOpacity = useSharedValue(0);
  const textTranslate = useSharedValue(12);

  useEffect(() => {
    logoScale.value = withSequence(
      withTiming(1.1, { duration: 700, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 420, easing: Easing.out(Easing.quad) }),
      withRepeat(
        withSequence(
          withTiming(1.045, { duration: 1050, easing: Easing.inOut(Easing.quad) }),
          withTiming(1, { duration: 1050, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
      ),
    );

    glow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 950, easing: Easing.inOut(Easing.quad) }),
        withTiming(0.35, { duration: 950, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
    );

    textOpacity.value = withSequence(
      withDelay(620, withTiming(1, { duration: 850 })),
      withDelay(1050, withTiming(0, { duration: 650 })),
    );
    textTranslate.value = withDelay(620, withTiming(0, { duration: 850 }));

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3450);

    return () => clearTimeout(timer);
  }, [glow, logoScale, navigation, textOpacity, textTranslate]);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: 1 + glow.value * 0.22 }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslate.value }],
  }));

  return (
    <ScreenShell centered>
      <View style={styles.logoStage}>
        <Animated.View style={[styles.logoGlow, glowStyle]} />
        <Animated.View style={logoStyle}>
          <LogoMark size={116} />
        </Animated.View>
      </View>
      <Animated.View style={[styles.textWrap, textStyle]}>
        <Text style={styles.appName}>LoveLive</Text>
        <Text style={styles.tagline}>Connect. Live. Love.</Text>
      </Animated.View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  logoStage: {
    alignItems: 'center',
    height: 170,
    justifyContent: 'center',
    width: 170,
  },
  logoGlow: {
    backgroundColor: 'rgba(143, 68, 255, 0.18)',
    borderRadius: 100,
    height: 170,
    position: 'absolute',
    width: 170,
  },
  textWrap: {
    alignItems: 'center',
    marginTop: 28,
  },
  appName: {
    color: theme.colors.text,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 0,
  },
  tagline: {
    color: theme.colors.muted,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 8,
  },
});
