import type { TextStyle } from 'react-native';

export const theme = {
  colors: {
    background: '#050611',
    backgroundSoft: '#0B1024',
    backgroundViolet: '#171032',
    card: 'rgba(255, 255, 255, 0.075)',
    cardStrong: 'rgba(255, 255, 255, 0.12)',
    border: 'rgba(255, 255, 255, 0.14)',
    borderStrong: 'rgba(255, 255, 255, 0.24)',
    text: '#FFFFFF',
    muted: '#A8ABC4',
    faint: '#666A8D',
    pink: '#FF3CAC',
    purple: '#8F44FF',
    blue: '#2B86FF',
    green: '#34F59C',
    orange: '#FFB240',
    input: 'rgba(7, 10, 25, 0.72)',
    whiteSoft: 'rgba(255, 255, 255, 0.72)',
  },
  gradients: {
    background: ['#050611', '#0A0D22', '#171032', '#070713'] as const,
    primary: ['#FF3CAC', '#9A42FF', '#2B86FF'] as const,
    pinkPurple: ['#FF3CAC', '#8F44FF'] as const,
    glass: ['rgba(255,255,255,0.14)', 'rgba(255,255,255,0.05)'] as const,
    green: ['#34F59C', '#14C77A'] as const,
  },
  spacing: {
    screenX: 24,
    radius: 22,
    cardRadius: 8,
  },
  typography: {
    title: {
      color: '#FFFFFF',
      fontSize: 30,
      lineHeight: 36,
      fontWeight: '800',
      letterSpacing: 0,
    } satisfies TextStyle,
    subtitle: {
      color: '#A8ABC4',
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '500',
      letterSpacing: 0,
    } satisfies TextStyle,
    label: {
      color: '#FFFFFF',
      fontSize: 14,
      lineHeight: 18,
      fontWeight: '700',
      letterSpacing: 0,
    } satisfies TextStyle,
  },
};
