import { Feather } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { KeyboardTypeOptions, StyleProp, ViewStyle } from 'react-native';

import { theme } from '../theme';

type FormFieldProps = {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

type SelectFieldProps = {
  label: string;
  value: string;
  onPress: () => void;
};

export function FormField({
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  icon,
  style,
}: FormFieldProps) {
  return (
    <View style={[styles.field, style]}>
      {icon}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={theme.colors.faint}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        selectionColor={theme.colors.pink}
        style={styles.input}
      />
    </View>
  );
}

export function SelectField({ label, value, onPress }: SelectFieldProps) {
  return (
    <Pressable onPress={onPress} style={styles.field}>
      <View style={styles.selectTextWrap}>
        <Text style={styles.selectLabel}>{label}</Text>
        <Text style={styles.selectValue}>{value}</Text>
      </View>
      <Feather name="chevron-down" size={20} color={theme.colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: 'center',
    backgroundColor: theme.colors.input,
    borderColor: theme.colors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    height: 58,
    paddingHorizontal: 18,
    width: '100%',
  },
  input: {
    color: theme.colors.text,
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    paddingVertical: 0,
  },
  selectTextWrap: {
    flex: 1,
  },
  selectLabel: {
    color: theme.colors.faint,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
  },
  selectValue: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0,
    marginTop: 2,
  },
});
