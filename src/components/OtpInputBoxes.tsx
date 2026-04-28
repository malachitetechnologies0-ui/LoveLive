import { useRef, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import type { NativeSyntheticEvent, TextInputKeyPressEventData } from 'react-native';

import { theme } from '../theme';

const OTP_LENGTH = 6;

export function OtpInputBoxes() {
  const [digits, setDigits] = useState(Array<string>(OTP_LENGTH).fill(''));
  const refs = useRef<Array<TextInput | null>>([]);

  const setDigit = (value: string, index: number) => {
    const nextValue = value.replace(/\D/g, '').slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = nextValue;
    setDigits(nextDigits);

    if (nextValue && index < OTP_LENGTH - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const onKeyPress = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (event.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, index) => (
        <TextInput
          key={index}
          ref={(input) => {
            refs.current[index] = input;
          }}
          value={digit}
          onChangeText={(value) => setDigit(value, index)}
          onKeyPress={(event) => onKeyPress(event, index)}
          keyboardType="number-pad"
          maxLength={1}
          placeholderTextColor={theme.colors.faint}
          selectionColor={theme.colors.pink}
          style={[styles.box, digit && styles.boxFilled]}
          textAlign="center"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    marginVertical: 30,
    width: '100%',
  },
  box: {
    backgroundColor: theme.colors.input,
    borderColor: theme.colors.border,
    borderRadius: 16,
    borderWidth: 1,
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: '800',
    height: 54,
    width: 46,
  },
  boxFilled: {
    borderColor: theme.colors.pink,
    shadowColor: theme.colors.pink,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
});
