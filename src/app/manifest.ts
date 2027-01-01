import { getPortfolioProfile } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function manifest() {
  const profile = await getPortfolioProfile();

  return {
    name: `${profile.fullName} - ${profile.title}`,
    short_name: profile.fullName,
    description: profile.cvSummary || profile.fullText,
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
