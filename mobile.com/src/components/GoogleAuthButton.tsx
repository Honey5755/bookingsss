import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import theme from '../theme';

interface GoogleAuthButtonProps {
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

const GoogleAuthButton: React.FC<GoogleAuthButtonProps> = ({ onPress, disabled, style }) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.9}
    >
      <Text style={styles.icon}>🔍</Text>
      <Text style={styles.text}>Continue with Google</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
  },
  disabled: {
    opacity: 0.6,
  },
  icon: {
    fontSize: 20,
  },
  text: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
  },
});

export default GoogleAuthButton;
