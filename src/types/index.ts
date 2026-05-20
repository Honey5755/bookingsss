export type PropertyCategory = 'Hotels' | 'Villas' | 'Cabins' | 'Apartments' | 'Resorts';

export type Amenity =
  | 'wifi'
  | 'pool'
  | 'kitchen'
  | 'parking'
  | 'ac'
  | 'tv'
  | 'gym'
  | 'breakfast'
  | 'pet'
  | 'beach';

export interface Property {
  id: string;
  title: string;
  location: string;
  address: string;
  category: PropertyCategory;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: Amenity[];
  description: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
}

export interface SearchQuery {
  destination: string;
  checkInDate: string | null;
  checkOutDate: string | null;
  guests: { adults: number; children: number; rooms: number };
  category: PropertyCategory | 'All';
}

export interface ResultFilters {
  maxPrice: number;
  minRating: number;
  amenities: Amenity[];
}

export interface Booking {
  id: string;
  property: Property;
  checkInDate: string;
  checkOutDate: string;
  guests: { adults: number; children: number; rooms: number };
  nights: number;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  createdAt: string;
  status: 'upcoming' | 'past';
}
