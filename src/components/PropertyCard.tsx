import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Property } from '../types';
import { colors, radius, spacing, typography } from '../theme/colors';

interface Props {
  property: Property;
  onPress: () => void;
}

export const PropertyCard: React.FC<Props> = ({ property, onPress }) => {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: property.images[0] }} style={styles.image} resizeMode="cover" />
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color={colors.star} />
          <Text style={styles.ratingText}>{property.rating.toFixed(2)}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={1}>
            {property.title}
          </Text>
          <Text style={styles.category}>{property.category}</Text>
        </View>
        <Text style={styles.location} numberOfLines={1}>
          <Ionicons name="location-outline" size={12} color={colors.textSecondary} /> {property.location}
        </Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            ${property.pricePerNight}
            <Text style={styles.priceUnit}> / night</Text>
          </Text>
          <View style={styles.viewBtn}>
            <Text style={styles.viewText}>View</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.white} />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageWrap: { position: 'relative' },
  image: { width: '100%', height: 200, backgroundColor: colors.surface },
  ratingBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: { fontSize: 12, fontWeight: '600', color: colors.text },
  body: { padding: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { ...typography.h3, flex: 1, marginRight: spacing.sm },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    backgroundColor: '#FFE4E9',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  location: { ...typography.caption, marginTop: 4 },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  price: { fontSize: 17, fontWeight: '700', color: colors.text },
  priceUnit: { fontSize: 13, fontWeight: '400', color: colors.textSecondary },
  viewBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewText: { color: colors.white, fontWeight: '600', fontSize: 13 },
});
