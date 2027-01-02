import type { MetadataRoute } from 'next';

/**
 * Web App Manifest (Next.js Metadata API file convention).
 *
 * Served automatically at /manifest.webmanifest and linked from every page.
 * The 192/512 PNGs mirror the brand mark (mountain + brick-red journey path)
 * from public/icon.svg; the maskable entry keeps the artwork inside the
 * 80% safe zone so Android can crop it to any shape.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Chengdu Journeys',
    short_name: 'Chengdu Journeys',
    start_url: '/en',
    display: 'standalone',
    background_color: '#F5F2ED',
    theme_color: '#8C3B2E',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
