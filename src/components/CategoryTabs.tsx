import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/colors';
import { CATEGORIES } from '../data/properties';
import { PropertyCategory } from '../types';

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  All: 'apps-outline',
  Hotels: 'business-outline',
  Villas: 'home-outline',
  Cabins: 'leaf-outline',
  Apartments: 'bed-outline',
  Resorts: 'umbrella-outline',
};

interface Props {
  value: PropertyCategory | 'All';
  onChange: (cat: PropertyCategory | 'All') => void;
}

export const CategoryTabs: React.FC<Props> = ({ value, onChange }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {CATEGORIES.map((cat) => {
        const active = value === cat;
        return (
          <Pressable
            key={cat}
            onPress={() => onChange(cat)}
            style={[styles.tab, active && styles.tabActive]}
          >
            <Ionicons
              name={ICONS[cat] ?? 'pricetag-outline'}
              size={16}
              color={active ? colors.white : colors.textSecondary}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{cat}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing.lg, gap: spacing.sm, paddingVertical: spacing.sm },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  labelActive: { color: colors.white, fontWeight: '600' },
});
