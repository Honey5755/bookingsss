const colors = {
  primary: '#FF385C',          // Stayfinder brand coral-pink
  primaryDark: '#E63946',      // Darker coral for interactions
  accent: '#FF385C',           // Use coral as accent
  background: '#FFFFFF',       // Clean white
  surface: '#F7F7F7',          // Soft off-white
  text: '#222222',             // Dark text for contrast
  textSecondary: '#717171',    // Muted text
  muted: '#999999',            // Gray for placeholders
  danger: '#CC0000',
  success: '#1EA76D',          // Green for positive actions
  border: '#E8E8E8',           // Subtle light border
  divider: '#EEEEEE',
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

const typography = {
  fontFamily: 'System',
  sizes: {
    h1: 32,
    h2: 26,
    h3: 20,
    body: 16,
    bodySmall: 14,
    caption: 12,
  },
  weights: {
    light: '300' as any,
    regular: '400' as any,
    medium: '500' as any,
    semibold: '600' as any,
    bold: '700' as any,
  },
};

const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export default { colors, spacing, typography, borderRadius };
