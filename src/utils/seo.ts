import { SITE_CONFIG, BUSINESS_HOURS, CUISINE_TYPES } from './constants';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'restaurant.menu';
  noIndex?: boolean;
}

export function getPageTitle(pageTitle?: string): string {
  if (!pageTitle) return `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`;
  return `${pageTitle} | ${SITE_CONFIG.name}`;
}

export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.url}${cleanPath}`;
}

export function getOgImageUrl(imagePath?: string): string {
  if (!imagePath) return `${SITE_CONFIG.url}/images/og/default.jpg`;
  return imagePath.startsWith('http') ? imagePath : `${SITE_CONFIG.url}${imagePath}`;
}

// JSON-LD Schema Generators

export function generateRestaurantSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.zip,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.coordinates.lat,
      longitude: SITE_CONFIG.coordinates.lng,
    },
    openingHoursSpecification: BUSINESS_HOURS.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.day,
      opens: hours.closed ? undefined : hours.open,
      closes: hours.closed ? undefined : hours.close,
    })),
    servesCuisine: CUISINE_TYPES,
    priceRange: '$$$$',
    acceptsReservations: true,
    hasMenu: `${SITE_CONFIG.url}/menu`,
    image: `${SITE_CONFIG.url}/images/og/restaurant.jpg`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '342',
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: [
      SITE_CONFIG.socialMedia.instagram,
      SITE_CONFIG.socialMedia.facebook,
      SITE_CONFIG.socialMedia.twitter,
    ],
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.url}/#localbusiness`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.zip,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.coordinates.lat,
      longitude: SITE_CONFIG.coordinates.lng,
    },
    openingHoursSpecification: BUSINESS_HOURS.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.day,
      opens: hours.closed ? undefined : hours.open,
      closes: hours.closed ? undefined : hours.close,
    })),
    priceRange: '$$$$',
    image: `${SITE_CONFIG.url}/images/og/restaurant.jpg`,
  };
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  category: string;
  dietary?: string[];
}

export function generateMenuSchema(menuItems: MenuItem[]) {
  const categorizedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${SITE_CONFIG.name} Menu`,
    description: 'Our carefully curated menu featuring seasonal ingredients and culinary artistry.',
    hasMenuSection: Object.entries(categorizedItems).map(([category, items]) => ({
      '@type': 'MenuSection',
      name: category,
      hasMenuItem: items.map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        description: item.description,
        offers: {
          '@type': 'Offer',
          price: item.price,
          priceCurrency: 'USD',
        },
        suitableForDiet: item.dietary?.map((diet) => {
          const dietMap: Record<string, string> = {
            vegetarian: 'https://schema.org/VegetarianDiet',
            vegan: 'https://schema.org/VeganDiet',
            'gluten-free': 'https://schema.org/GlutenFreeDiet',
          };
          return dietMap[diet];
        }).filter(Boolean),
      })),
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateEventSchema(event: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    location: {
      '@type': 'Place',
      name: event.location || SITE_CONFIG.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address.street,
        addressLocality: SITE_CONFIG.address.city,
        addressRegion: SITE_CONFIG.address.state,
        postalCode: SITE_CONFIG.address.zip,
      },
    },
    image: event.image || `${SITE_CONFIG.url}/images/og/events.jpg`,
    organizer: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
