import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GradientButton } from '../components/GradientButton';
import { GlassCard } from '../components/GlassCard';
import { OtpInputBoxes } from '../components/OtpInputBoxes';
import { ScreenShell } from '../components/ScreenShell';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function OtpScreen({ navigation }: ScreenProps<'Otp'>) {
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((value) => (value > 0 ? value - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <ScreenShell contentStyle={styles.content}>
      <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={styles.backButton}>
        <Feather name="arrow-left" size={24} color={theme.colors.text} />
      </Pressable>

      <View style={styles.header}>
        <Text style={styles.title}>Enter OTP</Text>
      </View>

      <GlassCard style={styles.card}>
        <View style={styles.iconShell}>
          <MaterialCommunityIcons name="shield-lock-outline" size={52} color={theme.colors.purple} />
        </View>
        <Text style={styles.message}>Enter the 6-digit OTP sent to +91 XXXXX XXXXX</Text>
        <OtpInputBoxes />
        <GradientButton label="Verify OTP" onPress={() => navigation.navigate('ProfilePhoto')} />
        <Text style={styles.timer}>
          {seconds > 0 ? `Resend OTP in 00:${seconds.toString().padStart(2, '0')}` : 'Resend OTP'}
        </Text>
      </GlassCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border,
    borderRadius: 16,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    position: 'absolute',
    top: 56,
    width: 46,
    zIndex: 2,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    ...theme.typography.title,
    textAlign: 'center',
  },
  card: {
    padding: 22,
  },
  iconShell: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: 'rgba(143, 68, 255, 0.14)',
    borderColor: 'rgba(143, 68, 255, 0.36)',
    borderRadius: 32,
    borderWidth: 1,
    height: 92,
    justifyContent: 'center',
    shadowColor: theme.colors.purple,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.42,
    shadowRadius: 22,
    width: 92,
  },
  message: {
    color: theme.colors.muted,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 22,
    marginTop: 24,
    textAlign: 'center',
  },
  timer: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 20,
    textAlign: 'center',
  },
});
