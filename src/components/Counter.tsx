import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/colors';

interface Props {
  label: string;
  sublabel?: string;
  value: number;
  onChange: (delta: number) => void;
  min?: number;
}

export const Counter: React.FC<Props> = ({ label, sublabel, value, onChange, min = 0 }) => {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        {sublabel && <Text style={styles.sublabel}>{sublabel}</Text>}
      </View>
      <View style={styles.controls}>
        <Pressable
          disabled={value <= min}
          onPress={() => onChange(-1)}
          style={[styles.btn, value <= min && styles.btnDisabled]}
        >
          <Ionicons name="remove" size={18} color={value <= min ? colors.textMuted : colors.text} />
        </Pressable>
        <Text style={styles.value}>{value}</Text>
        <Pressable onPress={() => onChange(1)} style={styles.btn}>
          <Ionicons name="add" size={18} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  label: { fontSize: 15, fontWeight: '600', color: colors.text },
  sublabel: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  btn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnDisabled: { borderColor: colors.border, backgroundColor: colors.surface },
  value: { fontSize: 16, fontWeight: '600', minWidth: 20, textAlign: 'center' },
});
