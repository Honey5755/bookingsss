export const colors = {
  primary: '#FF385C',
  primaryDark: '#E11D48',
  background: '#FFFFFF',
  surface: '#F7F7F7',
  surfaceAlt: '#FAFAFA',
  text: '#222222',
  textSecondary: '#717171',
  textMuted: '#A0A0A0',
  border: '#EBEBEB',
  borderStrong: '#DDDDDD',
  success: '#22C55E',
  successBg: '#DCFCE7',
  warning: '#F59E0B',
  star: '#FFB400',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.45)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  h2: { fontSize: 22, fontWeight: '700' as const, color: colors.text },
  h3: { fontSize: 18, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 15, color: colors.text },
  caption: { fontSize: 13, color: colors.textSecondary },
  small: { fontSize: 12, color: colors.textMuted },
};
