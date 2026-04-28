import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '../theme';

type TabItem = {
  label: string;
  icon: ComponentProps<typeof Ionicons>['name'];
};

const tabs: TabItem[] = [
  { label: 'Home', icon: 'home' },
  { label: 'Live', icon: 'radio-outline' },
  { label: 'Chat', icon: 'chatbubble-ellipses-outline' },
  { label: 'Notifications', icon: 'notifications-outline' },
  { label: 'Profile', icon: 'person-outline' },
];

export function BottomTabs() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safeWrap, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.bar}>
        {tabs.map((tab) => {
          const active = tab.label === 'Home';

          return (
            <Pressable key={tab.label} accessibilityRole="button" style={styles.item}>
              {active ? (
                <LinearGradient colors={theme.gradients.pinkPurple} style={styles.activeIcon}>
                  <Ionicons name={tab.icon} size={20} color={theme.colors.text} />
                </LinearGradient>
              ) : (
                <View style={styles.inactiveIcon}>
                  <Ionicons name={tab.icon} size={20} color={theme.colors.muted} />
                </View>
              )}
              <Text
                adjustsFontSizeToFit
                minimumFontScale={0.72}
                numberOfLines={1}
                style={[styles.label, active && styles.activeLabel]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeWrap: {
    bottom: 0,
    left: 0,
    paddingHorizontal: 16,
    position: 'absolute',
    right: 0,
  },
  bar: {
    alignItems: 'center',
    backgroundColor: 'rgba(8, 10, 26, 0.94)',
    borderColor: theme.colors.border,
    borderRadius: 26,
    borderWidth: 1,
    flexDirection: 'row',
    height: 76,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    shadowColor: theme.colors.purple,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 12,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    gap: 5,
    justifyContent: 'center',
  },
  activeIcon: {
    alignItems: 'center',
    borderRadius: 16,
    height: 36,
    justifyContent: 'center',
    width: 42,
  },
  inactiveIcon: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    width: 42,
  },
  label: {
    color: theme.colors.faint,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0,
  },
  activeLabel: {
    color: theme.colors.text,
  },
});
