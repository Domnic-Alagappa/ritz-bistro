export const SITE_CONFIG = {
  name: 'Ritz Bistro',
  tagline: 'Fine Dining Experience',
  description: 'Experience exquisite fine dining at Ritz Bistro. Our award-winning chefs craft unforgettable culinary journeys using the finest seasonal ingredients.',
  url: 'https://ritzbistro.com',
  email: 'reservations@ritzbistro.com',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Culinary Avenue',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'United States',
  },
  coordinates: {
    lat: 40.7484,
    lng: -73.9857,
  },
  socialMedia: {
    instagram: 'https://instagram.com/ritzbistro',
    facebook: 'https://facebook.com/ritzbistro',
    twitter: 'https://twitter.com/ritzbistro',
  },
} as const;

export const BUSINESS_HOURS = [
  { day: 'Monday', open: '17:00', close: '22:00', closed: false },
  { day: 'Tuesday', open: '17:00', close: '22:00', closed: false },
  { day: 'Wednesday', open: '17:00', close: '22:00', closed: false },
  { day: 'Thursday', open: '17:00', close: '23:00', closed: false },
  { day: 'Friday', open: '17:00', close: '23:30', closed: false },
  { day: 'Saturday', open: '12:00', close: '23:30', closed: false },
  { day: 'Sunday', open: '12:00', close: '21:00', closed: false },
] as const;

export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Reservations', href: '/reservation' },
  { label: 'Virtual Tour', href: '/virtual-tour' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
] as const;

export const CUISINE_TYPES = [
  'French',
  'Contemporary American',
  'Fine Dining',
] as const;

export const DIETARY_OPTIONS = [
  { id: 'vegetarian', label: 'Vegetarian', icon: '🌿' },
  { id: 'vegan', label: 'Vegan', icon: '🌱' },
  { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
] as const;

export const PARTY_SIZES = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6', label: '6 Guests' },
  { value: '7', label: '7 Guests' },
  { value: '8', label: '8 Guests' },
  { value: '9+', label: '9+ Guests (Private Dining)' },
] as const;

export const TIME_SLOTS = [
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00',
] as const;

export const SPECIAL_OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Engagement',
  'Business Dinner',
  'Date Night',
  'Celebration',
  'Other',
] as const;

export const PRIVATE_DINING_SPACES = [
  {
    id: 'wine-cellar',
    name: 'The Wine Cellar',
    capacity: 12,
    description: 'An intimate space surrounded by our extensive wine collection.',
    features: ['Private sommelier', 'Custom menu', 'Wine pairing'],
  },
  {
    id: 'garden-room',
    name: 'The Garden Room',
    capacity: 24,
    description: 'A bright, elegant space with views of our private garden.',
    features: ['Natural lighting', 'Garden access', 'Flexible seating'],
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    capacity: 40,
    description: 'Perfect for corporate events and larger celebrations.',
    features: ['AV equipment', 'Presentation screen', 'Dedicated staff'],
  },
] as const;

export const CATERING_TIERS = [
  {
    id: 'silver',
    name: 'Silver',
    pricePerPerson: 85,
    description: 'Perfect for casual gatherings',
    includes: ['3-course menu', 'Standard beverages', 'Setup & cleanup'],
  },
  {
    id: 'gold',
    name: 'Gold',
    pricePerPerson: 135,
    description: 'Ideal for special occasions',
    includes: ['5-course menu', 'Premium wine selection', 'Full service staff', 'Custom decorations'],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    pricePerPerson: 195,
    description: 'The ultimate dining experience',
    includes: ['7-course tasting menu', 'Sommelier service', 'Private chef', 'Full event coordination'],
  },
] as const;
