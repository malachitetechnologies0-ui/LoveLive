import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { theme } from '../theme';

type LogoMarkProps = {
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export function LogoMark({ size = 96, style }: LogoMarkProps) {
  const heartSize = size * 0.5;

  return (
    <LinearGradient
      colors={theme.gradients.glass}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.shell,
        {
          width: size,
          height: size,
          borderRadius: size * 0.32,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.heartWrap,
          {
            width: heartSize,
            height: heartSize,
          },
        ]}
      >
        <MaterialCommunityIcons
          name="heart"
          size={heartSize}
          color={theme.colors.pink}
          style={styles.heart}
        />
        <View
          style={[
            styles.halfMask,
            {
              left: heartSize / 2,
              width: heartSize / 2,
              height: heartSize,
            },
          ]}
        >
          <MaterialCommunityIcons
            name="heart"
            size={heartSize}
            color={theme.colors.purple}
            style={[styles.heart, { left: -heartSize / 2 }]}
          />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  shell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    shadowColor: theme.colors.pink,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 28,
    elevation: 14,
  },
  heartWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    position: 'absolute',
    textShadowColor: 'rgba(255, 60, 172, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  halfMask: {
    position: 'absolute',
    overflow: 'hidden',
  },
});
