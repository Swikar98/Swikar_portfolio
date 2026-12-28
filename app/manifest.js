export default function manifest() {
  return {
    name: 'Swikar Singh Portfolio',
    short_name: 'Swikar Singh',
    description: 'CTO & Full-Stack Developer Portfolio',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#ff3d00',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
