import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { BottomTabs } from '../components/BottomTabs';
import { GlassCard } from '../components/GlassCard';
import { LogoMark } from '../components/LogoMark';
import { ScreenShell } from '../components/ScreenShell';
import { users } from '../data/users';
import { theme } from '../theme';

export function HomeScreen() {
  return (
    <ScreenShell scroll bottomSlot={<BottomTabs />} contentStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>Discover</Text>
          <Text style={styles.title}>LoveLive</Text>
        </View>
        <LogoMark size={54} />
      </View>

      <View style={styles.list}>
        {users.map((user) => (
          <GlassCard key={user.id} style={styles.userCard}>
            <Image source={{ uri: user.image }} style={styles.avatar} />
            <View style={styles.userInfo}>
              <Text style={styles.name}>{user.name}</Text>
              <View style={styles.languageRow}>
                <Ionicons name="language-outline" size={14} color={theme.colors.muted} />
                <Text style={styles.language}>{user.language}</Text>
              </View>
            </View>
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    user.status === 'online' ? theme.colors.green : theme.colors.orange,
                },
              ]}
            />
          </GlassCard>
        ))}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 132,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 26,
  },
  kicker: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
  },
  title: {
    color: theme.colors.text,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 2,
  },
  list: {
    gap: 15,
  },
  userCard: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 112,
    padding: 14,
  },
  avatar: {
    backgroundColor: theme.colors.cardStrong,
    borderRadius: 22,
    height: 84,
    width: 84,
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
  languageRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  language: {
    color: theme.colors.muted,
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
  },
  statusDot: {
    borderColor: theme.colors.background,
    borderRadius: 7,
    borderWidth: 2,
    height: 14,
    position: 'absolute',
    right: 16,
    top: 16,
    width: 14,
  },
});
