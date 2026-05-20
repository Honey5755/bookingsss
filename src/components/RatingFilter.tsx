import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/colors';

const STEPS = [0, 3, 4, 4.5];

interface Props {
  value: number;
  onChange: (value: number) => void;
}

export const RatingFilter: React.FC<Props> = ({ value, onChange }) => {
  return (
    <View>
      <Text style={styles.label}>Minimum rating</Text>
      <View style={styles.row}>
        {STEPS.map((step) => {
          const active = value === step;
          return (
            <Pressable
              key={step}
              onPress={() => onChange(step)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Ionicons name="star" size={12} color={active ? colors.white : colors.star} />
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {step === 0 ? 'Any' : `${step}+`}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
