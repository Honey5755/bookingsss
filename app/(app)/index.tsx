import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useAuth } from '../../src/context/AuthContext';
import { LOCATIONS, PROPERTIES } from '../../src/data/properties';
import { CategoryTabs } from '../../src/components/CategoryTabs';
import { Counter } from '../../src/components/Counter';
import { DateField } from '../../src/components/DateField';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { colors, radius, spacing, typography } from '../../src/theme/colors';
import { addDaysIso, todayIso } from '../../src/utils/format';

export default function HomeScreen() {
  const searchQuery = useAppStore((s) => s.searchQuery);
  const setSearchField = useAppStore((s) => s.setSearchField);
  const setGuests = useAppStore((s) => s.setGuests);
  const setCategory = useAppStore((s) => s.setCategory);
  const runSearch = useAppStore((s) => s.runSearch);
  const bookingsCount = useAppStore((s) => s.bookings.length);
  const { user, logout } = useAuth();

  const [suggestionsOpen, setSuggestionsOpen] = useState(false);

  const filteredLocations = useMemo(() => {
    const term = searchQuery.destination.trim().toLowerCase();
    if (!term) return LOCATIONS.slice(0, 5);
    return LOCATIONS.filter((loc) => loc.toLowerCase().includes(term)).slice(0, 5);
  }, [searchQuery.destination]);

  const onSearchPress = () => {
    runSearch();
    router.push('/results');
  };

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* HeroHeader */}
        <View style={styles.hero}>
          <View style={styles.heroTopRow}>
            <View>
              <Text style={styles.brand}>Stayfinder</Text>
              <Text style={styles.heroSubtitle}>Hey {user?.name || 'Guest'}! 👋</Text>
            </View>
            <View style={styles.headerButtons}>
              <Pressable
                onPress={() => router.push('/bookings')}
                style={styles.profileBtn}
              >
                <Ionicons name="person-outline" size={18} color={colors.text} />
                {bookingsCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{bookingsCount}</Text>
                  </View>
                )}
              </Pressable>
              <Pressable
                onPress={handleLogout}
                style={[styles.profileBtn, { marginLeft: 8 }]}
              >
                <Ionicons name="log-out-outline" size={18} color={colors.primary} />
              </Pressable>
            </View>
          </View>

          <Text style={styles.heroTitle}>Find your{'\n'}perfect getaway.</Text>
        </View>

        {/* SearchFormContainer */}
        <View style={styles.searchCard}>
          {/* LocationInput */}
          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>Where to?</Text>
            <View style={styles.locationRow}>
              <Ionicons name="search-outline" size={18} color={colors.textSecondary} />
              <TextInput
                value={searchQuery.destination}
                onChangeText={(v) => {
                  setSearchField('destination', v);
                  setSuggestionsOpen(true);
                }}
                onFocus={() => setSuggestionsOpen(true)}
                placeholder="Search destinations or stays"
                placeholderTextColor={colors.textMuted}
                style={styles.locationInput}
                returnKeyType="search"
                onSubmitEditing={() => setSuggestionsOpen(false)}
              />
              {searchQuery.destination.length > 0 && (
                <Pressable onPress={() => setSearchField('destination', '')}>
                  <Ionicons name="close-circle" size={18} color={colors.textMuted} />
                </Pressable>
              )}
            </View>
            {suggestionsOpen && filteredLocations.length > 0 && (
              <View style={styles.suggestions}>
                {filteredLocations.map((loc) => (
                  <Pressable
                    key={loc}
                    onPress={() => {
                      setSearchField('destination', loc);
                      setSuggestionsOpen(false);
                    }}
                    style={styles.suggestionItem}
                  >
                    <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
                    <Text style={styles.suggestionText}>{loc}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          {/* DateRangePicker */}
          <View style={styles.dateRow}>
            <View style={{ flex: 1 }}>
              <DateField
                label="Check in"
                value={searchQuery.checkInDate}
                onChange={(d) => {
                  setSearchField('checkInDate', d);
                  // Keep check-out valid — it must always fall after check-in.
                  if (!searchQuery.checkOutDate || searchQuery.checkOutDate <= d) {
                    setSearchField('checkOutDate', addDaysIso(d, 3));
                  }
                }}
                minIso={todayIso()}
              />
            </View>
            <View style={{ flex: 1 }}>
              <DateField
                label="Check out"
                value={searchQuery.checkOutDate}
                onChange={(d) => setSearchField('checkOutDate', d)}
                minIso={searchQuery.checkInDate ?? todayIso()}
              />
            </View>
          </View>

          {/* GuestSelector */}
          <View style={styles.guestBlock}>
            <Text style={styles.inputLabel}>Guests</Text>
            <Counter
              label="Adults"
              sublabel="Ages 13+"
              value={searchQuery.guests.adults}
              onChange={(d) => setGuests('adults', d)}
              min={1}
            />
            <View style={styles.divider} />
            <Counter
              label="Children"
              sublabel="Ages 2–12"
              value={searchQuery.guests.children}
              onChange={(d) => setGuests('children', d)}
            />
            <View style={styles.divider} />
            <Counter
              label="Rooms"
              value={searchQuery.guests.rooms}
              onChange={(d) => setGuests('rooms', d)}
              min={1}
            />
          </View>

          <PrimaryButton label="Search stays" icon="search" onPress={onSearchPress} />
        </View>

        {/* CategoryTabs */}
        <Text style={styles.sectionTitle}>Browse by category</Text>
        <CategoryTabs value={searchQuery.category} onChange={setCategory} />

        {/* Featured strip */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.lg }]}>Trending stays</Text>
        <FlatList
          data={PROPERTIES.slice(0, 5)}
          keyExtractor={(p) => p.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.md }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                useAppStore.getState().setActiveProperty(item);
                router.push(`/property/${item.id}`);
              }}
              style={styles.featuredCard}
            >
              <Image source={{ uri: item.images[0] }} style={styles.featuredImage} />
              <View style={styles.featuredBody}>
                <Text numberOfLines={1} style={styles.featuredTitle}>
                  {item.title}
                </Text>
                <Text style={styles.featuredLocation}>{item.location}</Text>
                <View style={styles.featuredRow}>
                  <Text style={styles.featuredPrice}>${item.pricePerNight}/night</Text>
                  <View style={styles.featuredRating}>
                    <Ionicons name="star" size={11} color={colors.star} />
                    <Text style={styles.featuredRatingText}>{item.rating.toFixed(2)}</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          )}
        />

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: spacing.xl },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.lg },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { fontSize: 22, fontWeight: '700', color: colors.primary },
  heroSubtitle: { ...typography.caption, marginTop: 2 },
  heroTitle: { ...typography.h1, fontSize: 32, marginTop: spacing.lg, lineHeight: 38 },
  headerButtons: { flexDirection: 'row', alignItems: 'center' },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
  searchCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  inputBlock: { gap: 6 },
  inputLabel: { fontSize: 12, fontWeight: '700', color: colors.textSecondary, textTransform: 'uppercase' },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
  locationInput: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 0 },
  suggestions: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    marginTop: spacing.xs,
    overflow: 'hidden',
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  suggestionText: { fontSize: 14, color: colors.text },
  dateRow: { flexDirection: 'row', gap: spacing.sm },
  guestBlock: {},
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
  sectionTitle: {
    ...typography.h3,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  featuredCard: {
    width: 240,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  featuredImage: { width: '100%', height: 140, backgroundColor: colors.surface },
  featuredBody: { padding: spacing.md, gap: 4 },
  featuredTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  featuredLocation: { fontSize: 12, color: colors.textSecondary },
  featuredRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  featuredPrice: { fontSize: 13, fontWeight: '700', color: colors.text },
  featuredRating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  featuredRatingText: { fontSize: 12, color: colors.text, fontWeight: '600' },
});
