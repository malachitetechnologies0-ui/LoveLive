import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme';

type SelectableChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export function SelectableChip({ label, selected, onPress }: SelectableChipProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.pressable}>
      {selected ? (
        <LinearGradient
          colors={theme.gradients.pinkPurple}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.selected}
        >
          <Feather name="check" size={15} color={theme.colors.text} />
          <Text style={styles.selectedText}>{label}</Text>
        </LinearGradient>
      ) : (
        <View style={styles.idle}>
          <Text style={styles.idleText}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 16,
  },
  idle: {
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 46,
    paddingHorizontal: 18,
  },
  selected: {
    alignItems: 'center',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 7,
    minHeight: 46,
    paddingHorizontal: 16,
  },
  idleText: {
    color: theme.colors.whiteSoft,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
  },
  selectedText: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
  },
});
