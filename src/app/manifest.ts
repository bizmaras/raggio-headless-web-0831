import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sovrano Kitchen',
    short_name: 'Sovrano Kitchen',
    description: 'Authentic stone-baked pizza, strombolis, calzones, cheesesteaks and gourmet catering in Newark, DE.',
    start_url: '/',
    scope: '/',
    id: '/',
    display: 'standalone',
    background_color: '#f9f6ea',
    theme_color: '#f9f6ea',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}