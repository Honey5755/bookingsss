import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/colors';

const STEPS = [100, 200, 300, 500, 1000];

interface Props {
  value: number;
  onChange: (value: number) => void;
}

export const PriceSlider: React.FC<Props> = ({ value, onChange }) => {
  return (
    <View>
      <Text style={styles.label}>Max price / night</Text>
      <View style={styles.row}>
        {STEPS.map((step) => {
          const active = value === step;
          return (
            <Pressable
              key={step}
              onPress={() => onChange(step)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                ${step}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  chipActive: { backgroundColor: colors.text, borderColor: colors.text },
  chipText: { fontSize: 13, color: colors.text },
  chipTextActive: { color: colors.white, fontWeight: '600' },
});
