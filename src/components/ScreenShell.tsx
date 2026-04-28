import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '../theme';

type ScreenShellProps = {
  children: ReactNode;
  scroll?: boolean;
  centered?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  bottomSlot?: ReactNode;
};

export function ScreenShell({
  children,
  scroll = false,
  centered = false,
  contentStyle,
  bottomSlot,
}: ScreenShellProps) {
  const insets = useSafeAreaInsets();
  const baseContentStyle = [
    styles.content,
    {
      paddingTop: Math.max(insets.top, 18) + 12,
      paddingBottom: Math.max(insets.bottom, 18) + (bottomSlot ? 92 : 24),
    },
    centered && styles.centered,
    contentStyle,
  ];

  return (
    <LinearGradient colors={theme.gradients.background} style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        {scroll ? (
          <ScrollView
            bounces={false}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={baseContentStyle}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={baseContentStyle}>{children}</View>
        )}
      </KeyboardAvoidingView>
      {bottomSlot}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.screenX,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
