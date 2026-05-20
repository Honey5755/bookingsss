import { create } from 'zustand';
import { Booking, Property, PropertyCategory, ResultFilters, SearchQuery } from '../types';
import { PROPERTIES } from '../data/properties';

interface AppState {
  searchQuery: SearchQuery;
  properties: Property[];
  filteredProperties: Property[];
  activeProperty: Property | null;
  bookings: Booking[];
  filters: ResultFilters;

  setSearchField: <K extends keyof SearchQuery>(field: K, value: SearchQuery[K]) => void;
  setGuests: (key: 'adults' | 'children' | 'rooms', delta: number) => void;
  setCategory: (cat: PropertyCategory | 'All') => void;
  runSearch: () => void;
  setActiveProperty: (p: Property) => void;
  setFilter: <K extends keyof ResultFilters>(key: K, value: ResultFilters[K]) => void;
  toggleAmenityFilter: (amenity: ResultFilters['amenities'][number]) => void;
  resetFilters: () => void;
  applyFilters: () => Property[];
  addBooking: (b: Booking) => void;
  cancelBooking: (id: string) => void;
}

const defaultFilters: ResultFilters = {
  maxPrice: 1000,
  minRating: 0,
  amenities: [],
};

const defaultSearch: SearchQuery = {
  destination: '',
  checkInDate: null,
  checkOutDate: null,
  guests: { adults: 2, children: 0, rooms: 1 },
  category: 'All',
};

export const useAppStore = create<AppState>((set, get) => ({
  searchQuery: defaultSearch,
  properties: PROPERTIES,
  filteredProperties: PROPERTIES,
  activeProperty: null,
  bookings: [],
  filters: defaultFilters,

  setSearchField: (field, value) =>
    set((s) => ({ searchQuery: { ...s.searchQuery, [field]: value } })),

  setGuests: (key, delta) =>
    set((s) => {
      const current = s.searchQuery.guests[key];
      const next = Math.max(key === 'adults' || key === 'rooms' ? 1 : 0, current + delta);
      return {
        searchQuery: {
          ...s.searchQuery,
          guests: { ...s.searchQuery.guests, [key]: next },
        },
      };
    }),

  setCategory: (cat) => set((s) => ({ searchQuery: { ...s.searchQuery, category: cat } })),

  runSearch: () => {
    const { searchQuery, properties } = get();
    const term = searchQuery.destination.trim().toLowerCase();
    const filtered = properties.filter((p) => {
      const matchesLocation =
        !term ||
        p.location.toLowerCase().includes(term) ||
        p.title.toLowerCase().includes(term);
      const matchesCategory =
        searchQuery.category === 'All' || p.category === searchQuery.category;
      return matchesLocation && matchesCategory;
    });
    set({ filteredProperties: filtered, filters: defaultFilters });
  },

  setActiveProperty: (p) => set({ activeProperty: p }),

  setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),

  toggleAmenityFilter: (amenity) =>
    set((s) => {
      const has = s.filters.amenities.includes(amenity);
      return {
        filters: {
          ...s.filters,
          amenities: has
            ? s.filters.amenities.filter((a) => a !== amenity)
            : [...s.filters.amenities, amenity],
        },
      };
    }),

  resetFilters: () => set({ filters: defaultFilters }),

  applyFilters: () => {
    const { filteredProperties, filters } = get();
    return filteredProperties.filter((p) => {
      if (p.pricePerNight > filters.maxPrice) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.amenities.length > 0) {
        const hasAll = filters.amenities.every((a) => p.amenities.includes(a));
        if (!hasAll) return false;
      }
      return true;
    });
  },

  addBooking: (b) => set((s) => ({ bookings: [b, ...s.bookings] })),

  cancelBooking: (id) =>
    set((s) => ({ bookings: s.bookings.filter((b) => b.id !== id) })),
}));
