import { STORE, SOCIAL, IS_LAUNCHED } from '@/config/ordering';
import { TOAST_ORDER_URL } from '@/config/toast';
import { SITE_URL } from '@/lib/site';

export default function RestaurantJsonLd() {
  if (!IS_LAUNCHED) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE_URL}/#restaurant`,
    name: 'Sovrano Kitchen',
    alternateName: 'Philly Style Express Pizza',
    logo: `${SITE_URL}/images/sovrano-logo.png`,
    image: [
      `${SITE_URL}/images/sovrano-logo.png`,
      `${SITE_URL}/images/hero-pepperoni.jpg`,
    ],
    url: SITE_URL,
    telephone: STORE.phoneJsonLd,
    email: 'info@sovranokitchen.com',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: STORE.phoneJsonLd,
        email: 'info@sovranokitchen.com',
        contactType: 'customer service',
        availableLanguage: ['English', 'Spanish'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+1-302-369-0553',
        contactType: 'catering',
        availableLanguage: ['English', 'Spanish'],
      },
    ],
    priceRange: '$$',
    menu: `${SITE_URL}/en#menu`,
    hasMenu: `${SITE_URL}/en#menu`,
    areaServed: 'Newark, DE',
    servesCuisine: [
      'Pizza',
      'Italian',
      'Breakfast',
      'Latin American',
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
      latitude: 39.6385108,
      longitude: -75.7289352,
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
    ...(TOAST_ORDER_URL
      ? {
          potentialAction: {
            '@type': 'OrderAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: TOAST_ORDER_URL,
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
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
