export default function manifest() {
  return {
    name: 'Swikar Singh - Full-Stack Developer & Tech Speaker',
    short_name: 'Swikar Singh',
    description: 'Full-Stack Developer at Carrar Bridge Nepal. Building scalable web apps & mentoring students on career development.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#06b6d4',
    icons: [
      {
        src: '/logo.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
