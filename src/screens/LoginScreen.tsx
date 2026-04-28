import { Feather, Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FormField } from '../components/FormField';
import { GradientButton } from '../components/GradientButton';
import { LogoMark } from '../components/LogoMark';
import { ScreenShell } from '../components/ScreenShell';
import type { ScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function LoginScreen({ navigation }: ScreenProps<'Login'>) {
  return (
    <ScreenShell contentStyle={styles.content}>
      <Pressable accessibilityRole="button" onPress={() => navigation.canGoBack() && navigation.goBack()} style={styles.backButton}>
        <Feather name="arrow-left" size={24} color={theme.colors.text} />
      </Pressable>

      <View style={styles.centerBlock}>
        <LogoMark size={88} />
        <Text style={styles.title}>Welcome Back!</Text>
      </View>

      <View style={styles.form}>
        <FormField
          placeholder="Phone / Email"
          icon={<Feather name="mail" size={19} color={theme.colors.muted} />}
        />
        <GradientButton label="Send OTP" onPress={() => navigation.navigate('Otp')} />

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.divider} />
        </View>

        <Pressable accessibilityRole="button" style={styles.googleButton}>
          <Ionicons name="logo-google" size={20} color={theme.colors.text} />
          <Text style={styles.googleText}>Continue with Google</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>By continuing you agree to </Text>
        <Text style={styles.footerLink}>Terms</Text>
        <Text style={styles.footerText}> & </Text>
        <Text style={styles.footerLink}>Privacy Policy</Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border,
    borderRadius: 16,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  centerBlock: {
    alignItems: 'center',
    marginTop: 24,
  },
  title: {
    ...theme.typography.title,
    marginTop: 24,
    textAlign: 'center',
  },
  form: {
    gap: 18,
    marginTop: 36,
  },
  dividerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
    marginVertical: 4,
  },
  divider: {
    backgroundColor: theme.colors.border,
    flex: 1,
    height: 1,
  },
  dividerText: {
    color: theme.colors.faint,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  googleButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.borderStrong,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    height: 56,
    justifyContent: 'center',
  },
  googleText: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 34,
  },
  footerText: {
    color: theme.colors.faint,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0,
  },
  footerLink: {
    color: theme.colors.pink,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
});
