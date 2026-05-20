import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Amenity } from '../types';
import { colors } from '../theme/colors';

export const AMENITY_LABEL: Record<Amenity, string> = {
  wifi: 'Wi-Fi',
  pool: 'Pool',
  kitchen: 'Kitchen',
  parking: 'Parking',
  ac: 'Air conditioning',
  tv: 'TV',
  gym: 'Gym',
  breakfast: 'Breakfast',
  pet: 'Pet friendly',
  beach: 'Beach access',
};

const AMENITY_ICON: Record<Amenity, keyof typeof Ionicons.glyphMap> = {
  wifi: 'wifi-outline',
  pool: 'water-outline',
  kitchen: 'restaurant-outline',
  parking: 'car-outline',
  ac: 'snow-outline',
  tv: 'tv-outline',
  gym: 'barbell-outline',
  breakfast: 'cafe-outline',
  pet: 'paw-outline',
  beach: 'sunny-outline',
};

interface Props {
  amenity: Amenity;
  size?: number;
  color?: string;
}

export const AmenityIcon: React.FC<Props> = ({ amenity, size = 22, color = colors.text }) => (
  <Ionicons name={AMENITY_ICON[amenity]} size={size} color={color} />
);
