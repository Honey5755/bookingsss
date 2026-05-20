import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/colors';
import { addDaysIso, formatDateShort, todayIso } from '../utils/format';

interface Props {
  label: string;
  value: string | null;
  onChange: (iso: string) => void;
  minIso?: string;
}

export const DateField: React.FC<Props> = ({ label, value, onChange, minIso }) => {
  const cycle = () => {
    const base = value ?? minIso ?? todayIso();
    const next = addDaysIso(base, 1);
    onChange(next);
  };

  return (
    <Pressable onPress={cycle} style={styles.field}>
      <View style={styles.iconWrap}>
        <Ionicons name="calendar-outline" size={18} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value ? formatDateShort(value) : 'Tap to set'}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.white,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: '#FFE4E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 11, color: colors.textSecondary, fontWeight: '600', textTransform: 'uppercase' },
  value: { fontSize: 14, color: colors.text, fontWeight: '600', marginTop: 2 },
});
