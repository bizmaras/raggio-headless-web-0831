import { STORE, SOCIAL } from '@/config/ordering';

export default function RestaurantJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': 'https://raggiogourmetpizza.com/#restaurant',
    name: 'Sovrano Kitchen',
    image: [
      'https://raggiogourmetpizza.com/images/sovrano-logo.png',
      'https://raggiogourmetpizza.com/window.svg',
    ],
    url: 'https://raggiogourmetpizza.com',
    telephone: STORE.phoneJsonLd,
    priceRange: '$$',
    menu: 'https://raggiogourmetpizza.com/en#menu',
    servesCuisine: [
      'Pizza',
      'Italian',
      'Gourmet Pizza',
      'Calzones',
      'Strombolis',
      'Philly Cheesesteaks',
      'Chicken Wings',
      'Catering',
    ],
    acceptsReservations: 'False',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '681 E Chestnut Hill Rd',
      addressLocality: 'Newark',
      addressRegion: 'DE',
      postalCode: '19713',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 39.6644,
      longitude: -75.7297,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: STORE.hours[0].open,
        closes: STORE.hours[0].close,
      },
    ],
    hasMap: 'https://maps.google.com/?q=681+E+Chestnut+Hill+Rd,+Newark,+DE+19713',
    sameAs: Object.values(SOCIAL),
    potentialAction: {
      '@type': 'OrderAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://raggiogourmetpizza.com/en#menu',
        inLanguage: ['en', 'es'],
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
      deliveryMethod: [
        'http://purl.org/goodrelations/v1#DeliveryModePickUp',
        'http://purl.org/goodrelations/v1#DeliveryModeOwnFleet',
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
