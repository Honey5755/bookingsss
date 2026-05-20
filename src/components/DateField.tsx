import React, { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { colors, radius, spacing } from '../theme/colors';
import { formatDateShort, todayIso } from '../utils/format';

interface Props {
  label: string;
  value: string | null;
  onChange: (iso: string) => void;
  minIso?: string;
}

const toIso = (date: Date): string => date.toISOString().split('T')[0];
// Parse an ISO date (YYYY-MM-DD) as local time to avoid timezone drift.
const fromIso = (iso: string): Date => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const DateField: React.FC<Props> = ({ label, value, onChange, minIso }) => {
  const [open, setOpen] = useState(false);

  const minDate = fromIso(minIso ?? todayIso());
  const selectedDate = value ? fromIso(value) : minDate;

  const handleChange = (event: DateTimePickerEvent, date?: Date) => {
    // Android closes the dialog itself; dismissing returns no date.
    if (Platform.OS === 'android') {
      setOpen(false);
      if (event.type === 'set' && date) onChange(toIso(date));
      return;
    }
    if (date) onChange(toIso(date));
  };

  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={styles.field}>
        <View style={styles.iconWrap}>
          <Ionicons name="calendar-outline" size={18} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value ? formatDateShort(value) : 'Select date'}</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </Pressable>

      {/* Android renders its own dialog; iOS gets a styled bottom sheet */}
      {open && Platform.OS === 'android' && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          minimumDate={minDate}
          onChange={handleChange}
        />
      )}

      {Platform.OS === 'ios' && (
        <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
            <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>{label}</Text>
                <Pressable onPress={() => setOpen(false)} hitSlop={8}>
                  <Text style={styles.doneText}>Done</Text>
                </Pressable>
              </View>
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="inline"
                minimumDate={minDate}
                accentColor={colors.primary}
                themeVariant="light"
                onChange={handleChange}
                style={styles.picker}
              />
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </>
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

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  sheetTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  doneText: { fontSize: 16, fontWeight: '700', color: colors.primary },
  picker: { width: '100%' },
});
